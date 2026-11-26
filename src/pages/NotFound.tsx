import React from 'react';
import { Link } from 'react-router-dom';
import { Wand2, ArrowRight } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 bg-[#F4EDE4] px-4">
      <div className="max-w-lg w-full bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-10 text-center shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Wand2 className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-[#171717] tracking-tight mb-3">404</h1>
        <h2 className="text-xl font-extrabold text-[#171717] mb-2">Page Not Found</h2>
        <p className="text-[#68615B] text-sm font-medium mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved. Explore our tools directory to find what you need.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link 
            to="/"
            className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold text-[#171717] bg-[#F4EDE4] border border-[#E8DCCF] rounded-xl hover:border-[#E76F51] transition-all"
          >
            Back to Home
          </Link>
          <Link 
            to="/tools"
            className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            Explore All Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
