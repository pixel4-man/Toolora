import React, { useEffect, useRef } from 'react';

export const AdsterraBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!containerRef.current) return;
    if (scriptLoadedRef.current) return;
    scriptLoadedRef.current = true;

    try {
      (window as any).atOptions = {
        'key': '7758dacd8f11454a5cc80a70e061124c',
        'format': 'iframe',
        'height': 50,
        'width': 320,
        'params': {}
      };

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://bicea.org/22/7758dacd8f11454a5cc80a70e061124c';
      script.setAttribute('data-cfasync', 'false');

      script.onerror = () => {
        console.warn('Adsterra banner ad script failed to load or was blocked.');
      };

      containerRef.current.appendChild(script);
    } catch (err) {
      console.error('Error loading Adsterra banner:', err);
    }
  }, []);

  return (
    <div className="w-full flex justify-center items-center my-6 py-2 overflow-hidden px-4">
      <div 
        ref={containerRef} 
        className="min-h-[50px] min-w-[320px] flex justify-center items-center rounded-xl bg-[#F4EDE4]/60 border border-[#E8DCCF]/40 overflow-hidden shadow-2xs"
        style={{ width: '320px', height: '50px' }}
      />
    </div>
  );
};
