import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';

interface ScreenshotCarouselProps {
  screenshots: string[];
  title: string;
  variant?: 'featured' | 'compact';
}

export const ScreenshotCarousel: React.FC<ScreenshotCarouselProps> = ({
  screenshots,
  title,
  variant = 'featured',
}) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(screenshots.length > 1);
  const [isDragging, setIsDragging] = useState(false);

  const isFeatured = variant === 'featured';

  const updateScrollState = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, [screenshots.length, updateScrollState]);

  const scrollStrip = (dir: -1 | 1) => {
    const step = isFeatured ? 250 : 180;
    stripRef.current?.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stripRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stripRef.current;
    if (!dragState.current.active || !el) return;
    const deltaX = e.clientX - dragState.current.startX;
    if (Math.abs(deltaX) > 4) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.startScrollLeft - deltaX;
  };

  const stopDragging = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
  };

  const cardWidth = isFeatured
    ? 'w-[210px] sm:w-[235px] rounded-[26px] sm:rounded-[30px] shadow-card'
    : 'w-[124px] sm:w-[138px] rounded-[18px]';

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <div className={isFeatured ? 'space-y-2.5' : 'space-y-2'} dir="ltr">
      <div className="relative">
        <div
          ref={stripRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`flex ${isFeatured ? 'gap-4' : 'gap-3 pb-1'} overflow-x-auto no-scrollbar select-none ${
            isDragging ? 'cursor-grabbing' : 'snap-x snap-mandatory cursor-grab'
          }`}
        >
          {screenshots.map((shot, sIndex) => (
            <div
              key={`${shot}-${sIndex}`}
              className={`shrink-0 ${cardWidth} snap-start relative overflow-hidden bg-black/90 border border-border-strong group`}
            >
              <div className="relative aspect-[525/1136]">
                <img
                  src={getAssetUrl(shot)}
                  alt={`${title} screenshot ${sIndex + 1}`}
                  width={isFeatured ? 240 : 140}
                  height={isFeatured ? 520 : 300}
                  draggable={false}
                  className={`w-full h-full object-cover object-top ${
                    isFeatured ? 'group-hover:scale-103 transition-transform duration-500' : ''
                  }`}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {canScrollLeft && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-canvas/85 to-transparent"
          />
        )}
        {canScrollRight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-canvas/85 to-transparent"
          />
        )}
      </div>

      {hasOverflow && (
        <div className="flex items-center gap-1.5 justify-end">
          <button
            type="button"
            onClick={() => scrollStrip(-1)}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${title} screenshots left`}
            className="w-7 h-7 rounded-full border border-border-strong bg-surface hover:bg-elevated disabled:opacity-35 disabled:pointer-events-none text-ink-secondary hover:text-ink flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollStrip(1)}
            disabled={!canScrollRight}
            aria-label={`Scroll ${title} screenshots right`}
            className="w-7 h-7 rounded-full border border-border-strong bg-surface hover:bg-elevated disabled:opacity-35 disabled:pointer-events-none text-ink-secondary hover:text-ink flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
