import React from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from '@/i18n';

interface NavItem {
  label: string;
  href: string;
}

interface MobileNavDrawerProps {
  navItems: NavItem[];
  activeSection: string;
  currentLangCode: SupportedLanguage;
  cvUrl: string;
  onSelectLanguage: (code: SupportedLanguage) => void;
  onClose: () => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  navItems,
  activeSection,
  currentLangCode,
  cvUrl,
  onSelectLanguage,
  onClose,
}) => {
  const { t } = useTranslation();

  return (
    <div
      id="mobile-navigation"
      className="md:hidden border-b border-border bg-surface px-5 py-4 shadow-card animate-in fade-in duration-200"
    >
      <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const isActive = activeSection === item.href.replace('#', '');
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors text-start ${
                isActive
                  ? 'text-ink font-semibold bg-accent-muted'
                  : 'text-ink-secondary hover:text-ink hover:bg-elevated'
              }`}
            >
              {item.label}
            </a>
          );
        })}

        <div className="pt-3 mt-2 border-t border-border-subtle">
          <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2 text-start">
            {t('nav.language', 'Language')}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  onSelectLanguage(lang.code);
                  onClose();
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium text-start transition-colors border ${
                  lang.code === currentLangCode
                    ? 'border-border-strong bg-accent-muted text-ink font-semibold'
                    : 'border-border-subtle bg-elevated text-ink-secondary hover:text-ink hover:bg-surface'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 mt-2 border-t border-border-subtle flex items-center justify-between">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-border-strong bg-elevated text-ink"
          >
            <FileText className="w-3.5 h-3.5 text-ink-secondary" />
            <span>{t('nav.downloadCv', 'Download CV')}</span>
            <ArrowUpRight className="w-3 h-3 text-ink-muted" />
          </a>

          <span className="text-xs font-mono text-ink-muted">
            {t('topBar.location', 'Alexandria, Egypt')}
          </span>
        </div>
      </nav>
    </div>
  );
};
