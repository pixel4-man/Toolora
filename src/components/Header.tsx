import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Wand2, Search, Heart, Menu, X, ArrowRight, User, History, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
  const { favorites, setSearchOpen } = useApp();
  const { currentUser, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#F4EDE4]/95 backdrop-blur-md border-b border-[#E8DCCF] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Logo Zone */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#E76F51] flex items-center justify-center text-white shadow-md shadow-[#E76F51]/20 group-hover:scale-105 transition-transform">
            <Wand2 className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#171717]">
            Toolora<span className="text-[#E76F51]">.</span>
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#68615B]">
          <Link 
            to="/" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/') ? 'text-[#E76F51]' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/tools" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/tools') ? 'text-[#E76F51]' : ''}`}
          >
            All Tools
          </Link>
          <Link 
            to="/tools/image" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/tools/image') ? 'text-[#E76F51]' : ''}`}
          >
            Image Tools
          </Link>
          <Link 
            to="/tools/pdf" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/tools/pdf') ? 'text-[#E76F51]' : ''}`}
          >
            PDF Tools
          </Link>
          <Link 
            to="/tools/ai" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/tools/ai') ? 'text-[#E76F51]' : ''}`}
          >
            AI Tools
          </Link>
          <Link 
            to="/tools/utility" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/tools/utility') ? 'text-[#E76F51]' : ''}`}
          >
            Utility Tools
          </Link>
          <Link 
            to="/pricing" 
            className={`hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 ${isActive('/pricing') ? 'text-[#E76F51]' : ''}`}
          >
            Pricing
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Search Trigger */}
          <button 
            onClick={() => setSearchOpen(true)}
            aria-label="Search tools"
            className="p-2.5 text-[#68615B] hover:text-[#171717] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span className="hidden xl:inline text-xs bg-[#FFF9F1] px-2 py-1 rounded-md border border-[#E8DCCF] text-[#68615B]">
              Search... (Ctrl+K)
            </span>
          </button>

          {/* Favorites Icon */}
          <Link 
            to="/favorites"
            aria-label="Saved favorites"
            className="p-2.5 text-[#68615B] hover:text-[#E76F51] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors relative flex items-center"
          >
            <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'text-[#E76F51] fill-current' : ''}`} />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E76F51] text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* History Icon */}
          <Link 
            to="/history"
            aria-label="Tool usage history"
            className="hidden sm:flex p-2.5 text-[#68615B] hover:text-[#171717] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors items-center"
          >
            <History className="w-4 h-4" />
          </Link>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <Link 
                to="/dashboard"
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFF9F1] border border-[#E8DCCF] text-xs font-bold text-[#171717] hover:border-[#E76F51]"
              >
                <div className="w-6 h-6 rounded-lg bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span>{currentUser.displayName || 'Dashboard'}</span>
              </Link>
              <button 
                onClick={signOut}
                title="Sign Out"
                className="p-2.5 text-[#68615B] hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link 
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#171717] hover:text-[#E76F51] transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>

              <Link 
                to="/signup"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-lg shadow-[#E76F51]/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}

          {/* Mobile Hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2.5 text-[#171717] hover:bg-[#E8DCCF]/40 rounded-xl transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#FFF9F1] border-b border-[#E8DCCF] shadow-xl py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
          <Link 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Home
          </Link>
          <Link 
            to="/tools" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            All Tools Directory
          </Link>
          <Link 
            to="/tools/image" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Image Tools
          </Link>
          <Link 
            to="/tools/pdf" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            PDF Tools
          </Link>
          <Link 
            to="/tools/ai" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            AI Utilities
          </Link>
          <Link 
            to="/tools/utility" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Utility Tools
          </Link>
          <Link 
            to="/pricing" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Pricing & Plans
          </Link>
          <Link 
            to="/favorites" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50 flex items-center justify-between"
          >
            <span>Favorites</span>
            <span className="text-xs bg-[#E76F51] text-white px-2 py-0.5 rounded-full">{favorites.length}</span>
          </Link>
          <Link 
            to="/history" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#171717] hover:text-[#E76F51] py-2 border-b border-[#E8DCCF]/50"
          >
            Tool History
          </Link>

          <div className="pt-4 flex flex-col gap-3">
            {currentUser ? (
              <>
                <Link 
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 text-center text-sm font-semibold text-[#171717] bg-[#F4EDE4] rounded-xl border border-[#E8DCCF]"
                >
                  My Dashboard ({currentUser.displayName || 'Account'})
                </Link>
                <button 
                  onClick={() => { setMobileMenuOpen(false); signOut(); }}
                  className="w-full py-3 text-center text-sm font-semibold text-red-600 bg-red-50 rounded-xl"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 text-center text-sm font-semibold text-[#171717] bg-[#F4EDE4] rounded-xl border border-[#E8DCCF]"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 text-center text-sm font-semibold text-white bg-[#E76F51] rounded-xl shadow-md"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
