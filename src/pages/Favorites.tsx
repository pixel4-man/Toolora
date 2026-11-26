import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TOOLS_REGISTRY, ToolDefinition } from '../data/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { Heart, ArrowLeft, Sparkles } from 'lucide-react';

export const Favorites: React.FC = () => {
  const { favorites } = useApp();
  const navigate = useNavigate();

  const favoriteTools = TOOLS_REGISTRY.filter(t => favorites.includes(t.id));

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 sm:p-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#E76F51]">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Saved Pinned Utilities</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight">
              Your Favorite Tools
            </h1>
            <p className="text-[#68615B] text-base font-medium max-w-xl">
              Quickly access the tools you use most frequently. Pin or unpin any tool with a single click.
            </p>
          </div>

          <div className="w-20 h-20 rounded-3xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] text-2xl font-black shrink-0 shadow-sm">
            {favorites.length}
          </div>
        </div>

        {favoriteTools.length === 0 ? (
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-16 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#68615B] mx-auto mb-6">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#171717] mb-2">No Favorite Tools Yet</h3>
            <p className="text-[#68615B] text-sm font-medium mb-8">
              Explore our directory of 40+ online utilities and click the heart icon on any tool card to save it to your favorites.
            </p>
            <Link 
              to="/tools"
              className="px-8 py-4 text-base font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-xl shadow-[#E76F51]/20 inline-block transition-all"
            >
              Explore All Tools
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteTools.map((tool: ToolDefinition) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
