import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, Settings } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import egpTails from '@/assets/egp-tails.webp';
import { incrementGlobalStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface CallItDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const STORE_URL = 'https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640';

export const CallItDemo: React.FC<CallItDemoProps> = ({ isRtl, onBack }) => {
  const [side, setSide] = useState<'heads' | 'tails'>('tails');
  const [rotation, setRotation] = useState(180);
  const [flips, setFlips] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [showCoinHint, setShowCoinHint] = useState(false);

  const flipCoin = () => {
    if (isFlipping) return;
    setShowCoinHint(false);
    const nextSide: 'heads' | 'tails' = Math.random() < 0.5 ? 'heads' : 'tails';
    const nextRotation =
      nextSide === 'heads'
        ? Math.ceil((rotation + 720) / 360) * 360
        : Math.ceil((rotation + 540) / 360) * 360 + 180;

    setIsFlipping(true);
    setRotation(nextRotation);

    setTimeout(() => {
      setSide(nextSide);
      setFlips((c) => c + 1);
      setIsFlipping(false);
      void incrementGlobalStat(nextSide === 'heads' ? 'coin_heads' : 'coin_tails');
    }, 520);
  };

  const resultLabel = isFlipping
    ? isRtl ? 'جاري الرمي...' : 'Flipping...'
    : flips === 0
      ? isRtl ? 'اضغط على العملة للرمي' : 'Tap coin to flip'
      : side === 'heads'
        ? isRtl ? 'ملك' : 'Heads'
        : isRtl ? 'كتابة' : 'Tails';

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3.5 pt-2 pb-6 bg-[#09090B] text-white text-center">
      {/* Top Bar mirroring the live Call It header */}
      <div className="space-y-2 shrink-0">
        <div dir="ltr" className="flex items-center justify-between gap-2">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />

          <button
            type="button"
            onClick={() => setShowCoinHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161619] hover:bg-[#1E1E22] border border-white/12 text-[11px] font-medium text-white/90 transition-colors truncate max-w-[195px]"
          >
            <span className="truncate">
              {isRtl ? 'الجنيه المصري (1 EGP)' : 'Egyptian Pound (1 EGP)'}
            </span>
            <ChevronDown className="w-3 h-3 text-white/55 shrink-0" />
          </button>

          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isRtl ? 'الإعدادات والتطبيق الكامل' : 'Settings & full app'}
            className="w-8 h-8 rounded-full bg-[#161619] hover:bg-[#1E1E22] border border-white/12 flex items-center justify-center text-white/80 transition-colors shrink-0"
          >
            <Settings className="w-3.5 h-3.5" />
          </a>
        </div>

        {showCoinHint && (
          <div className="mx-auto max-w-[260px] rounded-xl bg-[#161619] border border-white/12 px-3 py-2 text-[10.5px] text-white/75 leading-snug">
            {isRtl
              ? 'العملات العالمية والمخصصة متاحة في التطبيق الكامل.'
              : 'Global, sports & custom coins are available in the full iOS app.'}
          </div>
        )}
      </div>

      {/* Centered 3D 1 EGP Coin + Direct Result Label */}
      <div className="flex flex-col items-center justify-center my-auto py-2" style={{ perspective: '760px' }}>
        <button
          type="button"
          onClick={flipCoin}
          disabled={isFlipping}
          aria-label={isRtl ? 'رمي عملة ١ جنيه مصري' : 'Flip 1 EGP coin'}
          className="relative w-44 h-44 rounded-full focus:outline-none cursor-pointer drop-shadow-[0_14px_26px_rgba(0,0,0,0.8)]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
            transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Front: Heads (Tutankhamun) */}
          <div className="absolute inset-0 rounded-full overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
            <img
              src={egpHeads}
              alt={isRtl ? 'وجه ١ جنيه مصري' : '1 EGP Coin Heads'}
              width={176}
              height={176}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>

          {/* Back: Tails (One Pound) */}
          <div
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <img
              src={egpTails}
              alt={isRtl ? 'ظهر ١ جنيه مصري' : '1 EGP Coin Tails'}
              width={176}
              height={176}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>
        </button>

        <div className="mt-5 text-xl font-display font-bold tracking-tight text-white">
          {resultLabel}
        </div>
        <div className="mt-1 text-[10.5px] font-mono text-white/45 tabular-nums h-4">
          {flips > 0 ? (isRtl ? `الرميات: ${flips}` : `Flips: ${flips}`) : ''}
        </div>
      </div>

      {/* Unobtrusive Store CTA Pill above Home Indicator */}
      <a
        href={STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto w-full rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] font-medium text-white/85 transition-colors shrink-0"
      >
        <span className="truncate">
          {isRtl ? 'حمّل Call It من App Store' : 'Download Call It on App Store'}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-white/70 shrink-0" />
      </a>
    </div>
  );
};

export default CallItDemo;
