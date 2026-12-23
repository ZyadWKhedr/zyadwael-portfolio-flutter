import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import egpHeads from '@/assets/egp-heads.webp';
import { AlexandriaWidget } from './AlexandriaWidget';

export type MiniAppId = 'call-it' | 'tashkeel' | 'xo' | 'chess';

interface PhoneHomeScreenProps {
  isRtl: boolean;
  onOpenApp: (id: MiniAppId) => void;
}

const CoinIcon: React.FC = () => (
  <img
    src={egpHeads}
    alt=""
    width={36}
    height={36}
    className="w-9 h-9 object-contain"
    aria-hidden="true"
  />
);

const TashkeelIcon: React.FC = () => (
  <div className="w-9 h-9 rounded-xl bg-ink text-canvas flex items-center justify-center font-arabic font-bold text-lg leading-none">
    شّ
  </div>
);

const XoIcon: React.FC = () => (
  <div className="w-9 h-9 rounded-xl bg-elevated border border-border-strong grid grid-cols-2 place-items-center p-1.5 text-[10px] font-mono font-bold text-ink">
    <span>X</span>
    <span className="text-ink-muted">O</span>
    <span className="text-ink-muted">O</span>
    <span>X</span>
  </div>
);

const ChessIcon: React.FC = () => (
  <div className="w-9 h-9 rounded-xl bg-surface border border-border-strong flex items-center justify-center text-xl text-ink leading-none">
    ♞
  </div>
);

export const PhoneHomeScreen: React.FC<PhoneHomeScreenProps> = ({ isRtl, onOpenApp }) => {
  const apps: { id: MiniAppId; labelEn: string; labelAr: string; icon: React.ReactNode }[] = [
    { id: 'call-it', labelEn: 'Call It', labelAr: 'قرعة', icon: <CoinIcon /> },
    { id: 'tashkeel', labelEn: 'Tashkeel', labelAr: 'تشكيل', icon: <TashkeelIcon /> },
    { id: 'xo', labelEn: 'X / O', labelAr: 'إكس أو', icon: <XoIcon /> },
    { id: 'chess', labelEn: 'Chess', labelAr: 'الشطرنج', icon: <ChessIcon /> },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 bg-canvas">
      <div className="space-y-5">
        <AlexandriaWidget isRtl={isRtl} />

        {/* 4-App Grid */}
        <div className="grid grid-cols-4 gap-2.5 pt-2">
          {apps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenApp(app.id)}
              className="group flex flex-col items-center gap-1.5 focus:outline-none active:scale-95 transition-transform"
            >
              <div className="w-13 h-13 p-2 rounded-2xl bg-surface border border-border-strong group-hover:border-ink flex items-center justify-center transition-colors">
                {app.icon}
              </div>
              <span className="text-[10px] font-medium text-ink text-center leading-tight line-clamp-1">
                {isRtl ? app.labelAr : app.labelEn}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Bottom Dock */}
      <div className="mx-auto w-full max-w-[230px] rounded-2xl bg-surface/85 backdrop-blur-md border border-border-strong px-4 py-2.5 flex items-center justify-around">
        <a
          href="https://github.com/ZyadWKhedr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="p-2 rounded-xl bg-elevated text-ink hover:bg-surface-hover transition-colors"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/zyad-wael-a9035a275/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="p-2 rounded-xl bg-elevated text-ink hover:bg-surface-hover transition-colors"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={scrollToContact}
          aria-label={isRtl ? 'التواصل' : 'Contact'}
          title={isRtl ? 'التواصل' : 'Contact'}
          className="p-2 rounded-xl bg-elevated text-ink hover:bg-surface-hover transition-colors"
        >
          <Mail className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
