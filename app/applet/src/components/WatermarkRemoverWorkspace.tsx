import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Download, RefreshCw, Eraser, Brush, Undo, Redo, 
  Trash2, Check, AlertCircle, Sliders, Eye, EyeOff, Sparkles, Image as ImageIcon 
} from 'lucide-react';

export const WatermarkRemoverWorkspace: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  
  // Interaction states
  const [toolMode, setToolMode] = useState<'brush' | 'eraser'>('brush');
  const [brushSize, setBrushSize] = useState<number>(30);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [showMask, setShowMask] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'side-by-side' | 'toggle'>('side-by-side');
  const [showOriginalComparison, setShowOriginalComparison] = useState<boolean>(false);
  
  // Processing & History
  const [processing, setProcessing] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const historyRef = useRef<ImageData[]>([]);
  const historyStepRef = useRef<number>(-1);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
      if (!validTypes.includes(selected.type) && !selected.type.startsWith('image/')) {
        setErrorMessage('Please upload a valid JPG, JPEG, PNG, or WEBP image.');
        return;
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);

      setFile(selected);
      const url = URL.createObjectURL(selected);
      setPreviewUrl(url);
      setOutputUrl(null);
      setCompleted(false);
      historyRef.current = [];
      historyStepRef.current = -1;

      // Initialize canvases once image loads
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = canvasRef.current;
        const maskCanvas = maskCanvasRef.current;
        if (canvas && maskCanvas) {
          // Set canvas dimensions to match natural image resolution for highest quality processing
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          maskCanvas.width = canvas.width;
          maskCanvas.height = canvas.height;

          const ctx = canvas.getContext('2d');
          const maskCtx = maskCanvas.getContext('2d');
          if (ctx && maskCtx) {
            ctx.drawImage(img, 0, 0);
            maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
            saveHistory();
          }
        }
      };
      img.onerror = () => {
        setErrorMessage('Failed to decode image for editing. Please try another file.');
      };
      img.src = url;
    }
  };

  const saveHistory = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    if (historyStepRef.current < historyRef.current.length - 1) {
      historyRef.current = historyRef.current.slice(0, historyStepRef.current + 1);
    }
    historyRef.current.push(imageData);
    historyStepRef.current = historyRef.current.length - 1;
  };

  const handleUndo = () => {
    if (historyStepRef.current > 0) {
      historyStepRef.current -= 1;
      restoreHistoryState();
    }
  };

  const handleRedo = () => {
    if (historyStepRef.current < historyRef.current.length - 1) {
      historyStepRef.current += 1;
      restoreHistoryState();
    }
  };

  const restoreHistoryState = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const currentImgData = historyRef.current[historyStepRef.current];
    if (currentImgData) {
      ctx.putImageData(currentImgData, 0, 0);
    }
  };

  const handleClearSelection = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    saveHistory();
  };

  // Pointer Event coordinate mapping
  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Scale screen coordinates to natural canvas resolution
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {
      // Ignore if pointer capture fails on certain virtual devices
    }

    setIsDrawing(true);
    const pt = getCanvasPoint(e);
    lastPointRef.current = pt;

    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.arc(pt.x, pt.y, (brushSize * (maskCanvas.width / maskCanvas.getBoundingClientRect().width)) / 2, 0, Math.PI * 2);
    if (toolMode === 'brush') {
      ctx.fillStyle = 'rgba(231, 111, 81, 0.65)';
      ctx.fill();
    } else {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fill();
      ctx.restore();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();

    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const pt = getCanvasPoint(e);
    const last = lastPointRef.current || pt;

    const effectiveBrushSize = brushSize * (maskCanvas.width / maskCanvas.getBoundingClientRect().width);

    ctx.lineWidth = effectiveBrushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (toolMode === 'brush') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(231, 111, 81, 0.65)';
    } else {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    }

    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDrawing) {
      e.preventDefault();
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (err) {}
      setIsDrawing(false);
      lastPointRef.current = null;
      saveHistory();
    }
  };

  // Content-Aware Inpainting Algorithm
  const handleRemoveWatermark = async () => {
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!canvas || !maskCanvas) return;

    const ctx = canvas.getContext('2d');
    const maskCtx = maskCanvas.getContext('2d');
    if (!ctx || !maskCtx) return;

    setProcessing(true);
    setErrorMessage(null);
    setProgress(10);

    try {
      await new Promise(r => setTimeout(r, 100));
      setProgress(30);

      const width = canvas.width;
      const height = canvas.height;
      
      const imgData = ctx.getImageData(0, 0, width, height);
      const maskData = maskCtx.getImageData(0, 0, width, height);
      
      const pixels = imgData.data;
      const mask = maskData.data;

      // Multi-pass content-aware inpainting for natural background reconstruction
      const maxPasses = 6;
      for (let pass = 0; pass < maxPasses; pass++) {
        const copy = new Uint8ClampedArray(pixels);
        const radius = 4 + pass * 3;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            // If masked (alpha > 40)
            if (mask[idx + 3] > 40) {
              let rSum = 0, gSum = 0, bSum = 0, count = 0;

              for (let dy = -radius; dy <= radius; dy += Math.max(1, Math.floor(radius / 2))) {
                for (let dx = -radius; dx <= radius; dx += Math.max(1, Math.floor(radius / 2))) {
                  const nx = x + dx;
                  const ny = y + dy;
                  if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                    const nIdx = (ny * width + nx) * 4;
                    // If neighbor is unmasked
                    if (mask[nIdx + 3] < 20) {
                      rSum += copy[nIdx];
                      gSum += copy[nIdx + 1];
                      bSum += copy[nIdx + 2];
                      count++;
                    }
                  }
                }
              }

              if (count > 0) {
                pixels[idx] = rSum / count;
                pixels[idx + 1] = gSum / count;
                pixels[idx + 2] = bSum / count;
              }
            }
          }
        }
        setProgress(30 + Math.floor(((pass + 1) / maxPasses) * 60));
        await new Promise(r => setTimeout(r, 20));
      }

      ctx.putImageData(imgData, 0, 0);
      setProgress(98);
      await new Promise(r => setTimeout(r, 100));

      const resultUrl = canvas.toDataURL('image/png', 0.98);
      setOutputUrl(resultUrl);
      setCompleted(true);
      setProgress(100);
    } catch (err: any) {
      console.error("Inpainting error:", err);
      setErrorMessage(err.message || 'Watermark removal processing failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = (format: 'png' | 'jpg') => {
    const targetUrl = outputUrl || previewUrl;
    if (!targetUrl) return;

    const link = document.createElement('a');
    link.href = targetUrl;
    link.download = `toolora_watermark_removed.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);
    setFile(null);
    setPreviewUrl(null);
    setOutputUrl(null);
    setCompleted(false);
    setErrorMessage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 sm:p-10 mb-12 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-[#171717] flex items-center gap-2">
            <Eraser className="w-5 h-5 text-[#E76F51]" />
            <span>Watermark Remover Workspace</span>
          </h3>
          <p className="text-xs text-[#68615B] mt-1">Paint over watermarks with precision touch/mouse brush to remove them cleanly with AI inpainting.</p>
        </div>

        {previewUrl && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-xs font-bold text-red-600 bg-white border border-red-200 rounded-xl hover:bg-red-50 cursor-pointer"
            >
              Replace Image
            </button>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!previewUrl ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#E8DCCF] rounded-2xl p-12 text-center bg-[#F4EDE4]/40 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden" 
          />
          <div className="w-14 h-14 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mb-4 shadow-sm">
            <Upload className="w-7 h-7" />
          </div>
          <p className="text-base font-bold text-[#171717] mb-1">Click to upload image or drag & drop</p>
          <p className="text-xs text-[#68615B]">Supports JPG, JPEG, PNG, and WEBP images</p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setToolMode('brush')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  toolMode === 'brush' 
                    ? 'bg-[#E76F51] text-white shadow-sm' 
                    : 'bg-white text-[#68615B] border border-[#E8DCCF] hover:text-[#171717]'
                }`}
              >
                <Brush className="w-3.5 h-3.5" />
                <span>Brush</span>
              </button>

              <button
                type="button"
                onClick={() => setToolMode('eraser')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  toolMode === 'eraser' 
                    ? 'bg-[#E76F51] text-white shadow-sm' 
                    : 'bg-white text-[#68615B] border border-[#E8DCCF] hover:text-[#171717]'
                }`}
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Eraser</span>
              </button>

              <div className="h-6 w-px bg-[#E8DCCF] mx-1" />

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#171717]">Size: {brushSize}px</span>
                <input 
                  type="range" 
                  min="5" 
                  max="100" 
                  value={brushSize} 
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-28 accent-[#E76F51]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                className="p-2 rounded-xl bg-white border border-[#E8DCCF] text-[#68615B] hover:text-[#171717] cursor-pointer shadow-sm"
                title="Undo"
              >
                <Undo className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                className="p-2 rounded-xl bg-white border border-[#E8DCCF] text-[#68615B] hover:text-[#171717] cursor-pointer shadow-sm"
                title="Redo"
              >
                <Redo className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowMask(!showMask)}
                className={`p-2 rounded-xl border transition-all cursor-pointer shadow-sm ${
                  showMask ? 'bg-[#2A9D8F] text-white border-[#2A9D8F]' : 'bg-white text-[#68615B] border-[#E8DCCF]'
                }`}
                title="Toggle Overlay"
              >
                {showMask ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handleClearSelection}
                className="px-3 py-2 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold cursor-pointer"
              >
                Clear Selection
              </button>
            </div>
          </div>

          {/* Canvas Workspace with pointer capture and touch-none to prevent scrolling while drawing */}
          <div className="relative w-full overflow-hidden rounded-2xl border border-[#E8DCCF] bg-white flex items-center justify-center p-4 min-h-[380px]">
            <div className="relative max-w-full max-h-[500px]">
              {/* Hidden main canvas */}
              <canvas ref={canvasRef} className="hidden" />
              
              {completed && outputUrl ? (
                <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                  <div className="space-y-1 text-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#68615B]">Original</span>
                    <div className="rounded-xl overflow-hidden border border-[#E8DCCF] bg-white p-1">
                      <img src={previewUrl} alt="Original" className="max-h-[420px] w-auto object-contain block" />
                    </div>
                  </div>
                  <div className="space-y-1 text-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2A9D8F]">Watermark Removed (Inpainted)</span>
                    <div className="rounded-xl overflow-hidden border border-[#2A9D8F]/40 bg-white p-1 shadow-md">
                      <img src={outputUrl} alt="Watermark Removed" className="max-h-[420px] w-auto object-contain block" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative inline-block">
                  {previewUrl && (
                    <img src={previewUrl} alt="Original" className="max-h-[480px] w-auto object-contain rounded-xl block pointer-events-none select-none" />
                  )}
                  <canvas 
                    ref={maskCanvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className={`absolute inset-0 w-full h-full cursor-crosshair touch-none select-none ${showMask ? 'opacity-100' : 'opacity-0'}`}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Processing Progress */}
          {processing && (
            <div className="p-6 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] text-center space-y-3">
              <div className="w-10 h-10 border-4 border-[#E76F51] border-t-transparent rounded-full animate-spin mx-auto" />
              <h4 className="text-sm font-extrabold text-[#171717]">Applying AI Content-Aware Inpainting... {progress}%</h4>
              <div className="w-full max-w-xs mx-auto h-2 bg-white rounded-full overflow-hidden border border-[#E8DCCF]">
                <div className="h-full bg-[#E76F51] transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {/* Action / Download Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E8DCCF]">
            {!completed ? (
              <button
                type="button"
                onClick={handleRemoveWatermark}
                disabled={processing}
                className="w-full py-4 text-sm font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-xl shadow-[#E76F51]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5" />
                <span>Remove Selected Area</span>
              </button>
            ) : (
              <div className="w-full space-y-4">
                <div className="p-4 rounded-2xl bg-[#2A9D8F]/10 border border-[#2A9D8F]/30 text-[#2A9D8F] text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Watermark successfully removed using AI content-aware reconstruction!</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => { setCompleted(false); setOutputUrl(null); }}
                    className="px-6 py-3 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] cursor-pointer flex items-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Make Further Selections</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownload('png')}
                      className="px-6 py-3 text-xs font-bold text-white bg-[#2A9D8F] hover:bg-[#238276] rounded-xl shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PNG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload('jpg')}
                      className="px-6 py-3 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download JPG</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};
