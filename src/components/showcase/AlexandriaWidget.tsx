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
    <div className="rounded-2xl bg-surface border border-border-strong p-3.5 text-start space-y-2.5">
      <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3 h-3 shrink-0" />
          <span>{isRtl ? 'الإسكندرية، مصر' : 'Alexandria, EG'}</span>
        </span>
        <span>{dt.date}</span>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="font-display font-bold text-xl text-ink tabular-nums" dir="ltr">
          {dt.time}
        </div>
        <span className="text-[10px] font-mono text-ink-muted">EET</span>
      </div>

      <div className="pt-2 border-t border-border-subtle text-[11px] text-ink-secondary truncate">
        {isRtl ? 'تطبيقات فردية ومع zeroOneZ · متاح للعمل' : 'Solo & zeroOneZ apps · Open for work'}
      </div>
    </div>
  );
};
