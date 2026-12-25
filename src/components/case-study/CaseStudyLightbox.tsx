import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  caption: string;
}

interface CaseStudyLightboxProps {
  slides: LightboxSlide[];
  activeSlide: LightboxSlide | null;
  onClose: () => void;
  onSelect: (slide: LightboxSlide) => void;
  captionClassName?: string;
}

export const CaseStudyLightbox: React.FC<CaseStudyLightboxProps> = ({
  slides,
  activeSlide,
  onClose,
  onSelect,
  captionClassName = 'text-[#1C1D1B]',
}) => {
  useEffect(() => {
    if (!activeSlide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (slides.length <= 1) return;
      const idx = slides.findIndex((s) => s.src === activeSlide.src);
      const current = idx === -1 ? 0 : idx;
      if (e.key === 'ArrowLeft') {
        onSelect(slides[(current - 1 + slides.length) % slides.length]);
      } else if (e.key === 'ArrowRight') {
        onSelect(slides[(current + 1) % slides.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSlide, slides, onClose, onSelect]);

  if (!activeSlide) return null;

  const currentIdx = slides.findIndex((s) => s.src === activeSlide.src);
  const step = (dir: -1 | 1) => {
    const base = currentIdx === -1 ? 0 : currentIdx;
    onSelect(slides[(base + dir + slides.length) % slides.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeSlide.caption}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm sm:max-w-md max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl p-2 border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/75 text-white hover:bg-black transition-colors"
          aria-label="Close image preview"
        >
          <X className="w-5 h-5" />
        </button>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/65 text-white hover:bg-black transition-colors"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/65 text-white hover:bg-black transition-colors"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="rounded-2xl overflow-hidden bg-stone-950 max-h-[78vh]">
          <img
            src={activeSlide.src}
            alt={activeSlide.caption}
            className="w-full h-auto max-h-[78vh] object-contain mx-auto"
          />
        </div>

        <div className={`px-3 py-2.5 text-center text-xs font-semibold flex items-center justify-between gap-2 ${captionClassName}`}>
          <span className="truncate">{activeSlide.caption}</span>
          {slides.length > 1 && (
            <span className="font-mono text-[11px] opacity-65 shrink-0">
              {(currentIdx === -1 ? 0 : currentIdx) + 1} / {slides.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
