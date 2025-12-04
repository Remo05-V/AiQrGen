import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { QRConfig } from '../types';

interface QRCanvasProps {
  config: QRConfig;
}

const QRCanvas: React.FC<QRCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  // Render whenever config changes
  useEffect(() => {
    renderQR();
  }, [config]);

  const renderQR = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !config.value) return;

    try {
      setError(null);
      
      // Clear previous draw
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0,0, canvas.width, canvas.height);

      // Render to canvas
      await QRCode.toCanvas(canvas, config.value, {
        width: config.size,
        margin: 2,
        color: {
          dark: config.fgColor,
          light: config.bgColor
        },
        errorCorrectionLevel: config.level
      });

      // Embed Logo if present
      if (config.logoUrl) {
        embedLogo(canvas, config.logoUrl);
      }
    } catch (err) {
      console.error(err);
      setError("Error rendering QR. Text may be too long for this size/level.");
    }
  };

  const embedLogo = (canvas: HTMLCanvasElement, logoSrc: string) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = logoSrc;
    img.crossOrigin = "anonymous";
    
    img.onload = () => {
      const qrSize = config.size;
      const logoSize = qrSize * config.logoSize; 
      const x = (qrSize - logoSize) / 2;
      const y = (qrSize - logoSize) / 2;

      // Draw background rect for logo clarity
      ctx.fillStyle = config.bgColor;
      const bgSize = logoSize + 4;
      const bgX = (qrSize - bgSize) / 2;
      const bgY = (qrSize - bgSize) / 2;
      
      ctx.fillRect(bgX, bgY, bgSize, bgSize);
      ctx.drawImage(img, x, y, logoSize, logoSize);
    };
    
    img.onerror = () => {
      console.warn("Could not load logo image");
    };
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    try {
        const link = document.createElement('a');
        link.download = `qrcode-${Date.now()}.png`;
        link.href = canvasRef.current.toDataURL('image/png');
        link.click();
    } catch(e) {
        console.error("Download failed", e);
        alert("Could not download image.");
    }
  };

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-6 w-full">
      <div className={`
        relative p-6 rounded-3xl transition-all duration-300 group
        bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
        hover:shadow-2xl hover:shadow-indigo-500/20 dark:hover:shadow-indigo-900/30
      `}>
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-3xl bg-indigo-500/5 blur-xl group-hover:bg-indigo-500/10 transition-colors duration-500 -z-10" />

        <div className="relative overflow-hidden rounded-lg">
           {/* Canvas Element */}
           <canvas ref={canvasRef} className="max-w-full h-auto rounded-lg relative z-10" />
           
           {/* Holographic Overlay */}
           <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden mix-blend-overlay opacity-50">
             <div className="absolute w-full h-24 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-scan"></div>
             <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
           </div>
        </div>

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/95 dark:bg-slate-900/95 text-red-600 text-center p-6 rounded-3xl text-sm font-semibold z-30">
            {error}
          </div>
        )}
      </div>

      <button
        onClick={handleDownload}
        disabled={!!error}
        className="w-full py-3 px-6 rounded-xl font-semibold text-white shadow-lg shadow-indigo-500/20
        bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 
        active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download PNG
      </button>
    </div>
  );
};

export default QRCanvas;