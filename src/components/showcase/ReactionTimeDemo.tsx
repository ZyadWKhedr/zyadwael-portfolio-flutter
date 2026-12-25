import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';
import { getGlobalStats, submitReactionRecord, subscribeStats } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface ReactionTimeDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

type Phase = 'idle' | 'waiting' | 'early' | 'go' | 'result';
const BEST_KEY = 'reaction_best_ms';

export const ReactionTimeDemo: React.FC<ReactionTimeDemoProps> = ({ isRtl, onBack }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [personalBest, setPersonalBest] = useState<number | null>(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_KEY));
      return Number.isFinite(saved) && saved >= 100 ? saved : null;
    } catch {
      return null;
    }
  });
  const [globalFastest, setGlobalFastest] = useState<number | null>(null);

  const timerRef = useRef<number | null>(null);
  const goAtRef = useRef<number>(0);
  const padRef = useRef<HTMLButtonElement | null>(null);

  const clearWait = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    void getGlobalStats().then((s) => {
      if (active && s?.reaction_fastest_ms) setGlobalFastest(s.reaction_fastest_ms);
    });
    const unsub = subscribeStats((key, val) => {
      if (key === 'reaction_fastest_ms' && val !== null) setGlobalFastest(val);
    });
    return () => {
      active = false;
      unsub();
      clearWait();
    };
  }, [clearWait]);

  const startRound = useCallback(() => {
    clearWait();
    setReactionMs(null);
    setPhase('waiting');
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      goAtRef.current = performance.now();
      setPhase('go');
    }, 1500 + Math.random() * 3000);
  }, [clearWait]);

  const handlePadPress = useCallback(() => {
    if (phase === 'idle' || phase === 'early' || phase === 'result') {
      startRound();
      return;
    }
    if (phase === 'waiting') {
      clearWait();
      setPhase('early');
      return;
    }
    const elapsed = Math.max(1, Math.round(performance.now() - goAtRef.current));
    setReactionMs(elapsed);
    setPhase('result');
    if (elapsed >= 100) {
      if (personalBest === null || elapsed < personalBest) {
        setPersonalBest(elapsed);
        try { localStorage.setItem(BEST_KEY, String(elapsed)); } catch { /* ignore */ }
      }
      void submitReactionRecord(elapsed);
    }
  }, [phase, personalBest, startRound, clearWait]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        if (e.repeat) return;
        const active = document.activeElement;
        if (e.key === 'Enter' && active && active !== padRef.current && active.closest('button, a')) return;
        e.preventDefault();
        handlePadPress();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePadPress]);

  const surfaceClass =
    phase === 'waiting' ? 'bg-[#DC2626]' : phase === 'early' ? 'bg-[#D97706]' : phase === 'go' ? 'bg-[#16A34A]' : 'bg-[#1E293B]';

  const getRating = (ms: number) =>
    ms < 200 ? (isRtl ? 'سريع كالبرق' : 'Lightning fast') : ms <= 250 ? (isRtl ? 'ممتاز' : 'Great') : ms <= 320 ? (isRtl ? 'جيد' : 'Good') : (isRtl ? 'حاول مجدداً' : 'Keep trying');

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3.5 pt-2 pb-6 bg-[#0B111A] text-white select-none gap-2.5">
      <div dir="ltr" className="flex items-center justify-between gap-2 shrink-0">
        <MiniAppBackButton onClick={() => { clearWait(); onBack(); }} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-xs font-display font-bold leading-tight">{isRtl ? 'سرعة رد الفعل' : 'Reaction Time'}</div>
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'مسافة / نقرة' : 'Tap or press Space'}</div>
        </div>
        <button type="button" onClick={() => { clearWait(); setPhase('idle'); setReactionMs(null); }} aria-label={isRtl ? 'إعادة' : 'Reset'} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        ref={padRef}
        type="button"
        onClick={handlePadPress}
        style={{ transition: 'transform 90ms ease' }}
        className={`flex-1 w-full rounded-3xl ${surfaceClass} border border-white/15 active:scale-[0.98] p-6 flex flex-col items-center justify-center text-center cursor-pointer focus:outline-none`}
      >
        {phase === 'idle' && (
          <div className="space-y-2.5">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto"><Zap className="w-6 h-6 text-[#22C55E]" /></div>
            <div className="text-xl font-display font-bold">{isRtl ? 'اضغط للبدء' : 'Tap to start'}</div>
            <p className="text-xs text-white/80 max-w-[210px] leading-relaxed">{isRtl ? 'اضغط فور تحوّل الشاشة إلى اللون الأخضر.' : 'Tap as soon as the button turns green.'}</p>
          </div>
        )}
        {phase === 'waiting' && <div className="text-2xl font-display font-bold tracking-tight">{isRtl ? 'انتظر الأخضر...' : 'Wait for green...'}</div>}
        {phase === 'early' && (
          <div className="space-y-2">
            <div className="text-2xl font-display font-bold">{isRtl ? 'مبكر جداً!' : 'Too soon!'}</div>
            <p className="text-xs text-white/90">{isRtl ? 'اضغط للمحاولة مجدداً.' : 'Tap to try again.'}</p>
          </div>
        )}
        {phase === 'go' && <div className="text-4xl font-display font-extrabold tracking-wide">{isRtl ? 'اضغط!' : 'TAP!'}</div>}
        {phase === 'result' && reactionMs !== null && (
          <div className="space-y-2">
            <div className="text-4xl font-display font-bold tabular-nums">{reactionMs} ms</div>
            <div className="text-sm font-semibold text-emerald-400">{getRating(reactionMs)}</div>
            <p className="text-xs text-white/75 pt-1">{isRtl ? 'اضغط للمحاولة مجدداً.' : 'Tap to try again.'}</p>
          </div>
        )}
      </button>

      <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] font-mono tabular-nums shrink-0">
        <span className="text-slate-300">{isRtl ? 'أفضل نتيجة لك: ' : 'Your best: '}<strong className="text-white">{personalBest !== null ? `${personalBest} ms` : '—'}</strong></span>
        {globalFastest !== null && <span className="text-emerald-400">{isRtl ? 'الأسرع عالمياً: ' : 'Fastest: '}<strong>{globalFastest} ms</strong></span>}
      </div>
    </div>
  );
};

export default ReactionTimeDemo;
