import React from 'react';
import { Trophy, Moon, Sun, Settings, Users, Wifi, ArrowUpRight } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';
import { MiniAppBackButton } from './MiniAppBackButton';

interface ChessMenuScreenProps {
  isRtl: boolean;
  darkMode: boolean;
  wins: number;
  onToggleDark: () => void;
  onPlayComputer: () => void;
  onBack: () => void;
  appStoreUrl: string;
}

export const ChessMenuScreen: React.FC<ChessMenuScreenProps> = ({
  isRtl,
  darkMode,
  wins,
  onToggleDark,
  onPlayComputer,
  onBack,
  appStoreUrl,
}) => {
  const surface = darkMode ? 'bg-[#232622] border-[#353933] text-[#F2F1EC]' : 'bg-white border-[#E4E2DA] text-[#1A1C1A]';
  const muted = darkMode ? 'text-[#A0A39C]' : 'text-[#666963]';

  return (
    <div className="flex-1 flex flex-col justify-between px-3.5 pt-2 pb-6">
      {/* Top Bar: Universal Back + Wins Pill + Dark Mode & Settings */}
      <div className="flex items-center justify-between gap-2" dir="ltr">
        <div className="flex items-center gap-2">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant={darkMode ? 'dark' : 'light'} />
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${
              darkMode
                ? 'bg-[#2A261B] border-[#4A4024] text-[#E6B84C]'
                : 'bg-[#F5EEDB] border-[#E6D7B3] text-[#9A6E14]'
            }`}
          >
            <Trophy className="w-3 h-3 shrink-0" />
            <span>{wins} Wins</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isRtl ? 'تبديل المظهر' : 'Toggle theme'}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${surface}`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isRtl ? 'المزيد في المتجر' : 'App Store details'}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${surface}`}
          >
            <Settings className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Centerpiece Medallion & Title */}
      <div className="flex flex-col items-center text-center py-2">
        <div className={`w-14 h-14 rounded-full border overflow-hidden p-1.5 flex items-center justify-center ${surface}`}>
          <img
            src={getAssetUrl('assets/images/projects/chess/chess-play-icon.webp')}
            alt="Grandmaster Chess icon"
            width={44}
            height={44}
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <h3 className={`mt-2.5 font-display font-bold text-lg tracking-tight ${darkMode ? 'text-[#F2F1EC]' : 'text-[#181A18]'}`}>
          Grandmaster Chess
        </h3>
        <p className={`text-[11px] font-medium mt-0.5 ${muted}`}>
          Play · Solve · Master
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={onPlayComputer}
          className="w-full rounded-2xl bg-[#4F8A47] hover:bg-[#43773C] text-white px-4 py-3 flex items-center justify-between gap-2 text-start transition-colors"
        >
          <div>
            <div className="font-display font-semibold text-sm leading-tight">
              {isRtl ? 'العب ضد الكمبيوتر' : 'Play vs Computer'}
            </div>
            <div className="text-[11px] text-white/80 mt-0.5">
              {isRtl ? 'ذكاء اصطناعي (Alpha-Beta)' : 'Alpha-Beta Hard AI'}
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-medium shrink-0">
            {isRtl ? 'الأبيض' : 'White'}
          </span>
        </button>

        <a
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full rounded-xl border px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs font-medium transition-colors ${surface}`}
        >
          <Users className="w-3.5 h-3.5 opacity-75" />
          <span>{isRtl ? 'لعب محلي (٢ لاعبين)' : 'Pass & Play (2 Players)'}</span>
        </a>

        <a
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full rounded-xl border px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs font-medium transition-colors ${surface}`}
        >
          <Wifi className="w-3.5 h-3.5 opacity-75" />
          <span>{isRtl ? 'نقطة اتصال / Wi-Fi' : 'Hotspot / Wi-Fi (2 Devices)'}</span>
        </a>
      </div>

      {/* Clean Bottom App Store Link */}
      <a
        href={appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-1 rounded-full border px-3.5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${surface}`}
      >
        <span>{isRtl ? 'حمّل Grandmaster Chess' : 'Download Grandmaster Chess'}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};
