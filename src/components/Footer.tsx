import React from 'react';
import { Wand2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171717] text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#E76F51] flex items-center justify-center text-white">
                <Wand2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Toolora<span className="text-[#E76F51]">.</span>
              </span>
            </div>
            <p className="text-[#A39E98] text-sm font-medium leading-relaxed max-w-sm">
              The ultimate all-in-one online productivity platform for image editing, PDF document management, and AI creation.
            </p>
          </div>

          {/* Tools Column */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">Tools & Features</h4>
            <ul className="space-y-3 text-sm font-medium text-[#A39E98]">
              <li><a href="#tools" className="hover:text-white transition-colors">Image Tools</a></li>
              <li><a href="#tools" className="hover:text-white transition-colors">PDF Tools</a></li>
              <li><a href="#tools" className="hover:text-white transition-colors">AI Utilities</a></li>
              <li><a href="#tools" className="hover:text-white transition-colors">QR Code Generator</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-3 text-sm font-medium text-[#A39E98]">
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ & Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4">Legal & Contact</h4>
            <ul className="space-y-3 text-sm font-medium text-[#A39E98]">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security Overview</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A39E98]">
          <p>© {new Date().getFullYear()} Toolora Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
