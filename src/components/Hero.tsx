import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Smile } from 'lucide-react';

interface HeroProps {
  onExploreAll: () => void;
  onExploreAi: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreAll, onExploreAi }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background decorative gradient blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#E76F51]/10 via-[#2A9D8F]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Kicker badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F1] border border-[#E8DCCF] text-xs font-semibold text-[#E76F51] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#E76F51]" />
              <span>Next-Gen Online Productivity Suite</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#171717] leading-[1.1] mb-6 max-w-2xl text-balance">
              Everything You Need. <span className="text-[#E76F51]">One Powerful Platform.</span>
            </h1>

            <p className="text-lg text-[#68615B] font-medium leading-relaxed mb-8 max-w-xl">
              Discover powerful online tools to edit images, manage PDFs, create with AI, and simplify your everyday work without complex software installations.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button 
                onClick={onExploreAll}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-xl shadow-[#E76F51]/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 group"
              >
                Explore All Tools
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                onClick={onExploreAi}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold text-[#171717] bg-[#FFF9F1] hover:bg-[#E8DCCF]/50 border border-[#E8DCCF] rounded-2xl transition-all flex items-center justify-center gap-2.5"
              >
                <Sparkles className="w-5 h-5 text-[#2A9D8F]" />
                Explore AI Tools
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-[#E8DCCF] w-full grid grid-cols-3 gap-4 text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="p-2 rounded-xl bg-[#FFF9F1] border border-[#E8DCCF] text-[#2A9D8F]">
                  <Smile className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">Easy to Use</h4>
                  <p className="text-xs text-[#68615B]">No learning curve</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="p-2 rounded-xl bg-[#FFF9F1] border border-[#E8DCCF] text-[#E76F51]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">Fast Processing</h4>
                  <p className="text-xs text-[#68615B]">Instant browser results</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="p-2 rounded-xl bg-[#FFF9F1] border border-[#E8DCCF] text-[#2A9D8F]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">Secure Experience</h4>
                  <p className="text-xs text-[#68615B]">Private file handling</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Workspace Illustration */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              
              {/* Decorative accent frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#E76F51] to-[#2A9D8F] rounded-3xl opacity-20 blur-xl -z-10" />
              
              <div className="rounded-3xl overflow-hidden border border-[#E8DCCF] shadow-2xl bg-[#FFF9F1]">
                <img 
                  src="/src/assets/images/hero_workspace_illustration_1795431509161.jpg" 
                  alt="Toolora creative designer workspace with image editing, PDF docs, and AI sparkles"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating badge card */}
              <div className="absolute -bottom-6 -left-6 bg-[#FFF9F1] border border-[#E8DCCF] p-4 rounded-2xl shadow-xl hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center font-bold">
                  99%
                </div>
                <div>
                  <p className="text-xs text-[#68615B] font-medium">Processing Accuracy</p>
                  <p className="text-sm font-extrabold text-[#171717]">Trusted by 50,000+ Pros</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
