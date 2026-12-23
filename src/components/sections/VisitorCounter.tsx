import React, { useEffect, useState } from 'react';
import { Hand } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getOrIncrementVisitorCount } from '@/services/visitorCounterService';

export const VisitorCounter: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getOrIncrementVisitorCount().then((value) => {
      if (active && value !== null) {
        setCount(value);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (count === null) {
    return null;
  }

  const formattedCount = count.toLocaleString('en-US');

  return (
    <>
      <span className="text-border-subtle hidden sm:inline" aria-hidden="true">
        |
      </span>

      <span
        className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface border border-border-strong text-[11px] font-mono text-ink-secondary whitespace-nowrap"
        aria-label={
          isRtl
            ? `أنت الزائر رقم #${formattedCount}`
            : `You're visitor #${formattedCount}`
        }
      >
        <Hand className="w-3 h-3 text-ink-muted shrink-0" aria-hidden="true" />
        <span>
          {t('hero.visitorPrefix', isRtl ? 'أنت الزائر رقم' : "You're visitor")}{' '}
          <span className="font-semibold text-accent" dir="ltr">
            #{formattedCount}
          </span>
        </span>
      </span>
    </>
  );
};

export default VisitorCounter;
