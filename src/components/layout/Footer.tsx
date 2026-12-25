import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-8 pb-20 md:py-10 bg-canvas border-t border-border-subtle transition-colors duration-200">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <span className="font-display font-semibold text-ink">
            {isRtl ? 'زياد وائل' : 'Zyad Wael'}
          </span>
          <span className="text-border-subtle">·</span>
          <span>{isRtl ? 'الإسكندرية، مصر' : 'Alexandria, Egypt'}</span>
          <span className="text-border-subtle">·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <Link to="/ufuq" className="hover:text-ink transition-colors">
            {isRtl ? 'أُفُق' : 'Ufuq'}
          </Link>
          <span className="text-border-subtle">·</span>
          <Link to="/tashkeel" className="hover:text-ink transition-colors">
            {isRtl ? 'تَشْكِيل' : 'Tashkeel'}
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="ms-2 p-1.5 rounded-md border border-border-subtle bg-surface text-ink-muted hover:text-ink hover:border-border-strong transition-colors"
            aria-label={t('footer.backToTop', isRtl ? 'العودة للأعلى' : 'Back to top')}
            title={t('footer.backToTop', isRtl ? 'العودة للأعلى' : 'Back to top')}
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
