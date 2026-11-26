import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: "What is Toolora?",
    answer: "Toolora is an all-in-one online productivity platform that brings together image editors, PDF management tools, AI generators, and utility apps into a single seamless interface."
  },
  {
    question: "Are the tools free to use?",
    answer: "Yes! Many core tools like image compressors, converters, QR code generators, and basic PDF utilities are completely free to use without any mandatory sign-up."
  },
  {
    question: "Do I need to create an account?",
    answer: "An account is optional for free tools. Creating a free account allows you to access saved history, favorites, and higher usage limits across the platform."
  },
  {
    question: "Are my uploaded files secure?",
    answer: "Absolutely. All files are transmitted securely using encrypted protocols and are automatically purged from our temporary processing servers after your session."
  },
  {
    question: "What is included in the Premium plan?",
    answer: "The Premium plan unlocks advanced batch processing, higher file size limits, unrestricted AI generation credits, priority server queues, and high-resolution exports."
  },
  {
    question: "Can I use Toolora on mobile devices?",
    answer: "Yes, Toolora is fully responsive and optimized for smartphones and tablets, allowing you to edit images and manage PDFs directly from your mobile browser."
  }
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#F4EDE4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Got questions about Toolora? We have clear answers.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left font-extrabold text-[#171717] flex items-center justify-between gap-4 hover:text-[#E76F51] transition-colors"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <div className={`w-8 h-8 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#E76F51] text-white border-[#E76F51]' : 'text-[#68615B]'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-[#68615B] font-medium text-sm sm:text-base leading-relaxed border-t border-[#E8DCCF]/50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
