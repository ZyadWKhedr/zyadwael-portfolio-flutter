import React, { useRef, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from '@/i18n';

interface LanguageDropdownProps {
  currentLangCode: SupportedLanguage;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelect: (code: SupportedLanguage) => void;
}

export const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
  currentLangCode,
  isOpen,
  onToggle,
  onClose,
  onSelect,
}) => {
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentLangObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLangCode) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={onToggle}
        className="touch-target px-2.5 py-1.5 rounded-md border border-border-subtle bg-surface hover:bg-elevated hover:border-border-strong text-ink-secondary hover:text-ink flex items-center gap-1.5 text-xs transition-colors"
        aria-expanded={isOpen}
        aria-label={t('nav.language', 'Language')}
        title={t('nav.language', 'Language')}
      >
        <Globe className="w-3.5 h-3.5 text-ink-muted" />
        <span className="font-sans font-medium hidden sm:inline">{currentLangObj.name}</span>
        <span className="font-mono uppercase text-[11px] sm:hidden">{currentLangCode}</span>
      </button>

      {isOpen && (
        <div
          className="absolute end-0 mt-2 w-36 rounded-md bg-surface border border-border-strong shadow-card py-1 z-50 animate-in fade-in zoom-in-95 duration-150"
          role="menu"
          aria-label="Select language"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => onSelect(lang.code)}
              className={`w-full px-3 py-1.5 text-xs flex items-center justify-between text-start transition-colors ${
                lang.code === currentLangCode
                  ? 'bg-accent-muted text-ink font-semibold'
                  : 'text-ink-secondary hover:text-ink hover:bg-elevated'
              }`}
              role="menuitem"
            >
              <span>{lang.name}</span>
              {lang.code === currentLangCode && <Check className="w-3.5 h-3.5 text-ink" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
