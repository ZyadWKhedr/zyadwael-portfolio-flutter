import React from 'react';
import { Maximize2 } from 'lucide-react';

interface CaseStudyDeviceFrameProps {
  src: string;
  alt: string;
  caption?: string;
  onZoom?: () => void;
  className?: string;
  priority?: boolean;
}

/**
 * Minimal restrained iPhone frame for raw borderless app screenshots (e.g. Ufuq).
 * Preserves authentic 9:19.5 mobile aspect ratio without stretching or clipping.
 */
export const CaseStudyDeviceFrame: React.FC<CaseStudyDeviceFrameProps> = ({
  src,
  alt,
  caption,
  onZoom,
  className = '',
  priority = false,
}) => {
  return (
    <div className={`group relative rounded-[34px] bg-[#181A18] p-[7px] shadow-[0_22px_50px_-14px_rgba(16,24,20,0.28)] border border-black/15 ${className}`}>
      <div className="relative rounded-[27px] overflow-hidden bg-[#0E1110]">
        <img
          src={src}
          alt={alt}
          width={320}
          height={693}
          loading={priority ? 'eager' : 'lazy'}
          onClick={onZoom}
          className={`w-full h-auto block transition-transform duration-300 ${
            onZoom ? 'cursor-pointer group-hover:scale-[1.015]' : ''
          }`}
        />

        {onZoom && (
          <button
            type="button"
            onClick={onZoom}
            aria-label={caption ? `Enlarge ${caption}` : 'Enlarge screenshot'}
            className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 text-white opacity-85 hover:opacity-100 transition-opacity"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
