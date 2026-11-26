import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { 
  Upload, Trash2, ArrowUp, ArrowDown, FileText, 
  Download, RefreshCw, Sliders, Check, AlertCircle, Plus 
} from 'lucide-react';

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  size: number;
}

export const PdfMakerWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'images' | 'text'>('images');
  
  // Images to PDF state
  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<'a4' | 'a3' | 'letter' | 'legal'>('a4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [margin, setMargin] = useState<number>(10); // in mm
  
  // Text to PDF state
  const [docTitle, setDocTitle] = useState('My Document');
  const [docSubtitle, setDocSubtitle] = useState('Generated with Toolora PDF Maker');
  const [docContent, setDocContent] = useState('Enter your document paragraphs and notes here...\n\nToolora PDF Maker lets you format and export professional documents instantly.');
  
  // Output state
  const [pdfDataUrl, setPdfDataUrl] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files) {
      const newItems: ImageItem[] = [];
      Array.from(e.target.files).forEach((file) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
        if (validTypes.includes(file.type) || file.type.startsWith('image/')) {
          if (file.size <= 25 * 1024 * 1024) {
            newItems.push({
              id: Math.random().toString(36).substring(2, 9),
              file,
              previewUrl: URL.createObjectURL(file),
              name: file.name,
              size: file.size
            });
          }
        }
      });
      setImages(prev => [...prev, ...newItems]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (id: string) => {
    setImages(prev => {
      const target = prev.find(item => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter(item => item.id !== id);
    });
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newImages = [...images];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newImages.length) return;
    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;
    setImages(newImages);
  };

  const handleGeneratePdf = async () => {
    setErrorMessage(null);
    setIsGenerating(true);

    try {
      const pdf = new jsPDF({
        orientation: orientation,
        unit: 'mm',
        format: pageSize
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      if (activeTab === 'images') {
        if (images.length === 0) {
          throw new Error('Please upload at least one image to convert to PDF.');
        }

        for (let i = 0; i < images.length; i++) {
          if (i > 0) pdf.addPage();
          const item = images[i];
          
          await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              try {
                const imgWidth = img.width;
                const imgHeight = img.height;
                const availableWidth = pageWidth - (margin * 2);
                const availableHeight = pageHeight - (margin * 2);

                let ratio = Math.min(availableWidth / imgWidth, availableHeight / imgHeight);
                let w = imgWidth * ratio;
                let h = imgHeight * ratio;

                let x = margin + (availableWidth - w) / 2;
                let y = margin + (availableHeight - h) / 2;

                // Add image to PDF
                const format = item.file.type === 'image/png' ? 'PNG' : 'JPEG';
                pdf.addImage(img, format, x, y, w, h);
                resolve(true);
              } catch (err) {
                reject(err);
              }
            };
            img.onerror = () => reject(new Error(`Failed to load image: ${item.name}`));
            img.src = item.previewUrl;
          });
        }
        setPageCount(images.length);
      } else {
        // Text to PDF
        if (!docTitle.trim() && !docContent.trim()) {
          throw new Error('Please enter a title or content for your text document.');
        }

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(22);
        pdf.setTextColor(23, 17, 23);
        pdf.text(docTitle, margin, margin + 10);

        if (docSubtitle.trim()) {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(12);
          pdf.setTextColor(104, 97, 91);
          pdf.text(docSubtitle, margin, margin + 18);
        }

        pdf.setDrawColor(232, 220, 207);
        pdf.line(margin, margin + 24, pageWidth - margin, margin + 24);

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(11);
        pdf.setTextColor(40, 40, 40);

        const splitText = pdf.splitTextToSize(docContent, pageWidth - (margin * 2));
        pdf.text(splitText, margin, margin + 32);

        setPageCount(pdf.getNumberOfPages());
      }

      const dataUri = pdf.output('datauristring');
      setPdfDataUrl(dataUri);
    } catch (err: any) {
      console.error("PDF Generation Error:", err);
      setErrorMessage(err.message || 'Failed to generate PDF document.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!pdfDataUrl) return;
    const pdf = new jsPDF({
      orientation: orientation,
      unit: 'mm',
      format: pageSize
    });
    // Re-generate or save
    const fileName = activeTab === 'images' ? 'toolora_images_document.pdf' : `${docTitle.toLowerCase().replace(/\s+/g, '_')}.pdf`;
    
    // Quick download trigger using a temporary anchor
    const link = document.createElement('a');
    link.href = pdfDataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    images.forEach(item => URL.revokeObjectURL(item.previewUrl));
    setImages([]);
    setPdfDataUrl(null);
    setPageCount(0);
    setErrorMessage(null);
  };

  return (
    <div className="space-y-8">
      
      {/* Mode Switcher Tabs */}
      <div className="flex rounded-2xl bg-[#F4EDE4] p-1.5 border border-[#E8DCCF] max-w-md mx-auto">
        <button
          onClick={() => { setActiveTab('images'); setPdfDataUrl(null); }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'images' 
              ? 'bg-[#171717] text-white shadow-md' 
              : 'text-[#68615B] hover:text-[#171717]'
          }`}
        >
          <Upload className="w-4 h-4 text-[#E76F51]" />
          <span>Images to PDF</span>
        </button>
        <button
          onClick={() => { setActiveTab('text'); setPdfDataUrl(null); }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'text' 
              ? 'bg-[#171717] text-white shadow-md' 
              : 'text-[#68615B] hover:text-[#171717]'
          }`}
        >
          <FileText className="w-4 h-4 text-[#2A9D8F]" />
          <span>Text to PDF</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Input & Settings */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <h3 className="text-xl font-extrabold text-[#171717] flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#E76F51]" />
            <span>{activeTab === 'images' ? 'Upload & Organize Images' : 'Document Content & Layout'}</span>
          </h3>

          {activeTab === 'images' ? (
            <div className="space-y-6">
              {/* File Input */}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFilesUpload}
                multiple 
                accept="image/jpeg,image/png,image/webp,image/jpg"
                className="hidden" 
              />

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#E8DCCF] rounded-2xl p-8 text-center bg-[#F4EDE4]/40 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mb-3 shadow-sm">
                  <Plus className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-[#171717] mb-1">Click to add images or drag & drop</p>
                <p className="text-xs text-[#68615B]">Supports JPG, PNG, WEBP (Multiple files allowed)</p>
              </div>

              {/* Uploaded Images List */}
              {images.length > 0 && (
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  <div className="text-xs font-bold text-[#171717] uppercase tracking-wider">
                    Selected Images ({images.length})
                  </div>
                  {images.map((item, idx) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF]">
                      <div className="flex items-center gap-3">
                        <img src={item.previewUrl} alt={item.name} className="w-12 h-12 object-cover rounded-xl border border-[#E8DCCF]" />
                        <div>
                          <h4 className="text-xs font-bold text-[#171717] truncate max-w-[180px]">{item.name}</h4>
                          <p className="text-[10px] text-[#68615B]">{Math.round(item.size / 1024)} KB</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handleMove(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg bg-white border border-[#E8DCCF] text-[#68615B] hover:text-[#171717] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleMove(idx, 'down')}
                          disabled={idx === images.length - 1}
                          className="p-1.5 rounded-lg bg-white border border-[#E8DCCF] text-[#68615B] hover:text-[#171717] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleRemoveImage(item.id)}
                          className="p-1.5 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#171717]">Document Title</label>
                <input 
                  type="text" 
                  value={docTitle} 
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717]"
                  placeholder="Enter document title..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#171717]">Subtitle / Author</label>
                <input 
                  type="text" 
                  value={docSubtitle} 
                  onChange={(e) => setDocSubtitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717]"
                  placeholder="Enter subtitle..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#171717]">Document Content</label>
                <textarea 
                  rows={6}
                  value={docContent} 
                  onChange={(e) => setDocContent(e.target.value)}
                  className="w-full p-4 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] resize-none"
                  placeholder="Type or paste your document content here..."
                />
              </div>
            </div>
          )}

          {/* PDF Page Setup Options */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E8DCCF]">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#171717]">Page Size</label>
              <select 
                value={pageSize} 
                onChange={(e: any) => setPageSize(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#171717]"
              >
                <option value="a4">A4 Standard</option>
                <option value="a3">A3 Large</option>
                <option value="letter">US Letter</option>
                <option value="legal">US Legal</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#171717]">Orientation</label>
              <select 
                value={orientation} 
                onChange={(e: any) => setOrientation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#171717]"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#171717]">Page Margins: {margin} mm</label>
            <input 
              type="range" 
              min="0" 
              max="30" 
              step="5"
              value={margin} 
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full accent-[#E76F51]"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={handleGeneratePdf}
              disabled={isGenerating || (activeTab === 'images' && images.length === 0)}
              className="flex-1 py-4 text-sm font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-lg shadow-[#E76F51]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FileText className="w-4 h-4" />}
              <span>{isGenerating ? 'Generating PDF...' : 'Generate PDF'}</span>
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-4 text-sm font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-2xl hover:text-[#171717] transition-all cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Right Column: PDF Preview & Download */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold text-[#171717]">PDF Live Preview</h3>
              {pageCount > 0 && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] border border-[#2A9D8F]/30">
                  {pageCount} Page{pageCount > 1 ? 's' : ''} Generated
                </span>
              )}
            </div>

            <div className="w-full h-96 sm:h-[420px] rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] overflow-hidden flex items-center justify-center relative">
              {pdfDataUrl ? (
                <iframe 
                  src={`${pdfDataUrl}#toolbar=0&view=FitH`} 
                  title="PDF Preview"
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#68615B] mx-auto shadow-sm">
                    <FileText className="w-7 h-7" />
                  </div>
                  <h4 className="text-sm font-bold text-[#171717]">No PDF Generated Yet</h4>
                  <p className="text-xs text-[#68615B] max-w-xs mx-auto">
                    {activeTab === 'images' ? 'Upload images and click "Generate PDF" to view live preview.' : 'Enter your document content and click "Generate PDF".'}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#E8DCCF] flex items-center justify-between gap-4">
            <button
              onClick={handleReset}
              className="px-5 py-3 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleDownload}
              disabled={!pdfDataUrl}
              className="flex-1 py-3 px-6 text-xs font-bold text-white bg-[#2A9D8F] hover:bg-[#238276] rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Document</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
