import React, { useEffect, useRef, useState } from 'react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;

    const handleScroll = () => {
      if (!containerRef.current || !video || isNaN(video.duration)) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height - window.innerHeight;
      if (containerHeight <= 0) return;

      const scrollScrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrollScrolled / containerHeight));
      video.currentTime = progress * video.duration;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVideoLoaded]);

  const fallbackImageUrl = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_005547_8a9e6889-76aa-4688-81b5-4452d9afa4ad.png&w=2048&q=85";
  const videoUrl = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261107_145142_a39216fc-13cf-4ce3-baf8-d9bdbfd5f955.mp4";

  return (
    <div ref={containerRef} className="relative h-[160vh] sm:h-[180vh] bg-[#F4EDE4]">
      <section className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#F4EDE4] px-4 sm:px-6 lg:px-8">
        {/* Subtle Studio Floor Shadow / Lighting Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/60 via-[#F4EDE4]/90 to-[#E8DCCF]/60 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          
          {/* Left Column: Exact Headline "Create Something Beautiful" */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col justify-center">
            <h1 
              className={`text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#E76F51] leading-[1.1] transition-all duration-1000 transform ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                fontFamily: 'var(--font-sans)',
              }}
            >
              Create Something <br className="hidden sm:inline" />
              <span className="text-[#264653]">Beautiful</span>
            </h1>
          </div>

          {/* Right Column: 3D Fennec Fox Cinematic Video / Image */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-square flex items-center justify-center">
              
              {/* Natural Floor Shadow */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-[#264653]/15 rounded-full blur-xl pointer-events-none" />

              {/* Mobile / Fallback Still Image */}
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${(!isVideoLoaded || videoError || window.innerWidth < 768) ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                <img 
                  src={fallbackImageUrl}
                  alt="3D Photorealistic Fennec Fox in white varsity jacket"
                  className="w-full h-full object-contain drop-shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Desktop Scroll-Scrubbed MP4 Video */}
              <div className="absolute inset-0 hidden md:flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={videoUrl}
                  muted
                  playsInline
                  preload="auto"
                  onLoadedData={() => setIsVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
