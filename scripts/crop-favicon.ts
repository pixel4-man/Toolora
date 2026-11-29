import sharp from 'sharp';
import fs from 'fs';

async function generateFavicon() {
  try {
    const logoBuffer = fs.readFileSync('public/toolora-logo.png');
    const metadata = await sharp(logoBuffer).metadata();
    const height = metadata.height || 1000;
    const cropWidth = Math.round(height * 1.05);
    
    await sharp(logoBuffer)
      .extract({ left: 0, top: 0, width: Math.min(cropWidth, metadata.width || 1000), height: height })
      .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile('public/favicon.png');
    console.log('Favicon generated successfully');
  } catch (err) {
    console.error('Favicon generation error:', err);
  }
}

generateFavicon();
