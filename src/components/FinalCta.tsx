import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCtaProps {
  onExploreAll: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onExploreAll }) => {
  return (
    <section className="py-20 bg-[#FFF9F1] border-t border-[#E8DCCF] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#E76F51]/10 via-transparent to-[#2A9D8F]/15 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="w-16 h-16 rounded-3xl bg-[#E76F51] text-white flex items-center justify-center mx-auto mb-6 shadow-xl shadow-[#E76F51]/30">
          <Sparkles className="w-8 h-8" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#171717] tracking-tight mb-4 max-w-2xl mx-auto text-balance">
          Make Your Work Easier with Toolora.
        </h2>

        <p className="text-[#68615B] text-lg font-medium mb-8 max-w-xl mx-auto">
          Everything you need to create, convert, and improve. Get started in seconds with no installation required.
        </p>

        <button 
          onClick={onExploreAll}
          className="px-8 py-4 text-base font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-xl shadow-[#E76F51]/25 transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-3 group"
        >
          Explore All Tools
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

      </div>
    </section>
  );
};
