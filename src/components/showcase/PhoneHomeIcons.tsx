import React from 'react';
import { FileText } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import { getAssetUrl } from '@/lib/utils';

const SQUIRCLE_BASE =
  'w-14 h-14 sm:w-[58px] sm:h-[58px] rounded-[22%] overflow-hidden shadow-[0_8px_18px_rgba(0,0,0,0.42)] ring-1 ring-white/15 group-hover:ring-white/30 transition-all';

export const CallItIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#2C3138] to-[#14171B] flex items-center justify-center p-1.5`}>
    <img src={egpHeads} alt="" width={56} height={56} className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]" draggable={false} aria-hidden="true" />
  </div>
);

export const TashkeelIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-[#0D6E64]`}>
    <img src={getAssetUrl('assets/images/projects/tashkeel/tashkeel-icon.webp')} alt="" width={58} height={58} className="w-full h-full object-cover" draggable={false} aria-hidden="true" />
  </div>
);

export const XoIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-br from-[#1C2C3B] via-[#13202C] to-[#0D161E] grid grid-cols-2 grid-rows-2 p-2 gap-1`} aria-hidden="true">
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#F26B4F]">X</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#2EC4B6]">O</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#2EC4B6]">O</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#F26B4F]">X</span>
  </div>
);

export const ChessIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#F7F6F0] to-[#E2E6DA] flex items-center justify-center p-1.5`}>
    <img src={getAssetUrl('assets/images/projects/chess/chess-play-icon.webp')} alt="" width={56} height={56} className="w-full h-full object-contain" draggable={false} aria-hidden="true" />
  </div>
);

export const AlexMetroIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-[#081B29]`}>
    <img src={getAssetUrl('assets/images/projects/alex-metro/alex-metro-icon.jpg')} alt="" width={58} height={58} className="w-full h-full object-cover" draggable={false} aria-hidden="true" />
  </div>
);

export const CvIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#FAF9F5] to-[#E5E3DA] flex flex-col items-center justify-center text-[#141518]`} aria-hidden="true">
    <FileText className="w-6 h-6 stroke-[1.9]" />
    <span className="text-[8px] font-mono font-bold tracking-wider mt-0.5 leading-none">CV</span>
  </div>
);

export const Connect4Icon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-br from-[#1E293B] to-[#0F172A] grid grid-cols-2 grid-rows-2 p-2.5 gap-1.5 place-items-center`} aria-hidden="true">
    <span className="w-full h-full rounded-full bg-[#EF5350] shadow-inner" />
    <span className="w-full h-full rounded-full bg-[#F5B700] shadow-inner" />
    <span className="w-full h-full rounded-full bg-[#F5B700] shadow-inner" />
    <span className="w-full h-full rounded-full bg-[#EF5350] shadow-inner" />
  </div>
);

export const MemoryMatchIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} relative bg-gradient-to-br from-[#142D36] to-[#0B171D] flex items-center justify-center`} aria-hidden="true">
    <span className="absolute w-7 h-9 rounded-[7px] bg-teal-300/20 border border-teal-200/40 -rotate-12 -translate-x-1.5 translate-y-0.5" />
    <span className="relative w-7 h-9 rounded-[7px] bg-[#1A3B47] border border-teal-300/70 rotate-6 translate-x-1.5 shadow-md flex items-center justify-center">
      <span className="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-teal-300/90" />
    </span>
  </div>
);

export const AirHockeyIcon: React.FC = () => (
  <div
    className={`${SQUIRCLE_BASE} relative bg-gradient-to-b from-[#0E1824] to-[#081018] flex flex-col items-center justify-between py-2 px-2`}
    aria-hidden="true"
  >
    <span className="w-full h-[1px] bg-white/15 absolute top-1/2 left-0" />
    <span className="w-3.5 h-3.5 rounded-full bg-[#EF5350] ring-1 ring-white/40 shadow-sm relative z-10" />
    <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.75)] relative z-10" />
    <span className="w-3.5 h-3.5 rounded-full bg-[#2EC4B6] ring-1 ring-white/40 shadow-sm relative z-10" />
  </div>
);

export const FlappyIcon: React.FC = () => (
  <div
    className={`${SQUIRCLE_BASE} relative bg-gradient-to-b from-[#0E1A2A] to-[#09121C] flex items-center justify-center`}
    aria-hidden="true"
  >
    <span className="absolute right-2 top-0 w-2.5 h-4 bg-[#2EC4B6]/85 rounded-b-sm" />
    <span className="absolute right-2 bottom-0 w-2.5 h-4 bg-[#2EC4B6]/85 rounded-t-sm" />
    <span className="relative -translate-x-1.5 w-4 h-4 rounded-full bg-[#F5B700] shadow-sm flex items-center justify-end pr-0.5">
      <span className="w-1 h-1 rounded-full bg-[#09121C]" />
    </span>
  </div>
);

export const SnakeIcon: React.FC = () => (
  <div
    className={`${SQUIRCLE_BASE} relative bg-gradient-to-b from-[#0E171D] to-[#080E12] flex items-center justify-center p-2.5`}
    aria-hidden="true"
  >
    <div className="relative w-full h-full">
      <span className="absolute left-0 bottom-1 w-6 h-2 rounded-full bg-emerald-500/85" />
      <span className="absolute left-4 bottom-1 w-2 h-5 rounded-full bg-emerald-400" />
      <span className="absolute right-1 top-1 w-2 h-2 rounded-full bg-rose-500" />
    </div>
  </div>
);

export const StatsIcon: React.FC = () => (
  <div
    className={`${SQUIRCLE_BASE} relative bg-gradient-to-b from-[#131D28] to-[#0B1117] flex items-end justify-center gap-1 p-3`}
    aria-hidden="true"
  >
    <span className="w-1.5 h-3 rounded-t-sm bg-slate-400/75" />
    <span className="w-1.5 h-6 rounded-t-sm bg-emerald-400" />
    <span className="w-1.5 h-4.5 rounded-t-sm bg-sky-400/85" />
    <span className="w-1.5 h-7 rounded-t-sm bg-amber-400/90" />
  </div>
);
