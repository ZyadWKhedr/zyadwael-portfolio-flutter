import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SupportedLanguage } from '@/i18n';
import { MobileNavDrawer } from './MobileNavDrawer';
import { LanguageDropdown } from './LanguageDropdown';

const CV_URL = 'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const SECTION_IDS = ['hero', 'work', 'client-work', 'try-apps', 'about', 'skills', 'open-source', 'writing', 'services', 'contact'];

export const Navigation: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.classList.toggle('dark', saved === 'dark');
    } else {
      const isDark =
        document.documentElement.classList.contains('dark') ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(isDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', isDark);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  const handleLanguageChange = (code: SupportedLanguage) => {
    i18n.changeLanguage(code);
    setLangMenuOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 120;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentLangCode = (i18n.language as SupportedLanguage) || 'en';
  const isRtl = i18n.language === 'ar';
  const navItems = [
    { label: t('nav.work', 'Work'), href: '#work' },
    { label: isRtl ? 'العملاء' : 'Clients', href: '#client-work' },
    { label: isRtl ? 'جرّبها' : 'Try Apps', href: '#try-apps' },
    { label: t('nav.about', 'About'), href: '#about' },
    { label: t('nav.skills', 'Skills'), href: '#skills' },
    { label: t('nav.writing', 'Writing'), href: '#writing' },
    { label: t('nav.contact', 'Contact'), href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-border-subtle'
          : 'bg-canvas/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10 h-[64px] flex items-center justify-between">
        <a
          href="#hero"
          className="font-display text-[15px] font-bold tracking-tight text-ink hover:text-ink-secondary transition-colors"
          aria-label="Zyad Wael - Home"
        >
          Zyad Wael
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                  isActive
                    ? 'text-ink font-semibold bg-accent-muted'
                    : 'text-ink-muted font-medium hover:text-ink hover:bg-elevated/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageDropdown
            currentLangCode={currentLangCode}
            isOpen={langMenuOpen}
            onToggle={() => setLangMenuOpen((prev) => !prev)}
            onClose={() => setLangMenuOpen(false)}
            onSelect={handleLanguageChange}
          />

          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile touch-target hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border-strong bg-surface hover:bg-elevated text-ink transition-colors"
            aria-label={t('nav.downloadCv', "Download Zyad Wael's CV")}
          >
            <FileText className="w-3.5 h-3.5 text-ink-muted" />
            <span>{t('nav.resume', 'CV')}</span>
            <ArrowUpRight className="w-3 h-3 text-ink-muted" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="touch-target p-2 rounded-md border border-border-subtle bg-surface hover:bg-elevated hover:border-border-strong text-ink-secondary hover:text-ink transition-colors"
            aria-label={t('nav.toggleTheme', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`)}
            title={t('nav.toggleTheme', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`)}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="touch-target md:hidden p-2 rounded-md border border-border-subtle bg-surface text-ink-secondary hover:text-ink transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t('nav.closeMenu', 'Close menu') : t('nav.openMenu', 'Open menu')}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <MobileNavDrawer
          navItems={navItems}
          activeSection={activeSection}
          currentLangCode={currentLangCode}
          cvUrl={CV_URL}
          onSelectLanguage={handleLanguageChange}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Navigation;
