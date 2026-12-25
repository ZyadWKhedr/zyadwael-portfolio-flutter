import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { AlexandriaWidget } from './AlexandriaWidget';
import {
  AirHockeyIcon,
  AlexMetroIcon,
  CallItIcon,
  ChessIcon,
  Connect4Icon,
  CvIcon,
  FlappyIcon,
  MemoryMatchIcon,
  SnakeIcon,
  StatsIcon,
  TashkeelIcon,
  XoIcon,
} from './PhoneHomeIcons';

export type MiniAppId =
  | 'call-it'
  | 'tashkeel'
  | 'xo'
  | 'chess'
  | 'alex-metro'
  | 'cv'
  | 'connect4'
  | 'match'
  | 'air-hockey'
  | 'flappy'
  | 'snake'
  | 'stats';

interface PhoneHomeScreenProps {
  isRtl: boolean;
  onOpenApp: (id: MiniAppId) => void;
}

export const PhoneHomeScreen: React.FC<PhoneHomeScreenProps> = ({ isRtl, onOpenApp }) => {
  const apps: { id: MiniAppId; labelEn: string; labelAr: string; icon: React.ReactNode }[] = [
    { id: 'call-it', labelEn: 'Call It', labelAr: 'قرعة', icon: <CallItIcon /> },
    { id: 'tashkeel', labelEn: 'Tashkeel', labelAr: 'تشكيل', icon: <TashkeelIcon /> },
    { id: 'xo', labelEn: 'X / O', labelAr: 'إكس أو', icon: <XoIcon /> },
    { id: 'chess', labelEn: 'Chess', labelAr: 'الشطرنج', icon: <ChessIcon /> },
    { id: 'alex-metro', labelEn: 'Alex Metro', labelAr: 'مترو إسكندرية', icon: <AlexMetroIcon /> },
    { id: 'cv', labelEn: 'CV', labelAr: 'السيرة', icon: <CvIcon /> },
    { id: 'connect4', labelEn: 'Connect 4', labelAr: 'أربعة تربح', icon: <Connect4Icon /> },
    { id: 'match', labelEn: 'Match', labelAr: 'تطابق', icon: <MemoryMatchIcon /> },
    { id: 'air-hockey', labelEn: 'Air Hockey', labelAr: 'هوكي', icon: <AirHockeyIcon /> },
    { id: 'flappy', labelEn: 'Hopper', labelAr: 'قفز', icon: <FlappyIcon /> },
    { id: 'snake', labelEn: 'Snake', labelAr: 'الثعبان', icon: <SnakeIcon /> },
    { id: 'stats', labelEn: 'Analytics', labelAr: 'إحصائيات', icon: <StatsIcon /> },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between px-4 pt-3 pb-2">
      <div className="space-y-5">
        <AlexandriaWidget isRtl={isRtl} />

        {/* 4-Column App Grid (2 rows × 4 apps) */}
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
