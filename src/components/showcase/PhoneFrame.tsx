import React, { useEffect, useState } from 'react';
import { Wifi, Battery } from 'lucide-react';

function getAlexandriaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '12:00';
  }
}

interface PhoneFrameProps {
  hasOpenApp: boolean;
  isRtl: boolean;
  onHomePress: () => void;
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  hasOpenApp,
  isRtl,
  onHomePress,
  children,
}) => {
  const [timeStr, setTimeStr] = useState<string>(getAlexandriaTime);

  useEffect(() => {
    const update = () => setTimeStr(getAlexandriaTime());
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-[332px] sm:max-w-[348px] mx-auto select-none">
      {/* Sleek iPhone Bezel — crisp 1px border, zero neon glow */}
      <div className="rounded-[44px] bg-[#16171A] border border-border-strong p-2.5">
        <div className="relative rounded-[35px] overflow-hidden bg-canvas border border-border-subtle h-[610px] flex flex-col">
          {/* Status Bar + Dynamic Island */}
          <div
            dir="ltr"
            className="px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-mono font-semibold text-ink shrink-0 relative z-20"
          >
            <span className="tabular-nums w-10">{timeStr}</span>

            {/* Dynamic Island */}
            <div
              className="w-24 h-[22px] rounded-full bg-[#0A0B0D] border border-white/10"
              aria-hidden="true"
            />

            {/* Minimal Signal / Wi-Fi / Battery */}
            <div className="flex items-center gap-1.5 text-ink w-12 justify-end">
              <div className="flex items-end gap-[1.5px] h-2.5" aria-hidden="true">
                <span className="w-[2px] h-1 bg-current rounded-full" />
                <span className="w-[2px] h-1.5 bg-current rounded-full" />
                <span className="w-[2px] h-2 bg-current rounded-full" />
                <span className="w-[2px] h-2.5 bg-current rounded-full opacity-50" />
              </div>
              <Wifi className="w-3 h-3" aria-hidden="true" />
              <Battery className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
            {children}
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="h-7 shrink-0 flex items-center justify-center bg-transparent relative z-20">
            {hasOpenApp ? (
              <button
                type="button"
                onClick={onHomePress}
                className="group py-2 px-8 flex items-center justify-center focus:outline-none"
                aria-label={isRtl ? 'العودة إلى الشاشة الرئيسية' : 'Return to Home Screen'}
                title={isRtl ? 'العودة للشاشة الرئيسية' : 'Back to Home Screen'}
              >
                <span className="w-28 h-1 rounded-full bg-ink/40 group-hover:bg-ink transition-colors" />
              </button>
            ) : (
              <span className="w-28 h-1 rounded-full bg-ink/25" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
