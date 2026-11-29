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

  // Sitemap.xml endpoint
  app.get('/sitemap.xml', (_req, res) => {
    const domain = 'https://toolora.codemart.workers.dev';
    const staticRoutes = [
      '',
      '/tools',
      '/tools/ai',
      '/tools/video',
      '/tools/image',
      '/tools/pdf',
      '/pricing'
    ];
    const toolRoutes = [
      '/tools/ai/ai-image-generator',
      '/tools/video/ai-video-generator',
      '/tools/video/video-editor',
      '/tools/video/video-downloader',
      '/tools/image/photo-editor',
      '/tools/image/background-remover',
      '/tools/image/watermark-tool',
      '/tools/image/photo-enhancer',
      '/tools/pdf/image-to-pdf'
    ];

    const allRoutes = [...new Set([...staticRoutes, ...toolRoutes])];
    const currentDate = new Date().toISOString().split('T')[0];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url>
    <loc>${domain}${route}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '' ? '1.0' : route.includes('/tools/') ? '0.8' : '0.6'}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.status(200).send(xml);
  });

  // Robots.txt endpoint
  app.get('/robots.txt', (_req, res) => {
    const domain = 'https://toolora.codemart.workers.dev';
    const robots = `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /login
Disallow: /signup
Disallow: /favorites
Disallow: /history
Disallow: /api/

Sitemap: ${domain}/sitemap.xml
`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(robots);
  });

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

  // Video URL verification endpoint for Video Downloader
  app.post('/api/verify-video', async (req, res) => {
    try {
      const { url } = req.body;
      if (!url || typeof url !== 'string') {
        return res.status(400).json({ error: 'Valid video URL is required.' });
      }

      const lower = url.toLowerCase();
      if (!lower.startsWith('http://') && !lower.startsWith('https://')) {
        return res.status(400).json({ error: 'Please enter a valid URL starting with http:// or https://' });
      }

      if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
        return res.status(400).json({ 
          error: 'YouTube URLs cannot be downloaded directly due to platform terms of service and DRM restrictions. Please provide a direct public MP4 or WebM video file URL.' 
        });
      }

      if (lower.includes('instagram.com')) {
        return res.status(400).json({ 
          error: 'Instagram links require user authentication and private API permissions. Please provide a direct public MP4 or WebM video file URL.' 
        });
      }

      // Verify direct video accessibility via HEAD/GET
      const response = await fetch(url, { 
        method: 'GET', 
        headers: { 
          'Range': 'bytes=0-1024',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) TooloraVideoDownloader/1.0'
        } 
      });
      if (!response.ok) {
        return res.status(400).json({ error: `Unable to access video URL (HTTP status: ${response.status}). Ensure the link is direct and publicly accessible.` });
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('video/') && !lower.endsWith('.mp4') && !lower.endsWith('.webm') && !lower.includes('commondatastorage')) {
        return res.status(400).json({ error: 'The URL did not return a valid video stream or file (mp4/webm). Please provide a direct video file link.' });
      }

      res.json({ 
        success: true, 
        title: 'Verified Direct Video Stream', 
        format: lower.includes('.webm') ? 'WebM Video' : 'MP4 Video',
        size: response.headers.get('content-length') ? `${Math.round(Number(response.headers.get('content-length')) / (1024 * 1024))} MB` : 'Stream'
      });
    } catch (err: any) {
      console.error('Video verification error:', err);
      res.status(500).json({ error: err.message || 'Failed to verify video URL. Check network connection or CORS restrictions.' });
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
