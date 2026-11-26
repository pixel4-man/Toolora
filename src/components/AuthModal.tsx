import React, { useState } from 'react';
import { X, Wand2, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  mode: 'signin' | 'signup' | null;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose }) => {
  if (!mode) return null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      alert(mode === 'signin' ? 'Signed in successfully!' : 'Account created successfully!');
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl max-w-md w-full p-8 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-6 border-b border-[#E8DCCF]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#E76F51] flex items-center justify-center text-white">
              <Wand2 className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#171717]">
              Toolora<span className="text-[#E76F51]">.</span>
            </span>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close auth modal"
            className="p-2 text-[#68615B] hover:text-[#171717] hover:bg-[#F4EDE4] rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="py-6">
          <h3 className="text-2xl font-extrabold text-[#171717] mb-2">
            {mode === 'signin' ? 'Welcome Back' : 'Create Your Free Account'}
          </h3>
          <p className="text-sm text-[#68615B] font-medium mb-6">
            {mode === 'signin' 
              ? 'Enter your credentials to access your saved tools and history.' 
              : 'Get started with free access to all core image, PDF, and AI utilities.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wide">
                Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] focus:outline-none focus:border-[#E76F51]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#171717] mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] focus:outline-none focus:border-[#E76F51]"
              />
            </div>

            <button 
              type="submit"
              disabled={submitted}
              className="w-full py-4 text-base font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-lg shadow-[#E76F51]/25 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {submitted ? 'Processing...' : (mode === 'signin' ? 'Sign In' : 'Create Account')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="pt-4 border-t border-[#E8DCCF] text-center text-xs text-[#68615B]">
          {mode === 'signin' ? (
            <p>Don't have an account? <button onClick={() => {}} className="text-[#E76F51] font-bold hover:underline">Sign Up</button></p>
          ) : (
            <p>Already have an account? <button onClick={() => {}} className="text-[#E76F51] font-bold hover:underline">Sign In</button></p>
          )}
        </div>

      </div>
    </div>
  );
};
