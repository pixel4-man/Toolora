import React, { useState } from 'react';
import { Wand2, Search, Menu, X, ArrowRight, User } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenAuth }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F4EDE4]/90 backdrop-blur-md border-b border-[#E8DCCF] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand title wordmark */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#E76F51] flex items-center justify-center text-white shadow-md shadow-[#E76F51]/20 group-hover:scale-105 transition-transform">
            <Wand2 className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#171717]">
            Toolora<span className="text-[#E76F51]">.</span>
          </span>
        </a>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#68615B]">
          <a href="#tools" className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0">All Tools</a>
          <a href="#categories" className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0">Image & PDF</a>
          <a href="#how-it-works" className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0">How It Works</a>
          <a href="#pricing" className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0">Pricing</a>
          <a href="#faq" className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0">FAQ</a>
        </nav>

        {/* Zone 3: Primary action + search + auth */}
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={onOpenSearch}
            aria-label="Search tools"
            className="p-2.5 text-[#68615B] hover:text-[#171717] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline text-xs bg-[#FFF9F1] px-2 py-1 rounded-md border border-[#E8DCCF] text-[#68615B]">
              Search... (Ctrl+K)
            </span>
          </button>

          <button 
            onClick={() => onOpenAuth('signin')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#171717] hover:text-[#E76F51] transition-colors whitespace-nowrap"
          >
            <User className="w-4 h-4" />
            Sign In
          </button>

          <button 
            onClick={() => onOpenAuth('signup')}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-lg shadow-[#E76F51]/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile hamburger menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2.5 text-[#171717] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FFF9F1] border-b border-[#E8DCCF] shadow-xl py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
          <a 
            href="#tools" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            All Tools
          </a>
          <a 
            href="#categories" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Image & PDF Tools
          </a>
          <a 
            href="#how-it-works" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            How It Works
          </a>
          <a 
            href="#pricing" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Pricing
          </a>
          <a 
            href="#faq" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2"
          >
            FAQ
          </a>
          <div className="pt-4 flex flex-col gap-3">
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('signin'); }}
              className="w-full py-3 text-center text-sm font-semibold text-[#171717] bg-[#F4EDE4] rounded-xl border border-[#E8DCCF]"
            >
              Sign In
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }}
              className="w-full py-3 text-center text-sm font-semibold text-white bg-[#E76F51] rounded-xl shadow-md"
            >
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
