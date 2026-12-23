import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

interface AlexandriaWidgetProps {
  isRtl: boolean;
}

function formatAlexandriaDateTime(isRtl: boolean) {
  const now = new Date();
  try {
    const time = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    const date = new Intl.DateTimeFormat(isRtl ? 'ar-EG' : 'en-US', {
      timeZone: 'Africa/Cairo',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(now);
    return { time, date };
  } catch {
    return { time: '12:00 PM', date: 'EET' };
  }
}

export const AlexandriaWidget: React.FC<AlexandriaWidgetProps> = ({ isRtl }) => {
  const [dt, setDt] = useState(() => formatAlexandriaDateTime(isRtl));

  useEffect(() => {
    const update = () => setDt(formatAlexandriaDateTime(isRtl));
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, [isRtl]);

  return (
    <div
      className="rounded-[22px] p-4 text-start space-y-2.5 border shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderColor: 'rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-white/70">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3 h-3 shrink-0 text-teal-300/90" />
          <span>{isRtl ? 'الإسكندرية، مصر' : 'Alexandria, EG'}</span>
        </span>
        <span>{dt.date}</span>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="font-display font-bold text-2xl text-white tabular-nums tracking-tight" dir="ltr">
          {dt.time}
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-white/55">
          EET
        </span>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-white/85">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {isRtl ? 'متاح لمشاريع Flutter وتطبيقات الموبايل' : 'Available for Flutter & mobile projects'}
        </span>
      </div>
    </div>
  );
};
