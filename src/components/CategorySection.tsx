import React from 'react';
import { ArrowRight, Image as ImageIcon, FileText, Wand2, Video } from 'lucide-react';

interface CategorySectionProps {
  onSelectCategory: (category: 'ai' | 'video' | 'image' | 'pdf') => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-20 bg-[#F4EDE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            Explore Specialized Tool Categories
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Everything structured logically so you can find the exact utility you need in milliseconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Category 1: AI Tools */}
          <div 
            onClick={() => onSelectCategory('ai')}
            className="group relative bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#E76F51] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center">
                  <Wand2 className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F4EDE4] text-[#171717] border border-[#E8DCCF]">
                  AI Powered
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-3 group-hover:text-[#E76F51] transition-colors">
                AI Tools
              </h3>
              <p className="text-[#68615B] font-medium text-sm leading-relaxed mb-8">
                Generate stunning illustrations and concept art from text prompts instantly.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DCCF] text-sm font-bold text-[#171717]">
              <span className="group-hover:text-[#E76F51] transition-colors text-xs">Explore AI Tools</span>
              <div className="w-10 h-10 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center group-hover:bg-[#E76F51] group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Category 2: Video Tools */}
          <div 
            onClick={() => onSelectCategory('video')}
            className="group relative bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#2A9D8F] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center">
                  <Video className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F4EDE4] text-[#171717] border border-[#E8DCCF]">
                  2 Utilities
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-3 group-hover:text-[#2A9D8F] transition-colors">
                Video Tools
              </h3>
              <p className="text-[#68615B] font-medium text-sm leading-relaxed mb-8">
                Create AI video clips and edit video files directly in your browser.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DCCF] text-sm font-bold text-[#171717]">
              <span className="group-hover:text-[#2A9D8F] transition-colors text-xs">Explore Video Tools</span>
              <div className="w-10 h-10 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center group-hover:bg-[#2A9D8F] group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Category 3: Image Tools */}
          <div 
            onClick={() => onSelectCategory('image')}
            className="group relative bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#E76F51] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center">
                  <ImageIcon className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F4EDE4] text-[#171717] border border-[#E8DCCF]">
                  4 Utilities
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-3 group-hover:text-[#E76F51] transition-colors">
                Image Tools
              </h3>
              <p className="text-[#68615B] font-medium text-sm leading-relaxed mb-8">
                Photo editing, background removal, watermarking, and photo enhancement.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DCCF] text-sm font-bold text-[#171717]">
              <span className="group-hover:text-[#E76F51] transition-colors text-xs">Explore Image Tools</span>
              <div className="w-10 h-10 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center group-hover:bg-[#E76F51] group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Category 4: PDF Tools */}
          <div 
            onClick={() => onSelectCategory('pdf')}
            className="group relative bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 hover:border-[#2A9D8F] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center">
                  <FileText className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F4EDE4] text-[#171717] border border-[#E8DCCF]">
                  PDF Creator
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-3 group-hover:text-[#2A9D8F] transition-colors">
                PDF Tools
              </h3>
              <p className="text-[#68615B] font-medium text-sm leading-relaxed mb-8">
                Convert images and text documents into professional PDF files instantly.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DCCF] text-sm font-bold text-[#171717]">
              <span className="group-hover:text-[#2A9D8F] transition-colors text-xs">Explore PDF Tools</span>
              <div className="w-10 h-10 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center group-hover:bg-[#2A9D8F] group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
