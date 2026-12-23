import React from 'react';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import { getAssetUrl } from '@/lib/utils';
import { AlexandriaWidget } from './AlexandriaWidget';

export type MiniAppId = 'call-it' | 'tashkeel' | 'xo' | 'chess' | 'alex-metro' | 'cv';

interface PhoneHomeScreenProps {
  isRtl: boolean;
  onOpenApp: (id: MiniAppId) => void;
}

const SQUIRCLE_BASE =
  'w-14 h-14 sm:w-[58px] sm:h-[58px] rounded-[22%] overflow-hidden shadow-[0_8px_18px_rgba(0,0,0,0.42)] ring-1 ring-white/15 group-hover:ring-white/30 transition-all';

const CallItIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#2C3138] to-[#14171B] flex items-center justify-center p-1.5`}>
    <img src={egpHeads} alt="" width={56} height={56} className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]" draggable={false} aria-hidden="true" />
  </div>
);

const TashkeelIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-[#0D6E64]`}>
    <img src={getAssetUrl('assets/images/projects/tashkeel/tashkeel-icon.webp')} alt="" width={58} height={58} className="w-full h-full object-cover" draggable={false} aria-hidden="true" />
  </div>
);

const XoIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-br from-[#1C2C3B] via-[#13202C] to-[#0D161E] grid grid-cols-2 grid-rows-2 p-2 gap-1`} aria-hidden="true">
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#F26B4F]">X</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#2EC4B6]">O</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#2EC4B6]">O</span>
    <span className="rounded-[5px] bg-white/[0.06] flex items-center justify-center font-display font-extrabold text-[15px] leading-none text-[#F26B4F]">X</span>
  </div>
);

const ChessIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#F7F6F0] to-[#E2E6DA] flex items-center justify-center p-1.5`}>
    <img src={getAssetUrl('assets/images/projects/chess/chess-play-icon.webp')} alt="" width={56} height={56} className="w-full h-full object-contain" draggable={false} aria-hidden="true" />
  </div>
);

const AlexMetroIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-[#081B29]`}>
    <img src={getAssetUrl('assets/images/projects/alex-metro/alex-metro-icon.jpg')} alt="" width={58} height={58} className="w-full h-full object-cover" draggable={false} aria-hidden="true" />
  </div>
);

const CvIcon: React.FC = () => (
  <div className={`${SQUIRCLE_BASE} bg-gradient-to-b from-[#FAF9F5] to-[#E5E3DA] flex flex-col items-center justify-center text-[#141518]`} aria-hidden="true">
    <FileText className="w-6 h-6 stroke-[1.9]" />
    <span className="text-[8px] font-mono font-bold tracking-wider mt-0.5 leading-none">CV</span>
  </div>
);

export const PhoneHomeScreen: React.FC<PhoneHomeScreenProps> = ({ isRtl, onOpenApp }) => {
  const apps: { id: MiniAppId; labelEn: string; labelAr: string; icon: React.ReactNode }[] = [
    { id: 'call-it', labelEn: 'Call It', labelAr: 'قرعة', icon: <CallItIcon /> },
    { id: 'tashkeel', labelEn: 'Tashkeel', labelAr: 'تشكيل', icon: <TashkeelIcon /> },
    { id: 'xo', labelEn: 'X / O', labelAr: 'إكس أو', icon: <XoIcon /> },
    { id: 'chess', labelEn: 'Chess', labelAr: 'الشطرنج', icon: <ChessIcon /> },
    { id: 'alex-metro', labelEn: 'Alex Metro', labelAr: 'مترو إسكندرية', icon: <AlexMetroIcon /> },
    { id: 'cv', labelEn: 'CV', labelAr: 'السيرة', icon: <CvIcon /> },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between px-4 pt-3 pb-2">
      <div className="space-y-5">
        <AlexandriaWidget isRtl={isRtl} />

        {/* 4-Column App Grid (2 rows) */}
        <div className="grid grid-cols-4 gap-x-2.5 gap-y-4 pt-1">
          {apps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenApp(app.id)}
              className="group ios-icon-press flex flex-col items-center gap-1.5 focus:outline-none"
            >
              {app.icon}
              <span className="text-[11px] font-medium text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] text-center leading-tight line-clamp-1">
                {isRtl ? app.labelAr : app.labelEn}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* iOS Frosted-Glass Dock */}
      <div
        className="mx-auto w-full max-w-[260px] rounded-[26px] border px-4 py-2.5 flex items-center justify-around shadow-[0_10px_28px_rgba(0,0,0,0.32)]"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderColor: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
      >
        <a href="https://github.com/ZyadWKhedr" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="ios-icon-press w-11 h-11 rounded-[22%] bg-white/12 hover:bg-white/22 border border-white/10 text-white flex items-center justify-center transition-colors">
          <Github className="w-5 h-5" />
        </a>
        <a href="https://www.linkedin.com/in/zyad-wael-a9035a275/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="ios-icon-press w-11 h-11 rounded-[22%] bg-white/12 hover:bg-white/22 border border-white/10 text-white flex items-center justify-center transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
        <button type="button" onClick={scrollToContact} aria-label={isRtl ? 'التواصل' : 'Contact'} title={isRtl ? 'التواصل' : 'Contact'} className="ios-icon-press w-11 h-11 rounded-[22%] bg-white/12 hover:bg-white/22 border border-white/10 text-white flex items-center justify-center transition-colors">
          <Mail className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
