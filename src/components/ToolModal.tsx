import React, { useState } from 'react';
import { ToolItem } from '../data/toolsData';
import { X, Upload, Sparkles, Check, Download, RefreshCw, Sliders } from 'lucide-react';

interface ToolModalProps {
  tool: ToolItem | null;
  onClose: () => void;
}

export const ToolModal: React.FC<ToolModalProps> = ({ tool, onClose }) => {
  if (!tool) return null;

  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [inputText, setInputText] = useState('');

  const handleProcess = () => {
    setProcessing(true);
    setCompleted(false);
    setTimeout(() => {
      setProcessing(false);
      setCompleted(true);
    }, 1500);
  };

  const resetModal = () => {
    setCompleted(false);
    setProcessing(false);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E8DCCF]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex items-center justify-center text-[#E76F51]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#68615B]">{tool.categoryLabel}</span>
              <h3 className="text-xl font-extrabold text-[#171717]">{tool.name}</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#68615B] hover:text-[#171717] hover:bg-[#F4EDE4] rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body Workspace */}
        <div className="py-6 space-y-6">
          <p className="text-sm text-[#68615B] font-medium">
            {tool.description}
          </p>

          {!completed && !processing && (
            <div className="space-y-4">
              {/* Dropzone mockup */}
              <div className="border-2 border-dashed border-[#E8DCCF] rounded-2xl p-8 text-center bg-[#F4EDE4]/50 hover:bg-[#F4EDE4] transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mb-3 shadow-sm">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-[#171717] mb-1">Drag and drop your file here</p>
                <p className="text-xs text-[#68615B]">Supports PNG, JPG, PDF, or WebP up to 50MB</p>
                <button 
                  onClick={handleProcess}
                  className="mt-4 px-4 py-2 text-xs font-bold text-[#171717] bg-white border border-[#E8DCCF] rounded-xl shadow-sm hover:border-[#E76F51] transition-all"
                >
                  Browse Files
                </button>
              </div>

              {/* Text input for AI or QR tools */}
              {(tool.category === 'ai' || tool.id === 'qr-code-generator') && (
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-2 uppercase tracking-wide">
                    {tool.id === 'qr-code-generator' ? 'Enter URL or Text' : 'Enter AI Prompt'}
                  </label>
                  <input 
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={tool.id === 'qr-code-generator' ? 'https://example.com' : 'E.g., Cinematic portrait of a futuristic city...'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] focus:outline-none focus:border-[#E76F51]"
                  />
                </div>
              )}

              {/* Key Features checklist */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-[#68615B] uppercase tracking-wider mb-3">Tool Capabilities:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#171717]">
                      <div className="w-4 h-4 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {processing && (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-4 border-[#E76F51] border-t-transparent animate-spin mx-auto" />
              <p className="text-base font-extrabold text-[#171717]">Processing your file with Toolora Engine...</p>
              <p className="text-xs text-[#68615B]">Applying optimizations and generating secure output</p>
            </div>
          )}

          {completed && (
            <div className="py-8 text-center space-y-4 bg-[#F4EDE4] rounded-2xl border border-[#E8DCCF]">
              <div className="w-14 h-14 rounded-full bg-[#2A9D8F] text-white flex items-center justify-center mx-auto shadow-lg">
                <Check className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-extrabold text-[#171717]">Processing Complete!</h4>
              <p className="text-xs text-[#68615B] max-w-sm mx-auto">
                Your file has been successfully processed and optimized. Ready for download.
              </p>
              <div className="pt-4 flex items-center justify-center gap-3">
                <button 
                  onClick={resetModal}
                  className="px-5 py-2.5 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Process Another
                </button>
                <button 
                  onClick={() => { alert('Downloaded successfully!'); onClose(); }}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download File
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Action */}
        {!completed && !processing && (
          <div className="pt-6 border-t border-[#E8DCCF] flex items-center justify-end gap-3">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-[#68615B] bg-[#F4EDE4] border border-[#E8DCCF] rounded-xl hover:text-[#171717] transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleProcess}
              className="px-6 py-2.5 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Sliders className="w-4 h-4" />
              Run Tool Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
