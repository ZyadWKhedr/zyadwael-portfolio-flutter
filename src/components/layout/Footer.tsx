import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/ZyadWKhedr',
    icon: Github,
    label: 'GitHub profile',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/zyad-wael-a9035a275/',
    icon: Linkedin,
    label: 'LinkedIn profile',
  },
  {
    name: 'Medium',
    url: 'https://medium.com/@ziad.w.khedr',
    icon: ({ className }: { className?: string }) => (
      <svg viewBox="0 0 24 24" className={`${className ?? 'w-3.5 h-3.5'} fill-current shrink-0`} aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
      </svg>
    ),
    label: 'Medium publication',
  },
];

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const navLinks = [
    { label: t('nav.work', 'Work'), href: '#work' },
    { label: t('nav.projects', 'Projects'), href: '#projects' },
    { label: t('nav.writing', 'Writing'), href: '#writing' },
    { label: t('nav.about', 'About'), href: '#about' },
    { label: t('nav.skills', 'Skills'), href: '#skills' },
    { label: t('nav.contact', 'Contact'), href: '#contact' },
  ];

  return (
    <footer className="pt-8 pb-20 md:py-10 bg-canvas border-t border-border-subtle transition-colors duration-200">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        {/* Top Row: Copyright (left/start) + Text Nav Links (right/end) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="font-sans">
            © {new Date().getFullYear()} {isRtl ? 'زياد وائل' : 'Zyad Wael'}
          </span>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
            aria-label={isRtl ? 'روابط التذييل' : 'Footer navigation'}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Centered Second Row: Compact Icon + Text Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
