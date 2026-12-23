import React from 'react';
import { Trophy, RotateCcw, Eye } from 'lucide-react';

interface ChessGameOverModalProps {
  isRtl: boolean;
  darkMode: boolean;
  headline: string;
  subtitle: string;
  onPlayAgain: () => void;
  onReviewBoard: () => void;
}

export const ChessGameOverModal: React.FC<ChessGameOverModalProps> = ({
  isRtl,
  darkMode,
  headline,
  subtitle,
  onPlayAgain,
  onReviewBoard,
}) => {
  const cardSurface = darkMode
    ? 'bg-[#232622]/95 border-[#3A3E38] text-[#F2F1EC]'
    : 'bg-white/95 border-[#DEDBD2] text-[#181A18]';
  const secondaryBtn = darkMode
    ? 'bg-[#2C302B] hover:bg-[#363B35] border-[#424740] text-[#E6E5DE]'
    : 'bg-[#F5F4EE] hover:bg-[#EAE8DF] border-[#DCD9CE] text-[#2C2F2B]';

  return (
    <div
      role="dialog"
      aria-label={headline}
      className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[3px] rounded-lg"
    >
      <div className={`w-full max-w-[232px] rounded-2xl border p-4 text-center shadow-xl space-y-3 ${cardSurface}`}>
        <div className="w-10 h-10 rounded-full bg-[#4F8A47]/15 text-[#4F8A47] flex items-center justify-center mx-auto">
          <Trophy className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-display font-bold text-base leading-tight">{headline}</h4>
          <p className="text-[11px] font-mono opacity-70 mt-0.5">{subtitle}</p>
        </div>
        <div className="space-y-1.5 pt-1">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full py-2 px-3 rounded-xl bg-[#4F8A47] hover:bg-[#43773C] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isRtl ? 'العب مجدداً' : 'Play Again'}</span>
          </button>
          <button
            type="button"
            onClick={onReviewBoard}
            className={`w-full py-2 px-3 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${secondaryBtn}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isRtl ? 'مراجعة الرقعة' : 'Review Board'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
