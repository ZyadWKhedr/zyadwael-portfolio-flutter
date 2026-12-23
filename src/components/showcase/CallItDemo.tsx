import React, { useEffect, useState } from 'react';
import { Lock, ArrowUpRight, RotateCw } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import egpTails from '@/assets/egp-tails.webp';
import { getGlobalStats, incrementGlobalStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface CallItDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const STORE_URL = 'https://apps.apple.com/us/developer/id1896346699';

export const CallItDemo: React.FC<CallItDemoProps> = ({ isRtl, onBack }) => {
  const [side, setSide] = useState<'heads' | 'tails'>('heads');
  const [rotation, setRotation] = useState(0);
  const [flips, setFlips] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [globalCoin, setGlobalCoin] = useState<{ heads: number; tails: number } | null>(null);

  useEffect(() => {
    let mounted = true;
    void getGlobalStats().then((stats) => {
      if (mounted && stats) {
        setGlobalCoin({ heads: stats.coin_heads, tails: stats.coin_tails });
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const flipCoin = () => {
    if (isFlipping) return;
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
      setGlobalCoin((prev) =>
        prev
          ? {
              heads: prev.heads + (nextSide === 'heads' ? 1 : 0),
              tails: prev.tails + (nextSide === 'tails' ? 1 : 0),
            }
          : prev
      );
      void incrementGlobalStat(nextSide === 'heads' ? 'coin_heads' : 'coin_tails').then((val) => {
        if (val !== null) {
          setGlobalCoin((prev) =>
            prev
              ? { ...prev, [nextSide]: val }
              : { heads: nextSide === 'heads' ? val : 0, tails: nextSide === 'tails' ? val : 0 }
          );
        }
      });
    }, 520);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-4 pt-2 pb-6 bg-canvas text-center">
      <div>
        <div dir="ltr" className="flex items-center justify-between gap-2">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="auto" />
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-muted">
            {isRtl ? 'قرعة · ١ جنيه مصري' : 'CALL IT · 1 EGP COIN'}
          </div>
          <span className="w-8 shrink-0" aria-hidden="true" />
        </div>
        <div className="text-base font-display font-bold text-ink mt-1">
          {isFlipping
            ? isRtl ? 'جاري الرمي...' : 'Flipping...'
            : flips === 0
              ? isRtl ? 'اضغط لرمي العملة' : 'Tap coin to toss'
              : side === 'heads'
                ? isRtl ? 'ملك (Heads)' : 'Heads'
                : isRtl ? 'كتابة (Tails)' : 'Tails'}
        </div>
      </div>

      {/* 3D 1 EGP Coin */}
      <div className="flex flex-col items-center justify-center my-2" style={{ perspective: '700px' }}>
        <button
          type="button"
          onClick={flipCoin}
          disabled={isFlipping}
          aria-label={isRtl ? 'رمي عملة ١ جنيه مصري' : 'Flip 1 EGP coin'}
          className="relative w-40 h-40 rounded-full focus:outline-none cursor-pointer"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
            transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Front: Heads (Tutankhamun) */}
          <div
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <img
              src={egpHeads}
              alt={isRtl ? 'وجه ١ جنيه مصري — توت عنخ آمون' : '1 EGP Coin Heads (Tutankhamun)'}
              width={160}
              height={160}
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
              alt={isRtl ? 'ظهر ١ جنيه مصري — ١ جنيه' : '1 EGP Coin Tails (One Pound)'}
              width={160}
              height={160}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>
        </button>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={flipCoin}
            disabled={isFlipping}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-accent-fg hover:bg-accent-hover text-xs font-semibold transition-colors disabled:opacity-60"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isRtl ? 'ارمِ العملة' : 'Toss'}</span>
          </button>
          <span className="text-xs font-mono text-ink-muted tabular-nums">
            {isRtl ? `الرميات: ${flips}` : `Flips: ${flips}`}
          </span>
        </div>

        {globalCoin && (
          <p className="mt-2.5 text-[10px] font-mono text-ink-muted tabular-nums">
            {isRtl
              ? `عالمياً: ${globalCoin.heads.toLocaleString('en-US')} ملك · ${globalCoin.tails.toLocaleString('en-US')} كتابة`
              : `Global: ${globalCoin.heads.toLocaleString('en-US')} Heads · ${globalCoin.tails.toLocaleString('en-US')} Tails`}
          </p>
        )}
      </div>

      {/* Locked Coins / Store CTA */}
      <a
        href={STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-surface border border-border-strong p-3 text-start flex items-center justify-between gap-2 hover:bg-elevated transition-colors"
      >
        <div className="flex items-start gap-2 min-w-0">
          <Lock className="w-3.5 h-3.5 text-ink-muted shrink-0 mt-0.5" />
          <span className="text-[11px] text-ink-secondary leading-snug">
            {isRtl
              ? 'تريد عملات إضافية (دولية، رياضية، مخصصة)؟ حمّل Call It'
              : 'Want more coins (international, sports, custom)? Download Call It'}
          </span>
        </div>
        <ArrowUpRight className="w-3.5 h-3.5 text-ink shrink-0" />
      </a>
    </div>
  );
};

export default CallItDemo;
