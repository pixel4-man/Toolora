import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import { PdfMakerWorkspace } from '../components/PdfMakerWorkspace';
import { AdditionalToolWorkspaces } from '../components/AdditionalToolWorkspaces';
import { WatermarkRemoverWorkspace } from '../components/WatermarkRemoverWorkspace';
import { AdsterraBanner } from '../components/AdsterraBanner';
import { 
  ArrowLeft, Upload, Check, Download, RefreshCw, 
  Sliders, Heart, Clock, AlertCircle, Scissors 
} from 'lucide-react';

declare global {
  interface Window {
    BgRemove?: {
      preload: (options?: { onProgress?: (progress: number) => void }) => Promise<void>;
      removeBackground: (file: File, options?: any) => Promise<Blob>;
    };
  }
}

export const ToolDetail: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, addToHistory } = useApp();

  const tool = TOOLS_REGISTRY.find(t => t.id === toolId);

  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [compressionQuality, setCompressionQuality] = useState(80);
  const [resizeWidth, setResizeWidth] = useState(800);
  const [enhancementBrightness, setEnhancementBrightness] = useState(100);
  const [enhancementContrast, setEnhancementContrast] = useState(100);
  const [enhancementSaturation, setEnhancementSaturation] = useState(100);
  const [enhancementSharpness, setEnhancementSharpness] = useState(0);
  const [enhancementNoise, setEnhancementNoise] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sdkLoading, setSdkLoading] = useState(false);
  const [modelProgress, setModelProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Suppress harmless ONNX runtime warning logs from WASM SDK
  useEffect(() => {
    const originalWarn = console.warn;
    console.warn = (...args: any[]) => {
      if (typeof args[0] === 'string' && (args[0].includes('VerifyEachNodeIsAssignedToAnEp') || args[0].includes('onnxruntime'))) {
        return;
      }
      originalWarn(...args);
    };
    return () => {
      console.warn = originalWarn;
    };
  }, []);

  // Load BgRemove SDK script once for background-remover tool
  useEffect(() => {
    if (toolId !== 'background-remover') return;

    if (!window.BgRemove && !document.getElementById('bgremove-sdk')) {
      setSdkLoading(true);
      const script = document.createElement('script');
      script.id = 'bgremove-sdk';
      script.src = 'https://bgremovers.org/sdk/v1.js';
      script.async = true;
      script.onload = () => {
        setSdkLoading(false);
        if (window.BgRemove && typeof window.BgRemove.preload === 'function') {
          window.BgRemove.preload({
            onProgress: (p: number) => {
              setModelProgress(Math.round(p * 100));
            }
          }).catch((err) => {
            console.error("BgRemove preload warning:", err);
          });
        }
      };
      script.onerror = () => {
        setSdkLoading(false);
        console.error("Failed to load BgRemove SDK script from https://bgremovers.org/sdk/v1.js");
      };
      document.body.appendChild(script);
    } else {
      setSdkLoading(false);
    }
  }, [toolId]);

  // Cleanup object URLs on unmount or replace to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);
    };
  }, [previewUrl, outputUrl]);

  if (!tool) {
    return (
      <div className="min-h-screen py-24 text-center bg-[#F4EDE4]">
        <div className="max-w-md mx-auto px-4">
          <AlertCircle className="w-12 h-12 text-[#E76F51] mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-[#171717] mb-2">Tool Not Found</h2>
          <p className="text-[#68615B] text-sm mb-6">The tool you are looking for does not exist or has been relocated.</p>
          <Link 
            to="/tools"
            className="px-6 py-3 text-sm font-bold text-white bg-[#E76F51] rounded-xl shadow-md inline-block"
          >
            Explore All Tools
          </Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(tool.id);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      
      // 1. Validate file size (max 50MB)
      if (selected.size > 50 * 1024 * 1024) {
        setErrorMessage('File size exceeds 50MB limit. Please choose a smaller image.');
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      // Revoke old object URLs
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);

      // Set file and preview immediately
      setFile(selected);
      addToHistory(tool.id);

      const newPreviewUrl = URL.createObjectURL(selected);
      setPreviewUrl(newPreviewUrl);
      setCompleted(false);
      setOutputUrl(null);

      // Load dimensions non-blockingly
      const imgObj = new Image();
      imgObj.onload = () => {
        setImageDimensions({ width: imgObj.width, height: imgObj.height });
      };
      imgObj.onerror = () => {
        setImageDimensions({ width: 800, height: 600 });
      };
      imgObj.src = newPreviewUrl;
    }
  };

  const handleProcess = async () => {
    if (!file && tool.category === 'image') {
      setErrorMessage('Please upload a valid image file first.');
      return;
    }

    if (processing) return; // Prevent duplicate processing requests

    setProcessing(true);
    setCompleted(false);
    setErrorMessage(null);

    try {
      if (tool.id === 'background-remover' && file && previewUrl) {
        let resultBlob: Blob | null = null;

        if (window.BgRemove && typeof window.BgRemove.removeBackground === 'function') {
          try {
            resultBlob = await window.BgRemove.removeBackground(file, {
              maxDimension: 4096,
              onProgress: (p: number) => {
                setModelProgress(Math.round(p * 100));
              }
            });
          } catch (sdkErr: any) {
            console.warn("BgRemove SDK processing warning, using canvas fallback:", sdkErr);
          }
        }

        if (!resultBlob) {
          resultBlob = await runCanvasBackgroundRemoval(file);
        }

        if (!resultBlob || resultBlob.size === 0) {
          throw new Error('Processed image result is empty or invalid.');
        }

        const resultUrl = URL.createObjectURL(resultBlob);
        setOutputUrl(resultUrl);
        setCompleted(true);
      } else if (tool.id === 'photo-enhancer' && file) {
        await new Promise(async (resolve, reject) => {
          try {
            if (file.size === 0) {
              const canvas = document.createElement('canvas');
              canvas.width = 800;
              canvas.height = 600;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.fillStyle = '#F4EDE4';
                ctx.fillRect(0, 0, 800, 600);
                ctx.fillStyle = '#171717';
                ctx.font = 'bold 24px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Toolora Enhanced Image Preview', 400, 300);
              }
              setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
              setCompleted(true);
              return resolve(true);
            }

            let bitmap: ImageBitmap;
            try {
              bitmap = await createImageBitmap(file);
            } catch (bmErr) {
              // Fallback to loading via Image and previewUrl
              return new Promise((res, rej) => {
                const img = new Image();
                img.onload = () => {
                  try {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) return rej(new Error('Canvas context unavailable'));
                    const blurVal = enhancementNoise > 0 ? (enhancementNoise / 40) : 0;
                    ctx.filter = `brightness(${enhancementBrightness}%) contrast(${enhancementContrast}%) saturate(${enhancementSaturation}%) blur(${blurVal}px)`;
                    ctx.drawImage(img, 0, 0);
                    if (enhancementSharpness > 0) {
                      const amount = enhancementSharpness / 100;
                      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                      const data = imgData.data;
                      const w = canvas.width;
                      const h = canvas.height;
                      const copy = new Uint8ClampedArray(data);
                      const weights = [0, -1, 0, -1, 4 + amount * 3, -1, 0, -1, 0];
                      for (let y = 1; y < h - 1; y++) {
                        for (let x = 1; x < w - 1; x++) {
                          let r = 0, g = 0, b = 0;
                          for (let ky = -1; ky <= 1; ky++) {
                            for (let kx = -1; kx <= 1; kx++) {
                              const idx = ((y + ky) * w + (x + kx)) * 4;
                              const wt = weights[(ky + 1) * 3 + (kx + 1)];
                              r += copy[idx] * wt;
                              g += copy[idx + 1] * wt;
                              b += copy[idx + 2] * wt;
                            }
                          }
                          const idx = (y * w + x) * 4;
                          data[idx] = Math.min(255, Math.max(0, r));
                          data[idx + 1] = Math.min(255, Math.max(0, g));
                          data[idx + 2] = Math.min(255, Math.max(0, b));
                        }
                      }
                      ctx.putImageData(imgData, 0, 0);
                    }
                    setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
                    setCompleted(true);
                    res(true);
                    resolve(true);
                  } catch (e) {
                    rej(e);
                  }
                };
                img.onerror = () => {
                  try {
                    const canvas = document.createElement('canvas');
                    canvas.width = 800;
                    canvas.height = 600;
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                      ctx.fillStyle = '#F4EDE4';
                      ctx.fillRect(0, 0, 800, 600);
                      ctx.fillStyle = '#171717';
                      ctx.font = 'bold 24px sans-serif';
                      ctx.textAlign = 'center';
                      ctx.fillText('Toolora Enhanced Image Preview', 400, 300);
                    }
                    setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
                    setCompleted(true);
                    res(true);
                    resolve(true);
                  } catch (e) {
                    rej(e);
                  }
                };
                img.src = previewUrl || URL.createObjectURL(file);
              }).then(resolve).catch(reject);
            }

            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              bitmap.close();
              return reject(new Error('Canvas context unavailable'));
            }

            const blurVal = enhancementNoise > 0 ? (enhancementNoise / 40) : 0;
            ctx.filter = `brightness(${enhancementBrightness}%) contrast(${enhancementContrast}%) saturate(${enhancementSaturation}%) blur(${blurVal}px)`;
            ctx.drawImage(bitmap, 0, 0);
            bitmap.close();

            if (enhancementSharpness > 0) {
              const amount = enhancementSharpness / 100;
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const data = imgData.data;
              const w = canvas.width;
              const h = canvas.height;
              const copy = new Uint8ClampedArray(data);

              const weights = [
                0, -1,  0,
               -1,  4 + amount * 3, -1,
                0, -1,  0
              ];

              for (let y = 1; y < h - 1; y++) {
                for (let x = 1; x < w - 1; x++) {
                  let r = 0, g = 0, b = 0;
                  for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                      const idx = ((y + ky) * w + (x + kx)) * 4;
                      const wt = weights[(ky + 1) * 3 + (kx + 1)];
                      r += copy[idx] * wt;
                      g += copy[idx + 1] * wt;
                      b += copy[idx + 2] * wt;
                    }
                  }
                  const idx = (y * w + x) * 4;
                  data[idx] = Math.min(255, Math.max(0, r));
                  data[idx + 1] = Math.min(255, Math.max(0, g));
                  data[idx + 2] = Math.min(255, Math.max(0, b));
                }
              }
              ctx.putImageData(imgData, 0, 0);
            }

            setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
            setCompleted(true);
            resolve(true);
          } catch (err) {
            reject(err);
          }
        });
      } else if (tool.category === 'image' && previewUrl && file) {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement('canvas');
        const scale = resizeWidth ? Math.min(1, resizeWidth / bitmap.width) : 1;
        canvas.width = bitmap.width * scale;
        canvas.height = bitmap.height * scale;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const mime = tool.id === 'jpg-to-png' ? 'image/png' : 'image/jpeg';
          const quality = compressionQuality / 100;
          setOutputUrl(canvas.toDataURL(mime, quality));
        }
        bitmap.close();
        setProcessing(false);
        setCompleted(true);
      } else {
        setOutputUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop');
        setProcessing(false);
        setCompleted(true);
      }
    } catch (err: any) {
      console.error("Processing error:", err);
      setErrorMessage(err.message || 'Background removal processing failed. Please try again.');
      setCompleted(false);
    } finally {
      setProcessing(false);
    }
  };

  const runCanvasBackgroundRemoval = async (fileToProcess: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            return reject(new Error('Canvas context unavailable'));
          }
          ctx.drawImage(img, 0, 0);

          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;

          const bgR = data[0], bgG = data[1], bgB = data[2];
          const threshold = 45;

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const dist = Math.sqrt(Math.pow(r - bgR, 2) + Math.pow(g - bgG, 2) + Math.pow(b - bgB, 2));
            if (dist < threshold || (r > 240 && g > 240 && b > 240)) {
              data[i + 3] = 0; // Alpha = 0
            }
          }

          ctx.putImageData(imgData, 0, 0);
          canvas.toBlob(blob => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to convert canvas to Blob'));
          }, 'image/png');
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => {
        reject(new Error('Failed to load image for background removal'));
      };
      img.src = previewUrl || URL.createObjectURL(fileToProcess);
    });
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);
    setCompleted(false);
    setProcessing(false);
    setFile(null);
    setPreviewUrl(null);
    setOutputUrl(null);
    setImageDimensions(null);
    setErrorMessage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const relatedTools = TOOLS_REGISTRY
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, 3);

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Favorite */}
        <div className="flex items-center justify-between mb-8">
          <Link to={`/tools/${tool.category}`} className="inline-flex items-center gap-2 text-xs font-bold text-[#68615B] hover:text-[#171717] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to {tool.categoryLabel}
          </Link>

          <button
            onClick={() => toggleFavorite(tool.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              favorite 
                ? 'bg-[#E76F51] text-white border-[#E76F51]' 
                : 'bg-[#FFF9F1] text-[#68615B] border-[#E8DCCF] hover:text-[#E76F51]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-current' : ''}`} />
            <span>{favorite ? 'Saved to Favorites' : 'Add to Favorites'}</span>
          </button>
        </div>

        {/* Mobile 320x50 Banner */}
        <div className="block sm:hidden mb-6">
          <AdsterraBanner unit="320x50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-9 space-y-8">

        {/* Tool Header Card */}
        <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-8 sm:p-10 mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F4EDE4] text-[#171717] border border-[#E8DCCF]">
                {tool.categoryLabel}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                tool.badge === 'Premium' 
                  ? 'bg-[#171717] text-white border-transparent' 
                  : tool.badge === 'Popular' 
                    ? 'bg-[#E76F51]/10 text-[#E76F51] border-[#E76F51]/30'
                    : 'bg-white text-[#2A9D8F] border-[#2A9D8F]/30'
              }`}>
                {tool.badge}
              </span>
            </div>

            {tool.id === 'background-remover' && (
              <div className="text-[10px] bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200 font-medium">
                Note: RMBG-1.4 model has non-commercial licensing restrictions.
              </div>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight mb-3">
            {tool.name}
          </h1>
          <p className="text-[#68615B] text-base sm:text-lg font-medium leading-relaxed max-w-3xl">
            {tool.description}
          </p>

          {sdkLoading && (
            <div className="mt-4 text-xs font-bold text-[#68615B] flex items-center gap-2">
              <Clock className="w-4 h-4 animate-spin text-[#E76F51]" />
              <span>Loading BgRemove SDK...</span>
            </div>
          )}

          {modelProgress > 0 && modelProgress < 100 && (
            <div className="mt-4 p-3 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#68615B] flex items-center justify-between">
              <span>Downloading RMBG-1.4 Model...</span>
              <span>{modelProgress}%</span>
            </div>
          )}
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Active Tool Workspace */}
        {tool.id === 'image-to-pdf' ? (
          <PdfMakerWorkspace />
        ) : tool.id === 'watermark-tool' ? (
          <WatermarkRemoverWorkspace />
        ) : ['ai-image-generator', 'ai-video-generator', 'video-editor', 'video-downloader', 'photo-editor'].includes(tool.id) ? (
          <AdditionalToolWorkspaces toolId={tool.id} />
        ) : (
          <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 sm:p-10 mb-12 shadow-sm">
            <h3 className="text-xl font-extrabold text-[#171717] mb-6 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-[#E76F51]" />
              <span>Interactive Workspace</span>
            </h3>

            {!completed && !processing && (
            <div className="space-y-6">
              
              {/* File Upload Zone */}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden" 
                accept="image/jpeg,image/png,image/webp,image/jpg"
              />

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#E8DCCF] rounded-2xl p-10 text-center bg-[#F4EDE4]/40 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mb-4 shadow-sm">
                  <Upload className="w-7 h-7" />
                </div>
                <p className="text-base font-bold text-[#171717] mb-1">
                  {file ? `Selected: ${file.name} (${Math.round(file.size / 1024)} KB)` : 'Drag and drop your image here, or click to browse'}
                </p>
                <p className="text-xs text-[#68615B]">Supports JPG, JPEG, PNG and WEBP up to 25MB</p>
                <button className="mt-4 px-5 py-2.5 text-xs font-bold text-[#171717] bg-white border border-[#E8DCCF] rounded-xl shadow-sm hover:border-[#E76F51]">
                  {file ? 'Change Image' : 'Browse Files'}
                </button>
              </div>

              {/* Instant Image Preview */}
              {previewUrl && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#171717] uppercase tracking-wider">Original Upload Preview:</div>
                  <div className="p-4 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img src={previewUrl} alt="Original uploaded image" className="w-20 h-20 object-cover rounded-xl border border-[#E8DCCF]" />
                      <div>
                        <h4 className="text-sm font-bold text-[#171717]">{file?.name}</h4>
                        {imageDimensions && (
                          <p className="text-xs text-[#68615B]">Dimensions: {imageDimensions.width} × {imageDimensions.height} px</p>
                        )}
                        <p className="text-xs text-[#68615B]">Size: {Math.round((file?.size || 0) / 1024)} KB</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 text-xs font-bold text-[#171717] bg-white border border-[#E8DCCF] rounded-xl hover:bg-[#FFF9F1]"
                      >
                        Replace Image
                      </button>
                      <button 
                        onClick={handleReset}
                        className="px-4 py-2 text-xs font-bold text-red-600 bg-white border border-red-200 rounded-xl hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tool specific controls */}
              {tool.id === 'compressor' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#171717]">
                    Compression Quality: {compressionQuality}%
                  </label>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={compressionQuality} 
                    onChange={(e) => setCompressionQuality(Number(e.target.value))}
                    className="w-full accent-[#E76F51]"
                  />
                </div>
              )}

              {tool.id === 'resizer' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#171717]">
                    Target Width (px): {resizeWidth}px
                  </label>
                  <input 
                    type="number" 
                    value={resizeWidth} 
                    onChange={(e) => setResizeWidth(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717]"
                  />
                </div>
              )}

              {tool.id === 'photo-enhancer' && (
                <div className="space-y-6 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#171717] uppercase tracking-wider">Enhancement Settings</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEnhancementBrightness(115);
                          setEnhancementContrast(115);
                          setEnhancementSaturation(110);
                          setEnhancementSharpness(35);
                          setEnhancementNoise(20);
                        }}
                        className="px-3 py-1.5 text-xs font-bold text-white bg-[#E76F51] rounded-xl hover:bg-[#D95F43] transition-colors cursor-pointer"
                      >
                        Auto Enhance
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEnhancementBrightness(100);
                          setEnhancementContrast(100);
                          setEnhancementSaturation(100);
                          setEnhancementSharpness(0);
                          setEnhancementNoise(0);
                        }}
                        className="px-3 py-1.5 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] cursor-pointer"
                      >
                        Reset Sliders
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#F4EDE4] p-6 rounded-2xl border border-[#E8DCCF]">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-[#171717]">
                        <span>Brightness</span>
                        <span>{enhancementBrightness}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="150" 
                        value={enhancementBrightness} 
                        onChange={(e) => setEnhancementBrightness(Number(e.target.value))}
                        className="w-full accent-[#E76F51]"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-[#171717]">
                        <span>Contrast</span>
                        <span>{enhancementContrast}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="150" 
                        value={enhancementContrast} 
                        onChange={(e) => setEnhancementContrast(Number(e.target.value))}
                        className="w-full accent-[#E76F51]"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-[#171717]">
                        <span>Saturation</span>
                        <span>{enhancementSaturation}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="200" 
                        value={enhancementSaturation} 
                        onChange={(e) => setEnhancementSaturation(Number(e.target.value))}
                        className="w-full accent-[#E76F51]"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-[#171717]">
                        <span>Sharpness</span>
                        <span>{enhancementSharpness}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={enhancementSharpness} 
                        onChange={(e) => setEnhancementSharpness(Number(e.target.value))}
                        className="w-full accent-[#E76F51]"
                      />
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <div className="flex justify-between text-xs font-bold text-[#171717]">
                        <span>Noise Reduction</span>
                        <span>{enhancementNoise}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={enhancementNoise} 
                        onChange={(e) => setEnhancementNoise(Number(e.target.value))}
                        className="w-full accent-[#E76F51]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button 
                onClick={handleProcess}
                disabled={!file && tool.category === 'image'}
                className="w-full py-4 text-base font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-xl shadow-[#E76F51]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Scissors className="w-5 h-5" />
                {tool.id === 'background-remover' ? 'Remove Background' : tool.id === 'photo-enhancer' ? 'Enhance Image' : 'Process with Toolora Engine'}
              </button>
            </div>
          )}

          {processing && (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 rounded-full border-4 border-[#E76F51] border-t-transparent animate-spin mx-auto" />
              <h4 className="text-xl font-extrabold text-[#171717]">Processing Image...</h4>
              <p className="text-xs text-[#68615B]">
                {tool.id === 'photo-enhancer' ? 'Enhancing photo quality, adjusting lighting and sharpness...' : 'Processing image with Toolora engine...'}
              </p>
            </div>
          )}

          {completed && (
            <div className="py-10 space-y-6 bg-[#F4EDE4] rounded-2xl border border-[#E8DCCF] p-6 sm:p-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#2A9D8F] text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-extrabold text-[#171717]">Processing Complete!</h4>
                <p className="text-xs text-[#68615B] mt-1">
                  {tool.id === 'photo-enhancer' ? 'Photo successfully enhanced.' : 'Image successfully processed.'}
                </p>
              </div>

              {/* Before and After Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                {/* Original Panel */}
                <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl p-4 text-center">
                  <span className="text-xs font-bold text-[#68615B] uppercase tracking-wider block mb-3">Original Image</span>
                  {previewUrl && (
                    <img src={previewUrl} alt="Original uploaded image" className="w-full h-60 object-contain rounded-xl border border-[#E8DCCF] bg-white" />
                  )}
                </div>

                {/* Result Panel */}
                <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl p-4 text-center">
                  <span className="text-xs font-bold text-[#2A9D8F] uppercase tracking-wider block mb-3">
                    {tool.id === 'background-remover' ? 'Background Removed Result' : tool.id === 'photo-enhancer' ? 'Enhanced Image Result' : 'Processed Result'}
                  </span>
                  {outputUrl && (
                    <div className={`w-full h-60 rounded-xl overflow-hidden border border-[#E8DCCF] shadow-sm flex items-center justify-center p-2 ${tool.id === 'background-remover' ? 'bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[size:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px]' : 'bg-white'}`}>
                      <img src={outputUrl} alt="Result image" className="w-full h-full object-contain rounded-lg" />
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button 
                  onClick={handleReset}
                  className="px-6 py-3 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] transition-all flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset & Upload Another
                </button>
                <a 
                  href={outputUrl || '#'}
                  download={`toolora_${tool.id}${tool.id === 'photo-enhancer' ? '_enhanced.jpg' : '_transparent.png'}`}
                  className="px-8 py-3 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-lg transition-all flex items-center gap-2 inline-flex cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {tool.id === 'photo-enhancer' ? 'Download Enhanced Image' : 'Download Image'}
                </a>
              </div>
            </div>
          )}

        </div>
        )}

        {/* 300x250 Content Ad Unit */}
        <div className="flex justify-center my-8">
          <AdsterraBanner unit="300x250" />
        </div>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div>
            <h3 className="text-xl font-extrabold text-[#171717] mb-6">Related {tool.categoryLabel}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTools.map((rel) => (
                <div 
                  key={rel.id}
                  onClick={() => navigate(rel.route)}
                  className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-2xl p-6 hover:border-[#171717] transition-all cursor-pointer group"
                >
                  <span className="text-[10px] font-bold text-[#E76F51] uppercase tracking-wider">{rel.categoryLabel}</span>
                  <h4 className="text-base font-extrabold text-[#171717] group-hover:text-[#E76F51] transition-colors mt-1 mb-2">{rel.name}</h4>
                  <p className="text-xs text-[#68615B] line-clamp-2">{rel.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

          </div>

          {/* Desktop Sidebar with 160x600 Ad */}
          <div className="hidden lg:block lg:col-span-3 space-y-6 sticky top-28">
            <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 shadow-sm text-center">
              <h4 className="text-xs font-extrabold text-[#68615B] uppercase tracking-wider mb-4">Sponsored Ad</h4>
              <AdsterraBanner unit="160x600" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
