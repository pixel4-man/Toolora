import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

interface PricingPreviewProps {
  onSelectPlan: (plan: 'free' | 'premium') => void;
}

export const PricingPreview: React.FC<PricingPreviewProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 bg-[#FFF9F1] border-y border-[#E8DCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Start for free, upgrade when you need advanced capabilities and higher limits.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-bold ${!isAnnual ? 'text-[#171717]' : 'text-[#68615B]'}`}>
              Monthly Billing
            </span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle annual billing"
              className="w-14 h-8 rounded-full bg-[#E8DCCF] p-1 transition-colors relative"
            >
              <div className={`w-6 h-6 rounded-full bg-[#E76F51] shadow-md transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-bold flex items-center gap-1.5 ${isAnnual ? 'text-[#171717]' : 'text-[#68615B]'}`}>
              Annual Billing 
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] font-extrabold border border-[#2A9D8F]/30">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Free Plan */}
          <div className="bg-[#F4EDE4] border border-[#E8DCCF] rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#2A9D8F] transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-extrabold text-[#171717]">Free Plan</h3>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white text-[#2A9D8F] border border-[#E8DCCF]">
                  Forever Free
                </span>
              </div>
              <p className="text-[#68615B] text-sm font-medium mb-6">
                Essential utilities for everyday personal use and quick edits.
              </p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl sm:text-5xl font-black text-[#171717]">$0</span>
                <span className="text-[#68615B] font-semibold">/ month</span>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#E8DCCF] mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-[#171717]">Access to selected free image & PDF tools</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-[#171717]">Standard browser processing speeds</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-[#171717]">Limited daily AI utility usage</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-[#171717]">Basic file exports & standard resolution</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onSelectPlan('free')}
              className="w-full py-4 text-center font-bold text-[#171717] bg-white hover:bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-[#171717] text-white border border-[#171717] rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#E76F51] text-white text-xs font-extrabold px-4 py-1.5 rounded-bl-2xl">
              Most Popular
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-2xl font-extrabold text-white">Premium Plan</h3>
                <Sparkles className="w-5 h-5 text-[#E76F51]" />
              </div>
              <p className="text-[#A39E98] text-sm font-medium mb-6">
                Unlimited access for professionals, creators, and growing businesses.
              </p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  ${isAnnual ? '12' : '15'}
                </span>
                <span className="text-[#A39E98] font-semibold">/ month {isAnnual ? '(billed annually)' : ''}</span>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E76F51]/20 text-[#E76F51] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-white">Access to ALL tools including Premium utilities</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E76F51]/20 text-[#E76F51] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-white">Higher file size limits & batch processing</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E76F51]/20 text-[#E76F51] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-white">Extended AI generation & summarization limits</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E76F51]/20 text-[#E76F51] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-white">Priority queue processing & advanced HD exports</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onSelectPlan('premium')}
              className="w-full py-4 text-center font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl transition-all shadow-xl shadow-[#E76F51]/30 flex items-center justify-center gap-2"
            >
              Upgrade to Premium
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
