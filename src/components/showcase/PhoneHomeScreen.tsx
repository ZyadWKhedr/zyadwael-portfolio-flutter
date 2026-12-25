import React from 'react';
import { BarChart3, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { AlexandriaWidget } from './AlexandriaWidget';
import {
  AirHockeyIcon,
  AlexMetroIcon,
  CallItIcon,
  ChessIcon,
  Connect4Icon,
  FlappyIcon,
  MemoryMatchIcon,
  ReactionIcon,
  SnakeIcon,
  TashkeelIcon,
  UfuqIcon,
  XoIcon,
} from './PhoneHomeIcons';

export type MiniAppId =
  | 'tashkeel'
  | 'chess'
  | 'ufuq'
  | 'alex-metro'
  | 'call-it'
  | 'reaction'
  | 'connect4'
  | 'air-hockey'
  | 'xo'
  | 'match'
  | 'flappy'
  | 'snake'
  | 'stats'
  | 'cv';

interface PhoneHomeScreenProps {
  isRtl: boolean;
  onOpenApp: (id: MiniAppId) => void;
}

export const PhoneHomeScreen: React.FC<PhoneHomeScreenProps> = ({ isRtl, onOpenApp }) => {
  // Priority order: Flagship shipped Flutter products first, then interactive utilities & arcade
  const apps: { id: MiniAppId; labelEn: string; labelAr: string; icon: React.ReactNode }[] = [
    { id: 'tashkeel', labelEn: 'Tashkeel', labelAr: 'تشكيل', icon: <TashkeelIcon /> },
    { id: 'chess', labelEn: 'Chess', labelAr: 'الشطرنج', icon: <ChessIcon /> },
    { id: 'ufuq', labelEn: 'Ufuq', labelAr: 'أُفُق', icon: <UfuqIcon /> },
    { id: 'alex-metro', labelEn: 'Alex Metro', labelAr: 'المترو', icon: <AlexMetroIcon /> },
    { id: 'call-it', labelEn: 'Call It', labelAr: 'قرعة', icon: <CallItIcon /> },
    { id: 'reaction', labelEn: 'Reaction', labelAr: 'رد الفعل', icon: <ReactionIcon /> },
    { id: 'connect4', labelEn: 'Connect 4', labelAr: 'أربعة', icon: <Connect4Icon /> },
    { id: 'air-hockey', labelEn: 'Air Hockey', labelAr: 'هوكي', icon: <AirHockeyIcon /> },
    { id: 'xo', labelEn: 'X / O', labelAr: 'إكس أو', icon: <XoIcon /> },
    { id: 'match', labelEn: 'Match', labelAr: 'تطابق', icon: <MemoryMatchIcon /> },
    { id: 'flappy', labelEn: 'Hopper', labelAr: 'قفز', icon: <FlappyIcon /> },
    { id: 'snake', labelEn: 'Snake', labelAr: 'ثعبان', icon: <SnakeIcon /> },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItemClass =
    'ios-icon-press flex flex-col items-center gap-0.5 text-white focus:outline-none';
  const dockBoxClass =
    'w-10 h-10 rounded-[22%] bg-white/12 hover:bg-white/22 border border-white/12 flex items-center justify-center transition-colors';

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between px-3.5 pt-2.5 pb-1.5">
      <div className="space-y-4">
        <AlexandriaWidget isRtl={isRtl} />

        {/* Clean 4x3 App Grid */}
        <div className="grid grid-cols-4 gap-x-2 gap-y-3.5 pt-0.5">
          {apps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenApp(app.id)}
              className="group ios-icon-press flex flex-col items-center gap-1 focus:outline-none"
            >
              {app.icon}
              <span className="text-[10.5px] font-medium text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] text-center leading-tight whitespace-nowrap">
                {isRtl ? app.labelAr : app.labelEn}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Frosted-Glass iOS Dock */}
      <div
        className="mx-auto w-full max-w-[300px] rounded-[26px] border px-3 py-2 flex items-center justify-around shadow-[0_10px_28px_rgba(0,0,0,0.32)]"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderColor: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
      >
        <button type="button" onClick={() => onOpenApp('stats')} aria-label={isRtl ? 'الإحصائيات' : 'Games Analytics'} className={dockItemClass}>
          <span className={dockBoxClass}><BarChart3 className="w-4 h-4 text-emerald-300" /></span>
          <span className="text-[9px] text-white/80 font-medium leading-none">{isRtl ? 'إحصاء' : 'Stats'}</span>
        </button>

        <button type="button" onClick={() => onOpenApp('cv')} aria-label={isRtl ? 'السيرة الذاتية' : 'CV'} className={dockItemClass}>
          <span className={dockBoxClass}><FileText className="w-4 h-4" /></span>
          <span className="text-[9px] text-white/80 font-medium leading-none">{isRtl ? 'سيرة' : 'CV'}</span>
        </button>

        <a href="https://github.com/ZyadWKhedr" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={dockItemClass}>
          <span className={dockBoxClass}><Github className="w-4 h-4" /></span>
          <span className="text-[9px] text-white/80 font-medium leading-none">GitHub</span>
        </a>

        <a href="https://www.linkedin.com/in/zyad-wael-a9035a275/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={dockItemClass}>
          <span className={dockBoxClass}><Linkedin className="w-4 h-4" /></span>
          <span className="text-[9px] text-white/80 font-medium leading-none">In</span>
        </a>

        <button type="button" onClick={scrollToContact} aria-label={isRtl ? 'التواصل' : 'Contact'} className={dockItemClass}>
          <span className={dockBoxClass}><Mail className="w-4 h-4" /></span>
          <span className="text-[9px] text-white/80 font-medium leading-none">{isRtl ? 'تواصل' : 'Email'}</span>
        </button>
      </div>
    </div>
  );
};
