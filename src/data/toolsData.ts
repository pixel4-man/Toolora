export interface ToolItem {
  id: string;
  name: string;
  category: 'image' | 'pdf' | 'ai' | 'utility';
  categoryLabel: string;
  description: string;
  badge: 'Free' | 'Premium' | 'Popular';
  iconName: string;
  features: string[];
}

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'background-remover',
    name: 'Background Remover',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Instantly remove image backgrounds with high precision using advanced edge detection.',
    badge: 'Popular',
    iconName: 'Scissors',
    features: ['One-click background removal', 'Transparent PNG output', 'Batch processing support']
  },
  {
    id: 'photo-enhancer',
    name: 'Photo Enhancer',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Upscale resolution, correct lighting, and sharpen details automatically.',
    badge: 'Free',
    iconName: 'Sparkles',
    features: ['AI upscaling up to 4K', 'Noise reduction', 'Color balance tuning']
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Reduce file size by up to 80% without noticeable loss in visual quality.',
    badge: 'Free',
    iconName: 'Minimize2',
    features: ['Lossless & lossy compression', 'PNG, JPEG, WebP support', 'Bulk size reduction']
  },
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert JPG, PNG, or WebP images into clean, multi-page PDF documents in seconds.',
    badge: 'Free',
    iconName: 'FileText',
    features: ['Custom page margins', 'Reorder pages easily', 'High-res document output']
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine multiple PDF files into a single organized document effortlessly.',
    badge: 'Free',
    iconName: 'FolderPlus',
    features: ['Drag-and-drop reordering', 'Secure local processing', 'Fast merge engine']
  },
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Shrink large PDF file sizes for easy emailing and web sharing.',
    badge: 'Popular',
    iconName: 'FileDown',
    features: ['Optimized font embedding', 'Image downsampling', 'Quality control levels']
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    category: 'utility',
    categoryLabel: 'Utility Tools',
    description: 'Create customized QR codes for URLs, Wi-Fi, vCards, and text with logo embedding.',
    badge: 'Free',
    iconName: 'QrCode',
    features: ['High error correction', 'Custom color palettes', 'SVG & PNG download']
  },
  {
    id: 'ai-image-generator',
    name: 'AI Image Generator',
    category: 'ai',
    categoryLabel: 'AI Tools',
    description: 'Generate stunning illustrations, marketing banners, and concept art from text prompts.',
    badge: 'Premium',
    iconName: 'Wand2',
    features: ['Multiple aspect ratios', 'Photorealistic styling', 'High-res generation']
  },
  {
    id: 'ai-text-summarizer',
    name: 'AI Text Summarizer',
    category: 'ai',
    categoryLabel: 'AI Tools',
    description: 'Condense long articles, reports, and documents into clear bulleted takeaways.',
    badge: 'Free',
    iconName: 'FileSearch',
    features: ['Key takeaways extraction', 'Adjustable length', 'Clean formatting']
  },
  {
    id: 'color-palette-generator',
    name: 'Color Palette Generator',
    category: 'utility',
    categoryLabel: 'Utility Tools',
    description: 'Extract harmonious color palettes from images or generate trending UI color schemes.',
    badge: 'Free',
    iconName: 'Palette',
    features: ['HEX & RGB codes', 'Contrast checker', 'Export to CSS/Tailwind']
  },
  {
    id: 'pdf-to-images',
    name: 'PDF to Images',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Extract every page of your PDF into high-resolution JPG or PNG images.',
    badge: 'Free',
    iconName: 'Images',
    features: ['Individual page selection', 'Zip archive download', 'Crisp rendering']
  },
  {
    id: 'watermark-tool',
    name: 'Watermark Remover',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Remove unwanted text, logos, and watermarks cleanly using AI content-aware inpainting.',
    badge: 'Popular',
    iconName: 'ShieldCheck',
    features: ['Interactive selection brush', 'AI content-aware inpainting', 'Before/After comparison slider']
  }
];
