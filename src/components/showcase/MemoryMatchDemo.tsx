import React, { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  buildShuffledDeck,
  formatMatchClock,
  MATCH_PAIR_COUNT,
  type ShuffledCard,
} from '@/lib/memoryMatchDeck';
import { getGlobalStats, incrementStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface MemoryMatchDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

export const MemoryMatchDemo: React.FC<MemoryMatchDemoProps> = ({ isRtl, onBack }) => {
  const [cards, setCards] = useState<ShuffledCard[]>(buildShuffledDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(() => new Set());
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [globalClears, setGlobalClears] = useState<number | null>(null);

  const isComplete = matched.size === MATCH_PAIR_COUNT;

  useEffect(() => {
    let active = true;
    void getGlobalStats().then((stats) => { if (active && stats) setGlobalClears(stats.memory_match_clears); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!started || isComplete) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, isComplete]);

  const handleCardPress = (idx: number) => {
    if (locked || isComplete || flipped.includes(idx) || matched.has(cards[idx].pairId)) return;
    if (!started) setStarted(true);

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);
    if (nextFlipped.length < 2) return;

    setMoves((m) => m + 1);
    const [firstIdx, secondIdx] = nextFlipped;
    if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
      const nextMatched = new Set(matched);
      nextMatched.add(cards[firstIdx].pairId);
      setMatched(nextMatched);
      setFlipped([]);
      if (nextMatched.size === MATCH_PAIR_COUNT) {
        setGlobalClears((prev) => (prev !== null ? prev + 1 : prev));
        void incrementStat('memory_match_clears').then((val) => { if (val !== null) setGlobalClears(val); });
      }
      return;
    }

    setLocked(true);
    window.setTimeout(() => { setFlipped([]); setLocked(false); }, 600);
  };

  const resetGame = () => {
    setCards(buildShuffledDeck());
    setFlipped([]);
    setMatched(new Set());
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3 pt-2 pb-6 bg-[#0B161B] text-white">
      <div dir="ltr" className="flex items-center justify-between gap-2 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center min-w-0">
          <div className="text-xs font-display font-bold leading-tight">
            {isRtl ? 'تطابق التطبيقات' : 'Memory Match'}
          </div>
          <div className="text-[10px] font-mono text-teal-300 tabular-nums">
            {isRtl ? `${moves} حركة · ${formatMatchClock(seconds)}` : `${moves} moves · ${formatMatchClock(seconds)}`}
          </div>
          {globalClears !== null && (
            <div className="text-[9.5px] font-mono text-slate-400 tabular-nums">
              {isRtl ? `${globalClears.toLocaleString('en-US')} مرة إتمام` : `${globalClears.toLocaleString('en-US')} global clears`}
            </div>
          )}
        </div>
        <button type="button" onClick={resetGame} aria-label={isRtl ? 'إعادة' : 'Reset'} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative w-full my-auto">
        <div dir="ltr" className="grid grid-cols-4 gap-2">
          {cards.map((card, idx) => {
            const isMatched = matched.has(card.pairId);
            const isRevealed = isMatched || flipped.includes(idx);

            return (
              <button key={card.uid} type="button" onClick={() => handleCardPress(idx)} disabled={isMatched || locked} aria-label={isRevealed ? card.label : `Hidden card ${idx + 1}`} className="aspect-square w-full focus:outline-none" style={{ perspective: '700px' }}>
                <span className="relative block w-full h-full rounded-xl transition-transform duration-300" style={{ transformStyle: 'preserve-3d', transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                  <span className="absolute inset-0 rounded-xl bg-[#13262E] border border-white/15 flex items-center justify-center hover:border-teal-300/45 transition-colors" style={{ backfaceVisibility: 'hidden' }}>
                    <span className="w-4 h-4 rotate-45 rounded-[3px] border border-teal-300/40 bg-teal-300/10" />
                  </span>
                  <span className={`absolute inset-0 rounded-xl overflow-hidden border flex items-center justify-center ${card.bg} ${card.cover ? '' : 'p-1.5'} ${isMatched ? 'border-emerald-400 ring-2 ring-emerald-400/35' : 'border-white/25'}`} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <img src={card.src} alt={card.label} width={64} height={64} draggable={false} className={`w-full h-full ${card.cover ? 'object-cover' : 'object-contain'}`} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {isComplete && (
          <div role="dialog" aria-label="Memory Match Complete" className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[3px] rounded-2xl">
            <div className="w-full max-w-[230px] rounded-2xl bg-[#13222A]/95 border border-white/15 p-4 text-center shadow-2xl space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-400/15 text-emerald-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">{isRtl ? 'تمت المطابقة!' : 'All Pairs Matched!'}</h4>
                <p className="text-[11px] font-mono text-teal-300 mt-1">
                  {isRtl ? `اكتملت في ${moves} حركة · ${formatMatchClock(seconds)}` : `Cleared in ${moves} moves · ${formatMatchClock(seconds)}`}
                </p>
              </div>
              <button type="button" onClick={resetGame} className="w-full py-2 px-3 rounded-xl bg-[#4F8A47] hover:bg-[#43773C] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isRtl ? 'العب مجدداً' : 'Play Again'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center text-[10px] font-mono text-slate-400 shrink-0">
        {isRtl ? `${matched.size} / ${MATCH_PAIR_COUNT} أزواج` : `${matched.size} / ${MATCH_PAIR_COUNT} pairs matched`}
      </div>
    </div>
  );
};

export default MemoryMatchDemo;
