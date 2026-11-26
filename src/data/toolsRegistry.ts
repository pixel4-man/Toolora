export interface ToolDefinition {
  id: string;
  name: string;
  category: 'ai' | 'video' | 'image' | 'pdf';
  categoryLabel: string;
  description: string;
  badge: 'Free' | 'Premium' | 'Popular';
  iconName: string;
  keywords: string[];
  route: string;
  status: 'implemented' | 'coming_soon';
  features: string[];
}

export const TOOLS_REGISTRY: ToolDefinition[] = [
  // --- AI Tools ---
  {
    id: 'ai-image-generator',
    name: 'AI Image Generator',
    category: 'ai',
    categoryLabel: 'AI Tools',
    description: 'Generate stunning illustrations, marketing banners, and concept art from text prompts.',
    badge: 'Popular',
    iconName: 'Wand2',
    keywords: ['ai image generator', 'art', 'text to image', 'stable diffusion'],
    route: '/tools/ai/ai-image-generator',
    status: 'implemented',
    features: ['Multiple aspect ratios', 'Photorealistic styling', 'High-res generation']
  },

  // --- Video Tools ---
  {
    id: 'ai-video-generator',
    name: 'AI Video Generator',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Create cinematic AI video clips and animations instantly from text prompts.',
    badge: 'Premium',
    iconName: 'Video',
    keywords: ['ai video', 'generator', 'animation', 'cinematic'],
    route: '/tools/video/ai-video-generator',
    status: 'implemented',
    features: ['Text-to-video rendering', 'Cinematic motion styles', 'High FPS export']
  },
  {
    id: 'video-editor',
    name: 'Video Editor',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Trim, filter, and edit video clips directly in your browser with pro controls.',
    badge: 'Free',
    iconName: 'Film',
    keywords: ['video editor', 'trim', 'filter', 'cut', 'mp4'],
    route: '/tools/video/video-editor',
    status: 'implemented',
    features: ['Instant clip trimming', 'Cinematic color filters', 'Lossless export']
  },
  {
    id: 'video-downloader',
    name: 'Video Downloader',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Download direct public MP4 and WebM video files easily and securely.',
    badge: 'Free',
    iconName: 'DownloadCloud',
    keywords: ['video downloader', 'download mp4', 'webm', 'save video'],
    route: '/tools/video/video-downloader',
    status: 'implemented',
    features: ['Direct MP4/WebM download', 'Quality selection', 'Fast secure transfer']
  },

  // --- Image Tools ---
  {
    id: 'photo-editor',
    name: 'Photo Editor',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Crop, rotate, adjust colors, and apply professional filters to your photos.',
    badge: 'Free',
    iconName: 'Edit3',
    keywords: ['photo editor', 'crop', 'rotate', 'adjust', 'filters'],
    route: '/tools/image/photo-editor',
    status: 'implemented',
    features: ['Freeform crop & rotate', 'Advanced color grading', 'Instant filters']
  },
  {
    id: 'background-remover',
    name: 'Background Remover',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Instantly remove image backgrounds with high precision using advanced edge detection.',
    badge: 'Popular',
    iconName: 'Scissors',
    keywords: ['background', 'remove', 'transparent', 'png', 'cutout'],
    route: '/tools/image/background-remover',
    status: 'implemented',
    features: ['One-click background removal', 'Transparent PNG output', 'Batch processing support']
  },
  {
    id: 'watermark-tool',
    name: 'Watermark Remover',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Remove unwanted text, logos, and watermarks cleanly using AI content-aware inpainting.',
    badge: 'Popular',
    iconName: 'ShieldCheck',
    keywords: ['watermark remover', 'remove watermark', 'inpainting', 'erase logo', 'clean photo'],
    route: '/tools/image/watermark-tool',
    status: 'implemented',
    features: ['Interactive selection brush', 'AI content-aware inpainting', 'Before/After comparison slider']
  },
  {
    id: 'photo-enhancer',
    name: 'Photo Enhancer',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Upscale resolution, correct lighting, and sharpen details automatically.',
    badge: 'Free',
    iconName: 'Sparkles',
    keywords: ['enhance', 'upscale', 'sharpen', 'lighting', 'quality'],
    route: '/tools/image/photo-enhancer',
    status: 'implemented',
    features: ['AI upscaling up to 4K', 'Noise reduction', 'Color balance tuning']
  },

  // --- PDF Tools ---
  {
    id: 'image-to-pdf',
    name: 'PDF Maker',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert images or text documents into clean, professional PDF files instantly.',
    badge: 'Popular',
    iconName: 'FileText',
    keywords: ['pdf maker', 'image to pdf', 'text to pdf', 'convert'],
    route: '/tools/pdf/image-to-pdf',
    status: 'implemented',
    features: ['Multi-page image to PDF', 'Text document creator', 'Page size & orientation options']
  }
];
