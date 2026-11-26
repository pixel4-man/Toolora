import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { TOOLS_REGISTRY, ToolDefinition } from '../data/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { ArrowLeft, Sparkles, Image as ImageIcon, FileText, Wand2, Video, Film } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  const validCategory = (categoryName && ['ai', 'video', 'image', 'pdf'].includes(categoryName)) 
    ? categoryName as 'ai' | 'video' | 'image' | 'pdf'
    : 'image';

  const categoryTools = TOOLS_REGISTRY.filter(t => t.category === validCategory);

  const getCategoryMeta = () => {
    switch (validCategory) {
      case 'ai':
        return {
          title: 'AI-Powered Tools',
          subtitle: 'Generate stunning imagery and creative content with state-of-the-art AI models.',
          icon: <Wand2 className="w-8 h-8 text-[#E76F51]" />
        };
      case 'video':
        return {
          title: 'Video Creation & Editing Tools',
          subtitle: 'Generate cinematic AI videos and edit video clips directly in your browser.',
          icon: <Video className="w-8 h-8 text-[#2A9D8F]" />
        };
      case 'image':
        return {
          title: 'Professional Image Tools',
          subtitle: 'Remove backgrounds, enhance photos, edit, and watermark your images instantly.',
          icon: <ImageIcon className="w-8 h-8 text-[#E76F51]" />
        };
      case 'pdf':
        return {
          title: 'PDF Document Tools',
          subtitle: 'Convert images and text documents into professional PDF files securely.',
          icon: <FileText className="w-8 h-8 text-[#2A9D8F]" />
        };
    }
  };

  const meta = getCategoryMeta();

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/tools" className="inline-flex items-center gap-2 text-xs font-bold text-[#68615B] hover:text-[#171717] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to All Tools
          </Link>
        </div>

        {/* Header */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 sm:p-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#E76F51]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Category Directory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight">
              {meta.title}
            </h1>
            <p className="text-[#68615B] text-base font-medium max-w-xl">
              {meta.subtitle}
            </p>
          </div>

          <div className="w-20 h-20 rounded-3xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center shrink-0 shadow-sm">
            {meta.icon}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryTools.map((tool: ToolDefinition) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

      </div>
    </div>
  );
};
