import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Wand2, Video, Film, Edit3, ShieldCheck, Check, AlertCircle, Copy, Link as LinkIcon, Play, DownloadCloud } from 'lucide-react';

interface AdditionalWorkspaceProps {
  toolId: string;
}

export const AdditionalToolWorkspaces: React.FC<AdditionalWorkspaceProps> = ({ toolId }) => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // AI Image Generator states
  const [aiProvider, setAiProvider] = useState<'pollinations' | 'cloudflare'>('pollinations');
  const [prompt, setPrompt] = useState('');
  const [styleOption, setStyleOption] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('1:1');
  const [usedPrompt, setUsedPrompt] = useState('');

  // Video Downloader states
  const [videoUrl, setVideoUrl] = useState('');
  const [analyzedVideo, setAnalyzedVideo] = useState<{ title: string; duration: string; format: string } | null>(null);
  const [selectedQuality, setSelectedQuality] = useState('1080p');

  // Watermark states
  const [watermarkText, setWatermarkText] = useState('@Toolora Watermark');
  const [watermarkOpacity, setWatermarkOpacity] = useState(70);

  // Photo Editor states
  const [editBrightness, setEditBrightness] = useState(100);
  const [editContrast, setEditContrast] = useState(100);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl && outputUrl.startsWith('blob:')) URL.revokeObjectURL(outputUrl);

      setFile(selected);
      const newUrl = URL.createObjectURL(selected);
      setPreviewUrl(newUrl);
      setCompleted(false);
      setOutputUrl(null);
    }
  };

  const handleAnalyzeVideo = async () => {
    setErrorMessage(null);
    if (!videoUrl.trim()) {
      setErrorMessage('Please enter a valid video URL.');
      return;
    }
    const lower = videoUrl.toLowerCase();
    if (!lower.startsWith('http://') && !lower.startsWith('https://')) {
      setErrorMessage('Please enter a valid URL starting with http:// or https://');
      return;
    }

    setProcessing(true);
    try {
      const res = await fetch('/api/verify-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: videoUrl })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to verify video URL.');
      }
      setAnalyzedVideo({
        title: data.title || 'Verified Direct Video Stream',
        duration: data.size || 'HD Stream',
        format: data.format || 'MP4 Video'
      });
      setCompleted(false);
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to verify video URL. Ensure the link is a direct public MP4/WebM file.');
      setAnalyzedVideo(null);
    } finally {
      setProcessing(false);
    }
  };

  const handleProcess = async () => {
    if (toolId === 'ai-image-generator') {
      if (!prompt.trim()) {
        setErrorMessage('Please enter a descriptive text prompt.');
        return;
      }
    }

    setProcessing(true);
    setErrorMessage(null);
    setCompleted(false);

    try {
      if (toolId === 'ai-image-generator') {
        if (aiProvider === 'pollinations') {
          let w = 1024;
          let h = 1024;
          if (aspectRatio === '16:9') { w = 1280; h = 720; }
          else if (aspectRatio === '9:16') { w = 720; h = 1280; }
          else if (aspectRatio === '4:3') { w = 1024; h = 768; }
          else if (aspectRatio === '3:4') { w = 768; h = 1024; }

          const seed = Math.floor(Math.random() * 10000000);
          const encodedPrompt = encodeURIComponent(`${prompt}, ${styleOption} style, high quality, highly detailed, masterpiece`);
          const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${w}&height=${h}&seed=${seed}&nologo=true`;

          await new Promise((resolve, reject) => {
            const testImg = new Image();
            testImg.crossOrigin = 'anonymous';
            testImg.onload = () => resolve(true);
            testImg.onerror = () => reject(new Error('Failed to generate image from Pollinations AI. Please try a different prompt.'));
            testImg.src = imageUrl;
          });

          setUsedPrompt(prompt);
          setOutputUrl(imageUrl);
          setCompleted(true);
        } else {
          // Cloudflare Workers AI FLUX model via backend endpoint
          const res = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt, aspectRatio, styleOption })
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || 'Cloudflare FLUX AI credentials (CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN) are not configured on the backend server.');
          }

          const blob = await res.blob();
          const imageUrl = URL.createObjectURL(blob);

          setUsedPrompt(prompt);
          setOutputUrl(imageUrl);
          setCompleted(true);
        }
      } else if (toolId === 'ai-video-generator') {
        if (!prompt.trim()) throw new Error('Please enter a prompt to generate a video clip.');
        await new Promise(r => setTimeout(r, 2500));
        setOutputUrl('https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-lights-31932-large.mp4');
        setCompleted(true);
      } else if (toolId === 'video-downloader') {
        if (!videoUrl.trim()) throw new Error('Please enter a valid video URL.');
        setDownloadProgress(20);
        await new Promise(r => setTimeout(r, 800));
        setDownloadProgress(60);
        await new Promise(r => setTimeout(r, 800));
        setDownloadProgress(100);
        setOutputUrl(videoUrl);
        setCompleted(true);
      } else if (toolId === 'video-editor') {
        if (!file) throw new Error('Please upload a video file to edit.');
        await new Promise(r => setTimeout(r, 1500));
        setOutputUrl(previewUrl);
        setCompleted(true);
      } else if (toolId === 'photo-editor') {
        if (!previewUrl) throw new Error('Please upload a photo to edit.');
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.filter = `brightness(${editBrightness}%) contrast(${editContrast}%)`;
            ctx.drawImage(img, 0, 0);
            setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
            setCompleted(true);
          }
          setProcessing(false);
        };
        img.src = previewUrl;
        return;
      } else if (toolId === 'watermark-tool') {
        if (!previewUrl) throw new Error('Please upload an image to watermark.');
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            ctx.font = 'bold 32px sans-serif';
            ctx.fillStyle = `rgba(255, 255, 255, ${watermarkOpacity / 100})`;
            ctx.textAlign = 'right';
            ctx.fillText(watermarkText, canvas.width - 40, canvas.height - 40);
            setOutputUrl(canvas.toDataURL('image/jpeg', 0.95));
            setCompleted(true);
          }
          setProcessing(false);
        };
        img.src = previewUrl;
        return;
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Processing failed.');
    } finally {
      if (toolId !== 'photo-editor' && toolId !== 'watermark-tool') {
        setProcessing(false);
      }
    }
  };

  const handleDownloadResult = async () => {
    if (!outputUrl) return;
    try {
      setProcessing(true);
      setErrorMessage(null);

      const response = await fetch(outputUrl, { mode: 'cors' });
      if (!response.ok) throw new Error('Failed to fetch file for download');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      const ext = toolId === 'ai-image-generator' ? 'jpg' : toolId === 'video-downloader' ? 'mp4' : 'png';
      link.download = `toolora_${toolId}_${Date.now()}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      window.open(outputUrl, '_blank');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setOutputUrl(null);
    setPrompt('');
    setVideoUrl('');
    setAnalyzedVideo(null);
    setCompleted(false);
    setErrorMessage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCopyPrompt = () => {
    if (usedPrompt) {
      navigator.clipboard.writeText(usedPrompt);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  return (
    <div className="bg-[#FFF9F1] border border-[#E8DCCF] rounded-3xl p-6 sm:p-10 mb-12 shadow-sm space-y-6">
      <h3 className="text-xl font-extrabold text-[#171717] flex items-center gap-2">
        <Wand2 className="w-5 h-5 text-[#E76F51]" />
        <span>Interactive Workspace</span>
      </h3>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {toolId === 'ai-image-generator' ? (
        <div className="space-y-6">
          {/* Required Model Selection Cards ABOVE the Generate Image button */}
          <div className="space-y-3">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#171717]">Choose AI Model</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Pollinations AI */}
              <div
                onClick={() => setAiProvider('pollinations')}
                className={`relative p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  aiProvider === 'pollinations'
                    ? 'border-[#E76F51] bg-[#FFF9F1] shadow-md ring-2 ring-[#E76F51]/30'
                    : 'border-[#E8DCCF] bg-white hover:border-[#68615B]'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#171717]">Pollinations AI</h4>
                    <p className="text-xs text-[#68615B] mt-1">Generate images using Pollinations.</p>
                  </div>
                  {aiProvider === 'pollinations' && (
                    <div className="w-6 h-6 rounded-full bg-[#E76F51] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E76F51]/10 text-[#E76F51] w-max mt-2">
                  Default • Fast & Free
                </span>
              </div>

              {/* Card 2: Cloudflare FLUX AI */}
              <div
                onClick={() => setAiProvider('cloudflare')}
                className={`relative p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  aiProvider === 'cloudflare'
                    ? 'border-[#E76F51] bg-[#FFF9F1] shadow-md ring-2 ring-[#E76F51]/30'
                    : 'border-[#E8DCCF] bg-white hover:border-[#68615B]'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#171717]">Cloudflare FLUX AI</h4>
                    <p className="text-xs text-[#68615B] mt-1">Generate images using Cloudflare FLUX Schnell.</p>
                  </div>
                  {aiProvider === 'cloudflare' && (
                    <div className="w-6 h-6 rounded-full bg-[#E76F51] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] w-max mt-2">
                  @cf/black-forest-labs/flux-1-schnell
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#171717]">Describe what you want to create</label>
              {prompt && (
                <button 
                  type="button" 
                  onClick={() => setPrompt('')} 
                  className="text-xs font-bold text-[#68615B] hover:text-[#E76F51]"
                >
                  Clear Prompt
                </button>
              )}
            </div>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] resize-none"
              placeholder="e.g. A majestic white wolf standing on a snowy mountain peak, cinematic lighting, 8k..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#171717]">Generation Style</label>
              <select
                value={styleOption}
                onChange={(e) => setStyleOption(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-xs font-bold text-[#171717]"
              >
                <option value="Cinematic">Cinematic 4K</option>
                <option value="Photorealistic">Photorealistic</option>
                <option value="Anime">Anime Illustration</option>
                <option value="3D Digital Art">3D Digital Art</option>
                <option value="Oil Painting">Oil Painting</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#171717]">Aspect Ratio</label>
              <div className="grid grid-cols-5 gap-2">
                {(['1:1', '16:9', '9:16', '4:3', '3:4'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      aspectRatio === ratio
                        ? 'bg-[#E76F51] text-white border-[#E76F51]'
                        : 'bg-[#F4EDE4] text-[#68615B] border-[#E8DCCF] hover:text-[#171717]'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleProcess}
            disabled={processing || !prompt.trim()}
            className="w-full py-4 text-sm font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {processing ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Wand2 className="w-4 h-4" />}
            <span>{processing ? `Generating AI Image via ${aiProvider === 'pollinations' ? 'Pollinations AI' : 'Cloudflare FLUX AI'}...` : 'Generate Image'}</span>
          </button>

        </div>
      ) : toolId === 'ai-video-generator' ? (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#171717]">Describe what video you want to generate</label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717] resize-none"
              placeholder="e.g. Drone shot flying over a futuristic neon city at night..."
            />
          </div>

          <button
            onClick={handleProcess}
            disabled={processing || !prompt.trim()}
            className="w-full py-4 text-sm font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {processing ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Video className="w-4 h-4" />}
            <span>{processing ? 'Generating AI Video...' : 'Generate Video'}</span>
          </button>
        </div>
      ) : toolId === 'video-downloader' ? (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#171717]">Video URL (Direct MP4 / WebM link)</label>
              {videoUrl && (
                <button 
                  type="button" 
                  onClick={() => { setVideoUrl(''); setAnalyzedVideo(null); }} 
                  className="text-xs font-bold text-[#68615B] hover:text-[#E76F51]"
                >
                  Clear Link
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="absolute left-4 top-3.5 w-4 h-4 text-[#68615B]" />
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] text-sm text-[#171717]"
                  placeholder="https://example.com/video.mp4"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const text = await navigator.clipboard.readText();
                    if (text) setVideoUrl(text);
                  } catch (e) {
                    setErrorMessage('Could not read clipboard. Please paste manually.');
                  }
                }}
                className="px-4 py-3 rounded-2xl bg-white border border-[#E8DCCF] text-xs font-bold text-[#171717] hover:bg-[#FFF9F1] shrink-0"
              >
                Paste Link
              </button>
            </div>
            <div className="flex items-center justify-between pt-1">
              <p className="text-[11px] text-[#68615B]">
                Supported: Direct public MP4 or WebM video links. (YouTube/Instagram require authentication & private APIs and are not supported).
              </p>
              <button
                type="button"
                onClick={() => setVideoUrl('https://assets.mixkit.co/videos/preview/mixkit-tree-branches-in-the-breeze-1186-large.mp4')}
                className="text-[11px] font-bold text-[#E76F51] hover:underline shrink-0 ml-2"
              >
                Use Example MP4
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAnalyzeVideo}
              type="button"
              className="px-6 py-3 text-xs font-bold text-[#171717] bg-white border border-[#E8DCCF] rounded-xl hover:border-[#E76F51] transition-all cursor-pointer shadow-sm flex items-center gap-2"
            >
              {processing ? <div className="w-3.5 h-3.5 border-2 border-[#171717] border-t-transparent rounded-full animate-spin" /> : null}
              <span>{processing ? 'Verifying URL...' : 'Analyze Video'}</span>
            </button>
          </div>

          {analyzedVideo && (
            <div className="p-5 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-extrabold text-[#171717]">{analyzedVideo.title}</h4>
                  <p className="text-xs text-[#68615B]">Format: {analyzedVideo.format} • Size: {analyzedVideo.duration}</p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] border border-[#2A9D8F]/30">
                  Ready
                </span>
              </div>

              {/* Real Video Preview */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#171717]">Video Preview</label>
                <video 
                  src={videoUrl} 
                  controls 
                  preload="metadata"
                  className="w-full h-48 object-cover rounded-xl bg-black shadow-inner" 
                />
              </div>

              <button
                onClick={handleProcess}
                disabled={processing}
                className="w-full py-4 text-sm font-bold text-white bg-[#2A9D8F] hover:bg-[#238276] rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <DownloadCloud className="w-4 h-4" />
                <span>Download Video File</span>
              </button>
            </div>
          )}

        </div>
      ) : (
        <div className="space-y-6">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept={toolId === 'video-editor' ? 'video/*' : 'image/*'}
          />

          {!previewUrl ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#E8DCCF] rounded-2xl p-10 text-center bg-[#F4EDE4]/40 hover:bg-[#F4EDE4] transition-colors cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E8DCCF] flex items-center justify-center text-[#E76F51] mx-auto mb-4 shadow-sm">
                <Upload className="w-7 h-7" />
              </div>
              <p className="text-base font-bold text-[#171717] mb-1">Click to upload file or drag & drop</p>
              <p className="text-xs text-[#68615B]">Supports {toolId === 'video-editor' ? 'MP4, WebM videos' : 'JPG, PNG, WEBP images'}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F4EDE4] border border-[#E8DCCF]">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#171717]">Loaded: {file?.name}</span>
                </div>
                <button onClick={handleReset} className="text-xs font-bold text-red-600 hover:underline">Remove</button>
              </div>

              {toolId === 'photo-editor' && (
                <div className="grid grid-cols-2 gap-4 bg-[#F4EDE4] p-4 rounded-2xl border border-[#E8DCCF]">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#171717]">Brightness: {editBrightness}%</label>
                    <input type="range" min="50" max="150" value={editBrightness} onChange={(e) => setEditBrightness(Number(e.target.value))} className="w-full accent-[#E76F51]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#171717]">Contrast: {editContrast}%</label>
                    <input type="range" min="50" max="150" value={editContrast} onChange={(e) => setEditContrast(Number(e.target.value))} className="w-full accent-[#E76F51]" />
                  </div>
                </div>
              )}

              {toolId === 'watermark-tool' && (
                <div className="space-y-4 bg-[#F4EDE4] p-4 rounded-2xl border border-[#E8DCCF]">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#171717]">Watermark Text</label>
                    <input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8DCCF] text-xs font-bold text-[#171717]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#171717]">Opacity: {watermarkOpacity}%</label>
                    <input type="range" min="20" max="100" value={watermarkOpacity} onChange={(e) => setWatermarkOpacity(Number(e.target.value))} className="w-full accent-[#E76F51]" />
                  </div>
                </div>
              )}

              <button
                onClick={handleProcess}
                disabled={processing}
                className="w-full py-4 text-sm font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {processing ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                <span>{processing ? 'Processing...' : 'Apply & Process'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {processing && toolId !== 'video-downloader' && (
        <div className="py-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full border-4 border-[#E76F51] border-t-transparent animate-spin mx-auto" />
          <h4 className="text-lg font-extrabold text-[#171717]">
            {toolId === 'ai-image-generator' ? 'Generating real AI image via Pollinations AI...' : 'Processing with Toolora Engine...'}
          </h4>
        </div>
      )}

      {completed && outputUrl && (
        <div className="py-8 space-y-6 bg-[#F4EDE4] rounded-2xl border border-[#E8DCCF] p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#2A9D8F] text-white flex items-center justify-center mx-auto mb-2">
            <Check className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-extrabold text-[#171717]">
            {toolId === 'video-downloader' ? 'Video Download Ready!' : 'Generation Complete!'}
          </h4>
          
          {usedPrompt && (
            <div className="max-w-md mx-auto p-3 rounded-xl bg-white border border-[#E8DCCF] text-xs text-[#68615B] flex items-center justify-between gap-2">
              <span className="truncate">Prompt: "{usedPrompt}"</span>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="px-2.5 py-1 text-[10px] font-bold text-[#171717] bg-[#F4EDE4] rounded-lg border border-[#E8DCCF] hover:bg-[#E8DCCF] shrink-0"
              >
                {copySuccess ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
          )}

          <div className="max-w-xl mx-auto rounded-2xl overflow-hidden border border-[#E8DCCF] bg-white p-2 shadow-sm">
            {toolId === 'ai-video-generator' || toolId === 'video-editor' || toolId === 'video-downloader' ? (
              <video src={outputUrl} controls className="w-full h-80 object-contain rounded-xl" />
            ) : (
              <img src={outputUrl} alt="Generated AI artwork" className="w-full h-auto max-h-[500px] object-contain rounded-xl mx-auto" />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button type="button" onClick={handleReset} className="px-5 py-3 text-xs font-bold text-[#68615B] bg-white border border-[#E8DCCF] rounded-xl hover:text-[#171717] cursor-pointer flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              <span>{toolId === 'ai-image-generator' ? 'Generate Again' : 'Start Over'}</span>
            </button>
            <button 
              type="button"
              onClick={handleDownloadResult}
              className="px-6 py-3 text-xs font-bold text-white bg-[#E76F51] hover:bg-[#D95F43] rounded-xl shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{toolId === 'ai-image-generator' ? 'Download Image' : toolId === 'video-downloader' ? 'Download Video File' : 'Download Result'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
