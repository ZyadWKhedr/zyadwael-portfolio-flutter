import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface MiniAppBackButtonProps {
  onClick: () => void;
  isRtl: boolean;
  variant?: 'light' | 'dark' | 'auto';
}

export const MiniAppBackButton: React.FC<MiniAppBackButtonProps> = ({
  onClick,
  isRtl,
  variant = 'auto',
}) => {
  const toneClass =
    variant === 'light'
      ? 'bg-black/[0.06] hover:bg-black/[0.12] text-[#141518]'
      : variant === 'dark'
        ? 'bg-white/[0.10] hover:bg-white/[0.18] text-white'
        : 'bg-black/[0.06] hover:bg-black/[0.12] text-[#141518] dark:bg-white/[0.10] dark:hover:bg-white/[0.18] dark:text-white';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isRtl ? 'العودة إلى الشاشة الرئيسية' : 'Back to Home Screen'}
      title={isRtl ? 'العودة للشاشة الرئيسية' : 'Back to Home Screen'}
      className={`ios-icon-press w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors hover:scale-105 ${toneClass}`}
    >
      <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
    </button>
  );
};
