import React, { useState } from 'react';
import { TOOLS_REGISTRY, ToolDefinition } from '../data/toolsRegistry';
import { 
  Scissors, Sparkles, Minimize2, FileText, FolderPlus, 
  FileDown, QrCode, Wand2, FileSearch, Palette, Images, ShieldCheck, ArrowUpRight 
} from 'lucide-react';

interface PopularToolsProps {
  onSelectTool: (tool: ToolDefinition) => void;
}

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Scissors': return <Scissors className="w-5 h-5 text-[#E76F51]" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Minimize2': return <Minimize2 className="w-5 h-5 text-[#E76F51]" />;
    case 'FileText': return <FileText className="w-5 h-5 text-[#2A9D8F]" />;
    case 'FolderPlus': return <FolderPlus className="w-5 h-5 text-[#E76F51]" />;
    case 'FileDown': return <FileDown className="w-5 h-5 text-[#2A9D8F]" />;
    case 'QrCode': return <QrCode className="w-5 h-5 text-[#E76F51]" />;
    case 'Wand2': return <Wand2 className="w-5 h-5 text-[#2A9D8F]" />;
    case 'FileSearch': return <FileSearch className="w-5 h-5 text-[#E76F51]" />;
    case 'Palette': return <Palette className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Images': return <Images className="w-5 h-5 text-[#E76F51]" />;
    case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#2A9D8F]" />;
    default: return <Wand2 className="w-5 h-5 text-[#E76F51]" />;
  }
};

export const PopularTools: React.FC<PopularToolsProps> = ({ onSelectTool }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'image' | 'pdf' | 'ai' | 'utility'>('all');

  const popularToolsList = TOOLS_REGISTRY.filter(t => t.badge === 'Popular' || t.badge === 'Free').slice(0, 8);
  const filteredTools = activeTab === 'all' 
    ? popularToolsList 
    : TOOLS_REGISTRY.filter(tool => tool.category === activeTab).slice(0, 8);

  return (
    <section id="tools" className="py-20 bg-[#FFF9F1] border-y border-[#E8DCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            Your Favorite Tools, All in One Place
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Explore our comprehensive suite of online utilities designed for speed, precision, and simplicity.
          </p>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 bg-[#F4EDE4] rounded-2xl border border-[#E8DCCF] max-w-lg mx-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'all' 
                  ? 'bg-white text-[#171717] shadow-sm' 
                  : 'text-[#68615B] hover:text-[#171717]'
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'image' 
                  ? 'bg-white text-[#171717] shadow-sm' 
                  : 'text-[#68615B] hover:text-[#171717]'
              }`}
            >
              Image Tools
            </button>
            <button
              onClick={() => setActiveTab('pdf')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'pdf' 
                  ? 'bg-white text-[#171717] shadow-sm' 
                  : 'text-[#68615B] hover:text-[#171717]'
              }`}
            >
              PDF Tools
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'ai' 
                  ? 'bg-white text-[#171717] shadow-sm' 
                  : 'text-[#68615B] hover:text-[#171717]'
              }`}
            >
              AI Tools
            </button>
            <button
              onClick={() => setActiveTab('utility')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'utility' 
                  ? 'bg-white text-[#171717] shadow-sm' 
                  : 'text-[#68615B] hover:text-[#171717]'
              }`}
            >
              Utilities
            </button>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <div 
              key={tool.id}
              onClick={() => onSelectTool(tool)}
              className="group bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-6 hover:border-[#E76F51] hover:shadow-xl hover:shadow-[#E76F51]/10 transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    {getIconComponent(tool.iconName)}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                    tool.badge === 'Premium' 
                      ? 'bg-[#171717] text-white border-transparent' 
                      : tool.badge === 'Popular' 
                        ? 'bg-[#E76F51]/10 text-[#E76F51] border-[#E76F51]/30'
                        : 'bg-white text-[#2A9D8F] border-[#2A9D8F]/30'
                  }`}>
                    {tool.badge}
                  </span>
                </div>

                <div className="text-xs font-bold text-[#68615B] tracking-wide mb-1">
                  {tool.categoryLabel}
                </div>
                <h3 className="text-lg font-extrabold text-[#171717] group-hover:text-[#E76F51] transition-colors mb-2">
                  {tool.name}
                </h3>
                <p className="text-sm text-[#68615B] font-medium leading-relaxed mb-6">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8DCCF] flex items-center justify-between text-sm font-bold text-[#171717]">
                <span className="group-hover:text-[#E76F51] transition-colors">Open Tool</span>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#68615B] group-hover:bg-[#E76F51] group-hover:text-white group-hover:border-[#E76F51] transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
