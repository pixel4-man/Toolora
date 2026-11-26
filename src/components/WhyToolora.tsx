import React from 'react';
import { Layers, Smile, Zap, ShieldCheck } from 'lucide-react';

export const WhyToolora: React.FC = () => {
  return (
    <section className="py-20 bg-[#FFF9F1] border-y border-[#E8DCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            Simple Tools. Powerful Results.
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Designed from the ground up for professionals, creators, and everyday knowledge workers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#E76F51] transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF9F1] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] shadow-sm mb-6">
              <Layers className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">All-in-One Platform</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              No more switching between dozens of single-purpose websites. Access images, PDFs, and AI tools under one roof.
            </p>
          </div>

          <div className="bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#2A9D8F] transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF9F1] border border-[#E8DCCF] flex items-center justify-center text-[#2A9D8F] shadow-sm mb-6">
              <Smile className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Easy User Experience</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Clean, intuitive interfaces with drag-and-drop file support and instant preview without steep learning curves.
            </p>
          </div>

          <div className="bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#E76F51] transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF9F1] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] shadow-sm mb-6">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Fast Processing</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Optimized cloud and browser processing engines deliver results in seconds, saving you hours every week.
            </p>
          </div>

          <div className="bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#2A9D8F] transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF9F1] border border-[#E8DCCF] flex items-center justify-center text-[#2A9D8F] shadow-sm mb-6">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Privacy-Focused Design</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Your files and data remain secure with automated local cleanup and encrypted transmission protocols.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
