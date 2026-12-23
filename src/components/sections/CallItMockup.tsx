import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import egpTails from '@/assets/egp-tails.webp';

interface CallItMockupProps {
  isRtl: boolean;
}

export const CallItMockup: React.FC<CallItMockupProps> = ({ isRtl }) => {
  const [side, setSide] = useState<'heads' | 'tails'>('heads');
  const [flips, setFlips] = useState(1);

  const handleFlip = () => {
    setSide(Math.random() < 0.5 ? 'heads' : 'tails');
    setFlips((prev) => prev + 1);
  };

  return (
    <div className="shrink-0 w-[210px] sm:w-[235px] rounded-[26px] sm:rounded-[30px] overflow-hidden bg-surface border border-border-strong shadow-card">
      <div className="aspect-[525/1136] p-5 flex flex-col items-center justify-between text-center bg-canvas">
        <div className="w-16 h-1.5 rounded-full bg-border-strong mt-1" aria-hidden="true" />

        <div className="space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-muted">
            Call It · 1 EGP
          </div>

          <button
            type="button"
            onClick={handleFlip}
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto hover:scale-[1.03] active:scale-95 transition-transform focus:outline-none"
            aria-label={isRtl ? 'اقلب العملة' : 'Flip coin preview'}
          >
            <img
              src={side === 'heads' ? egpHeads : egpTails}
              alt={side === 'heads' ? '1 EGP Heads' : '1 EGP Tails'}
              width={112}
              height={112}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </button>

          <div className="font-display font-semibold text-sm text-ink">
            {side === 'heads'
              ? isRtl ? 'ملك (Heads)' : 'Heads'
              : isRtl ? 'كتابة (Tails)' : 'Tails'}
          </div>

          <p className="text-[11px] font-mono text-ink-muted">
            {isRtl ? `عدد الرميات: ${flips}` : `Session flips: ${flips}`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleFlip}
          className="w-full py-2.5 px-4 rounded-full bg-accent text-accent-fg hover:bg-accent-hover text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors mb-2"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isRtl ? 'ارمِ العملة' : 'Toss coin'}</span>
        </button>
      </div>
    </div>
  );
};
