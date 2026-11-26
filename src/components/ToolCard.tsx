import React from 'react';
import { ToolDefinition } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Scissors, Sparkles, Minimize2, FileText, FolderPlus, 
  FileDown, QrCode, Wand2, FileSearch, Palette, Images, ShieldCheck, 
  ArrowUpRight, Heart, Maximize, Crop, RefreshCw, FileImage, Image as ImageIcon,
  EyeOff, Pipette, Info, Split, RotateCw, LayoutGrid, FilePlus, Lock, Unlock,
  FileCode, Barcode, Hash, Type, Key, CaseSensitive, Volume2, Link, Scale,
  Eraser, Edit3, Tag, Zap
} from 'lucide-react';

interface ToolCardProps {
  tool: ToolDefinition;
}

const getIconComponent = (iconName: string) => {
  const props = { className: "w-5 h-5 text-[#E76F51]" };
  switch (iconName) {
    case 'Scissors': return <Scissors {...props} />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Maximize2': return <Maximize {...props} />;
    case 'Minimize2': return <Minimize2 {...props} />;
    case 'Maximize': return <Maximize {...props} />;
    case 'Crop': return <Crop {...props} />;
    case 'RefreshCw': return <RefreshCw {...props} />;
    case 'FileImage': return <FileImage {...props} />;
    case 'Image': return <ImageIcon {...props} />;
    case 'FileText': return <FileText className="w-5 h-5 text-[#2A9D8F]" />;
    case 'EyeOff': return <EyeOff {...props} />;
    case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Palette': return <Palette className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Pipette': return <Pipette {...props} />;
    case 'Info': return <Info {...props} />;
    case 'Images': return <Images {...props} />;
    case 'FolderPlus': return <FolderPlus {...props} />;
    case 'Split': return <Split {...props} />;
    case 'FileDown': return <FileDown className="w-5 h-5 text-[#2A9D8F]" />;
    case 'RotateCw': return <RotateCw {...props} />;
    case 'Shield': return <ShieldCheck {...props} />;
    case 'LayoutGrid': return <LayoutGrid {...props} />;
    case 'FilePlus': return <FilePlus {...props} />;
    case 'Lock': return <Lock {...props} />;
    case 'Unlock': return <Unlock {...props} />;
    case 'FileCode': return <FileCode {...props} />;
    case 'Wand2': return <Wand2 className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Eraser': return <Eraser {...props} />;
    case 'Zap': return <Zap className="w-5 h-5 text-[#2A9D8F]" />;
    case 'Edit3': return <Edit3 {...props} />;
    case 'Tag': return <Tag {...props} />;
    case 'QrCode': return <QrCode {...props} />;
    case 'Barcode': return <Barcode {...props} />;
    case 'Hash': return <Hash {...props} />;
    case 'Type': return <Type {...props} />;
    case 'Key': return <Key {...props} />;
    case 'CaseSensitive': return <CaseSensitive {...props} />;
    case 'Volume2': return <Volume2 {...props} />;
    case 'Link': return <Link {...props} />;
    case 'Scale': return <Scale {...props} />;
    default: return <Wand2 {...props} />;
  }
};

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isFavorite, toggleFavorite, addToHistory } = useApp();
  const navigate = useNavigate();
  const favorite = isFavorite(tool.id);

  const handleClick = () => {
    addToHistory(tool.id);
    navigate(tool.route);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(tool.id);
  };

  return (
    <div 
      onClick={handleClick}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      className="group bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-6 hover:border-[#171717] hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 focus:outline-none focus:ring-2 focus:ring-[#171717] active:scale-[0.98] transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
            {getIconComponent(tool.iconName)}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleFavoriteClick}
              aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
              className={`p-2 rounded-xl border transition-all ${
                favorite 
                  ? 'bg-[#E76F51] text-white border-[#E76F51]' 
                  : 'bg-white text-[#68615B] border-[#E8DCCF] hover:text-[#E76F51]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-current' : ''}`} />
            </button>

            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
              tool.badge === 'Premium' 
                ? 'bg-[#171717] text-white border-transparent' 
                : tool.badge === 'Popular' 
                  ? 'bg-[#E76F51]/10 text-[#E76F51] border-[#E76F51]/30'
                  : 'bg-white text-[#2A9D8F] border-[#2A9D8F]/30'
            }`}>
              {tool.badge}
            </span>
          </div>
        </div>

        <div className="text-xs font-bold text-[#68615B] tracking-wide mb-1">
          {tool.categoryLabel}
        </div>
        <h3 className="text-lg font-extrabold text-[#171717] group-hover:text-[#E76F51] transition-colors mb-2 flex items-center justify-between">
          <span>{tool.name}</span>
          {tool.status === 'coming_soon' && (
            <span className="text-[10px] bg-[#E8DCCF]/60 text-[#68615B] px-2 py-0.5 rounded-md font-semibold">
              Soon
            </span>
          )}
        </h3>
        <p className="text-sm text-[#68615B] font-medium leading-relaxed mb-6">
          {tool.description}
        </p>
      </div>

      <div className="pt-4 border-t border-[#E8DCCF] flex items-center justify-between text-sm font-bold text-[#171717]">
        <span className="group-hover:text-[#E76F51] transition-colors">
          {tool.status === 'implemented' ? 'Open Tool' : 'Preview Tool'}
        </span>
        <div className="w-8 h-8 rounded-xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#68615B] group-hover:bg-[#E76F51] group-hover:text-white group-hover:border-[#E76F51] transition-all">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

    </div>
  );
};
