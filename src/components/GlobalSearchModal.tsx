import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOOLS_REGISTRY, ToolDefinition } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  if (!searchOpen) return null;

  const results = query.trim() === '' 
    ? TOOLS_REGISTRY.slice(0, 6) 
    : TOOLS_REGISTRY.filter(tool => 
        tool.name.toLowerCase().includes(query.toLowerCase()) || 
        tool.description.toLowerCase().includes(query.toLowerCase()) ||
        tool.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
        tool.keywords.some(k => k.toLowerCase().includes(query.toLowerCase()))
      );

  const handleSelect = (tool: ToolDefinition) => {
    setSearchOpen(false);
    navigate(tool.route);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-[#E8DCCF]">
          <Search className="w-5 h-5 text-[#68615B]" />
          <input 
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all tools by name, keyword, or category (e.g. PDF, background, QR)..."
            className="w-full text-base font-semibold text-[#171717] bg-transparent focus:outline-none placeholder-[#68615B]/50"
          />
          <button 
            onClick={() => setSearchOpen(false)}
            aria-label="Close search modal"
            className="p-2 text-[#68615B] hover:text-[#171717] hover:bg-[#F4EDE4] rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 max-h-[420px] overflow-y-auto space-y-2">
          {query.trim() === '' && (
            <div className="px-3 py-1.5 text-xs font-bold text-[#68615B] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E76F51]" />
              Popular Tools
            </div>
          )}

          {results.length === 0 ? (
            <div className="text-center py-12 text-[#68615B] text-sm">
              No tools found matching "{query}". Try searching for "PDF", "image", "resize", or "AI".
            </div>
          ) : (
            results.map((tool) => (
              <div 
                key={tool.id}
                onClick={() => handleSelect(tool)}
                className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-[#F4EDE4] border border-transparent hover:border-[#E8DCCF] transition-all cursor-pointer group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-bold text-[#E76F51]">{tool.categoryLabel}</span>
                    <span className="text-[10px] bg-[#E8DCCF]/50 px-2 py-0.5 rounded-md text-[#68615B] font-semibold">
                      {tool.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-[#171717] group-hover:text-[#E76F51] transition-colors">{tool.name}</h4>
                  <p className="text-xs text-[#68615B] truncate max-w-md">{tool.description}</p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#68615B] group-hover:bg-[#E76F51] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-[#E8DCCF] flex items-center justify-between text-xs text-[#68615B]">
          <span>Press ESC to close</span>
          <span>{TOOLS_REGISTRY.length} total online tools</span>
        </div>

      </div>
    </div>
  );
};
