import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, Maximize2, X } from 'lucide-react';

interface ProductImageZoomProps {
  src: string;
  alt: string;
  category: string;
  isFreeProduct?: boolean;
}

export const ProductImageZoom: React.FC<ProductImageZoomProps> = ({
  src,
  alt,
  category,
  isFreeProduct = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setZoomPos({ x: 50, y: 50 });
  };

  return (
    <>
      <div className="space-y-2">
        {/* Main Image Box with Hover-Zoom */}
        <div
          ref={imageContainerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onClick={() => setIsLightboxOpen(true)}
          className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90 shadow-inner group cursor-zoom-in select-none"
        >
          {/* Zoomed Image */}
          <img
            src={src}
            alt={alt}
            style={{
              transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              transform: isHovered ? 'scale(2.4)' : 'scale(1)',
              transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.3s ease-in-out, transform-origin 0.3s ease-in-out'
            }}
            className="w-full h-full object-cover pointer-events-none"
          />

          {/* Badges on top left */}
          <div className="absolute top-3 left-3 flex items-center space-x-1.5 z-10 pointer-events-none">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-600/90 backdrop-blur-md text-white font-bold text-xs shadow-md">
              {category}
            </span>
            {isFreeProduct && (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-600/90 backdrop-blur-md text-white font-black text-xs shadow-md uppercase">
                100% GRATUIT
              </span>
            )}
          </div>

          {/* Floating Zoom Indicator Badge */}
          <div className="absolute bottom-3 right-3 z-10 pointer-events-none transition duration-200">
            <div className={`px-2.5 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow-lg backdrop-blur-md transition-all duration-200 ${
              isHovered
                ? 'bg-indigo-600 text-white scale-105'
                : 'bg-slate-900/80 text-slate-200 group-hover:bg-indigo-600 group-hover:text-white'
            }`}>
              <ZoomIn className="w-3.5 h-3.5" />
              <span>{isHovered ? `Zoom 2.4x (${Math.round(zoomPos.x)}%, ${Math.round(zoomPos.y)}%)` : 'Survolez pour zoomer'}</span>
            </div>
          </div>

          {/* Lightbox / Expand icon button overlay */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(true);
            }}
            className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md transition opacity-0 group-hover:opacity-100 z-10 cursor-pointer shadow-md"
            title="Agrandir en plein écran"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] text-center text-slate-500 font-medium flex items-center justify-center space-x-1">
          <ZoomIn className="w-3 h-3 text-indigo-500" />
          <span>Déplacez la souris sur l'image pour explorer les détails en haute définition.</span>
        </p>
      </div>

      {/* Lightbox Modal for Fullscreen View */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[90vh] w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute top-2 right-2 sm:-top-10 sm:right-0 p-2.5 rounded-full bg-slate-800/90 hover:bg-rose-600 text-white font-bold transition shadow-xl z-10 cursor-pointer flex items-center space-x-1.5 border border-slate-700"
              >
                <X className="w-5 h-5" />
                <span className="text-xs font-bold hidden sm:inline">Fermer</span>
              </button>
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-slate-700 shadow-2xl"
              />
              <p className="mt-3 text-slate-300 font-bold text-xs text-center bg-slate-900/80 px-4 py-1.5 rounded-full border border-slate-800">
                {alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
