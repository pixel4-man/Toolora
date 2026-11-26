import React, { useState } from 'react';
import { TOOLS_DATA, ToolItem } from '../data/toolsData';
import { Search, X, ArrowUpRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTool: (tool: ToolItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectTool }) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const results = TOOLS_DATA.filter(tool => 
    tool.name.toLowerCase().includes(query.toLowerCase()) || 
    tool.description.toLowerCase().includes(query.toLowerCase()) ||
    tool.categoryLabel.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl max-w-xl w-full p-6 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-[#E8DCCF]">
          <Search className="w-5 h-5 text-[#68615B]" />
          <input 
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name, category, or keyword..."
            className="w-full text-base font-semibold text-[#171717] bg-transparent focus:outline-none placeholder-[#68615B]/50"
          />
          <button 
            onClick={onClose}
            aria-label="Close search modal"
            className="p-2 text-[#68615B] hover:text-[#171717] hover:bg-[#F4EDE4] rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 max-h-96 overflow-y-auto space-y-2">
          {results.length === 0 ? (
            <div className="text-center py-8 text-[#68615B] text-sm">
              No matching tools found for "{query}".
            </div>
          ) : (
            results.map((tool) => (
              <div 
                key={tool.id}
                onClick={() => { onSelectTool(tool); onClose(); }}
                className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-[#F4EDE4] border border-transparent hover:border-[#E8DCCF] transition-all cursor-pointer group"
              >
                <div>
                  <div className="text-xs font-bold text-[#E76F51] mb-0.5">{tool.categoryLabel}</div>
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
          <span>{results.length} tools available</span>
        </div>

      </div>
    </div>
  );
};
