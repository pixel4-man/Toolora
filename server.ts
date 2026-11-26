import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const upload = multer({ limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB limit

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // Background removal API endpoint
  app.post('/api/remove-background', upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No image file uploaded.' });
      }

      const inputBuffer = req.file.buffer;

      // Use sharp to process image and remove background
      const image = sharp(inputBuffer).ensureAlpha();
      const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

      const width = info.width;
      const height = info.height;
      
      // Sample background color from top-left pixel
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];
      const threshold = 42;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const dist = Math.sqrt(
          Math.pow(r - bgR, 2) + 
          Math.pow(g - bgG, 2) + 
          Math.pow(b - bgB, 2)
        );

        // Make background or very white pixels transparent
        if (dist < threshold || (r > 242 && g > 242 && b > 242)) {
          data[i + 3] = 0; // Alpha = 0
        }
      }

      const outputBuffer = await sharp(data, {
        raw: {
          width,
          height,
          channels: 4
        }
      })
      .png()
      .toBuffer();

      res.setHeader('Content-Type', 'image/png');
      res.send(outputBuffer);
    } catch (err: any) {
      console.error('Background removal error:', err);
      res.status(500).json({ error: err.message || 'Failed to process image background.' });
    }
  });

  // Cloudflare Workers AI image generation endpoint
  app.post('/api/generate-image', async (req, res) => {
    try {
      const { prompt, aspectRatio = '1:1', styleOption = 'Cinematic' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }

      const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
      const apiToken = process.env.CLOUDFLARE_API_TOKEN;

      if (!accountId || !apiToken) {
        return res.status(400).json({ 
          error: 'Cloudflare Workers AI credentials (CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN) are not configured on the backend server. Please configure them in environment variables or use Pollinations AI.' 
        });
      }

      let imgWidth = 1024;
      let imgHeight = 1024;
      if (aspectRatio === '16:9') { imgWidth = 1024; imgHeight = 576; }
      else if (aspectRatio === '9:16') { imgWidth = 576; imgHeight = 1024; }
      else if (aspectRatio === '4:3') { imgWidth = 1024; imgHeight = 768; }
      else if (aspectRatio === '3:4') { imgWidth = 768; imgHeight = 1024; }

      const enhancedPrompt = `${prompt}, ${styleOption} style, high quality, highly detailed`;

      const cfResponse = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            prompt: enhancedPrompt,
            width: imgWidth,
            height: imgHeight
          })
        }
      );

      const cfData = await cfResponse.json() as any;

      if (!cfResponse.ok || !cfData.success) {
        const errMessage = cfData.errors?.[0]?.message || cfData.error || 'Failed to generate image via Cloudflare Workers AI.';
        return res.status(cfResponse.status || 500).json({ error: errMessage });
      }

      const base64Image = cfData.result?.image;
      if (!base64Image) {
        return res.status(500).json({ error: 'Cloudflare Workers AI returned an empty image result.' });
      }

      const imageBuffer = Buffer.from(base64Image, 'base64');
      res.setHeader('Content-Type', 'image/jpeg');
      res.send(imageBuffer);
    } catch (err: any) {
      console.error('Cloudflare image generation error:', err);
      res.status(500).json({ error: err.message || 'Internal server error during Cloudflare image generation.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distDir, 'index.html'));
      });
    }
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
