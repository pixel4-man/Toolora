import React from 'react';
import { MousePointerClick, UploadCloud, DownloadCloud } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-[#F4EDE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-4">
            How Toolora Works in 3 Simple Steps
          </h2>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Get your tasks done instantly without installing bulky desktop apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Step 1 */}
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 text-center relative group hover:border-[#E76F51] transition-all">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#E76F51] text-white font-extrabold flex items-center justify-center shadow-lg">
              01
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mt-4 mb-6 group-hover:scale-110 transition-transform">
              <MousePointerClick className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Choose Your Tool</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Browse our catalog of image editors, PDF converters, and AI generators to find exactly what you need.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 text-center relative group hover:border-[#2A9D8F] transition-all">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#2A9D8F] text-white font-extrabold flex items-center justify-center shadow-lg">
              02
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#2A9D8F] mx-auto mt-4 mb-6 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Upload or Input</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Drag and drop your files or type your content into our streamlined, user-friendly workspace.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 text-center relative group hover:border-[#E76F51] transition-all">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#E76F51] text-white font-extrabold flex items-center justify-center shadow-lg">
              03
            </div>
            <div className="w-16 h-16 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mt-4 mb-6 group-hover:scale-110 transition-transform">
              <DownloadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-3">Process & Download</h3>
            <p className="text-[#68615B] text-sm font-medium leading-relaxed">
              Experience instant processing and download your polished, high-resolution result immediately.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
