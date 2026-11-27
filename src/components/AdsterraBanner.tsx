import React, { useEffect, useRef } from 'react';

interface AdsterraBannerProps {
  unit: '320x50' | '300x250' | '160x600' | 'container';
  className?: string;
}

export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({ unit, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (unit === 'container' && containerRef.current) {
      containerRef.current.innerHTML = '';
      
      const div = document.createElement('div');
      div.id = 'container-ca2b2d58f09ceacc848a0ac1b29616eb';
      containerRef.current.appendChild(div);

      const script = document.createElement('script');
      script.async = true;
      script.dataset.cfasync = 'false';
      script.src = 'https://bicea.org/21/ca2b2d58f09ceacc848a0ac1b29616eb';
      script.setAttribute('fetchpriority', 'high');
      containerRef.current.appendChild(script);
    }
  }, [unit]);

  if (unit === 'container') {
    return <div ref={containerRef} className={`flex justify-center items-center my-4 overflow-hidden ${className}`} />;
  }

  let width = 320;
  let height = 50;
  let key = '236276e28a31e973092482631dd9e1c0';
  let scriptUrl = 'https://bicea.org/22/236276e28a31e973092482631dd9e1c0';

  if (unit === '300x250') {
    width = 300;
    height = 250;
    key = '5b81cd414ed083229fac90b085ed4fed';
    scriptUrl = 'https://bicea.org/22/5b81cd414ed083229fac90b085ed4fed';
  } else if (unit === '160x600') {
    width = 160;
    height = 600;
    key = '0c0c5973319293da72d298a1f52b6955';
    scriptUrl = 'https://bicea.org/22/0c0c5973319293da72d298a1f52b6955';
  }

  const srcDoc = `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: transparent;
    overflow: hidden;
  }
</style>
</head>
<body>
<script type="text/javascript">
  atOptions = {
    'key' : '${key}',
    'format' : 'iframe',
    'height' : ${height},
    'width' : ${width},
    'params' : {}
  };
</script>
<script type="text/javascript" src="${scriptUrl}"></script>
</body>
</html>`;

  return (
    <div className={`flex justify-center items-center my-4 overflow-hidden ${className}`}>
      <iframe
        srcDoc={srcDoc}
        width={width}
        height={height}
        style={{ border: 'none', overflow: 'hidden', width: `${width}px`, height: `${height}px` }}
        scrolling="no"
        frameBorder="0"
        title={`Adsterra Ad ${unit}`}
      />
    </div>
  );
};
