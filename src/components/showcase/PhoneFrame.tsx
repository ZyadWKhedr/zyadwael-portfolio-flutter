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
  homeIndicatorTone?: 'light' | 'dark' | 'auto';
  isRtl: boolean;
  onHomePress: () => void;
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  hasOpenApp,
  homeIndicatorTone = 'auto',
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

  const onHomeScreen = !hasOpenApp;

  const statusTextClass =
    onHomeScreen || homeIndicatorTone === 'light'
      ? 'text-white/95'
      : homeIndicatorTone === 'dark'
        ? 'text-[#141518]'
        : 'text-ink';

  const statusBarBg =
    !onHomeScreen && homeIndicatorTone === 'dark'
      ? 'bg-[#F7F6F2]'
      : 'bg-transparent';

  const pillClass =
    onHomeScreen || homeIndicatorTone === 'light'
      ? 'bg-white/45 group-hover:bg-white/80'
      : homeIndicatorTone === 'dark'
        ? 'bg-black/30 group-hover:bg-black/55'
        : 'bg-black/30 group-hover:bg-black/55 dark:bg-white/45 dark:group-hover:bg-white/80';

  return (
    <div className="w-full max-w-[336px] sm:max-w-[356px] mx-auto select-none">
      {/* Authentic iPhone 15/16 Pro Bezel (393:852 aspect ratio) */}
      <div className="rounded-[48px] bg-[#141518] border border-white/15 p-[9px]">
        <div
          className={`relative aspect-[393/852] w-full rounded-[39px] overflow-hidden border border-black/25 flex flex-col ${
            onHomeScreen ? 'bg-[#091014]' : 'bg-canvas'
          }`}
        >
          {onHomeScreen && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: [
                  'radial-gradient(125% 65% at 12% 10%, rgba(20, 92, 98, 0.58) 0%, transparent 62%)',
                  'radial-gradient(100% 60% at 92% 18%, rgba(30, 58, 76, 0.55) 0%, transparent 60%)',
                  'radial-gradient(110% 70% at 55% 68%, rgba(16, 62, 66, 0.42) 0%, transparent 65%)',
                  'radial-gradient(90% 50% at 18% 92%, rgba(24, 48, 56, 0.5) 0%, transparent 65%)',
                  'linear-gradient(170deg, #0D161B 0%, #0A1317 48%, #070C10 100%)',
                ].join(', '),
              }}
            />
          )}

          {/* Status Bar + Dynamic Island */}
          <div
            dir="ltr"
            className={`px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-mono font-semibold shrink-0 relative z-20 ${statusTextClass} ${statusBarBg}`}
          >
            <span className="tabular-nums w-11">{timeStr}</span>

            {/* Dynamic Island (~96x26px) */}
            <div
              className="w-[96px] h-[26px] rounded-full bg-[#090A0C] border border-white/10 shrink-0"
              aria-hidden="true"
            />

            {/* Minimal Signal / Wi-Fi / Battery */}
            <div className="flex items-center gap-1.5 w-12 justify-end">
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

          {/* Screen Viewport (fills to bottom bezel edge; active apps pad pb-5 above indicator) */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
            {children}
          </div>

          {/* Persistent Always-Visible Clickable iOS Home Indicator Pill (120x4px) */}
          <div className="pointer-events-none absolute bottom-1 inset-x-0 flex items-center justify-center z-30">
            {hasOpenApp ? (
              <button
                type="button"
                onClick={onHomePress}
                className="pointer-events-auto group py-1.5 px-6 flex items-center justify-center focus:outline-none"
                aria-label={isRtl ? 'العودة إلى الشاشة الرئيسية' : 'Return to Home Screen'}
                title={isRtl ? 'العودة للشاشة الرئيسية' : 'Back to Home Screen'}
              >
                <span className={`w-[120px] h-[4px] rounded-full transition-colors ${pillClass}`} />
              </button>
            ) : (
              <span className={`my-1.5 w-[120px] h-[4px] rounded-full ${pillClass}`} aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
