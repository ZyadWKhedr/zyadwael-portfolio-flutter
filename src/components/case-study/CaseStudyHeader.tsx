import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Menu, X } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';

export interface NavSectionItem {
  id: string;
  labelEn: string;
  labelAr: string;
}

interface CaseStudyHeaderProps {
  isRtl: boolean;
  appName: string;
  subtitle: string;
  iconPath: string;
  sections: NavSectionItem[];
  onToggleLanguage: () => void;
  ctaHref: string;
  ctaLabel: string;
  theme: 'ufuq' | 'tashkeel';
}

export const CaseStudyHeader: React.FC<CaseStudyHeaderProps> = ({
  isRtl,
  appName,
  subtitle,
  iconPath,
  sections,
  onToggleLanguage,
  ctaHref,
  ctaLabel,
  theme,
}) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isUfuq = theme === 'ufuq';
  const accentText = isUfuq ? 'text-[#164A3A]' : 'text-[#1E5E3A]';
  const accentBg = isUfuq ? 'bg-[#164A3A] hover:bg-[#11382C]' : 'bg-[#1E5E3A] hover:bg-[#16482C]';
  const headerSurface = isUfuq ? 'bg-[#F8F6EF]/92 border-[#E9E5D9]' : 'bg-[#FBFBFA]/92 border-[#E7E5E0]';
  const resolvedIcon = iconPath.startsWith('http') || iconPath.startsWith('data:') || iconPath.startsWith('/') ? iconPath : getAssetUrl(iconPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const elements = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-shadow duration-200 ${headerSurface} ${scrolled ? 'shadow-xs' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
          <Link
            to="/#work"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium shrink-0 transition-colors ${isUfuq ? 'border-[#E9E5D9] bg-white text-[#292D27] hover:border-[#B5A36A]' : 'border-[#E7E5E0] bg-white text-[#1C1D1B] hover:border-[#D6D3CB]'}`}
            aria-label={isRtl ? 'العودة إلى المشاريع' : 'Back to portfolio projects'}
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span className="hidden sm:inline">{isRtl ? 'المشاريع' : 'Projects'}</span>
          </Link>

          <a href="#hero" className="flex items-center gap-2.5 min-w-0 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden bg-white border border-black/10 p-0.5 shrink-0">
              <img src={resolvedIcon} alt={`${appName} icon`} width={36} height={36} className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="text-start min-w-0">
              <span className={`font-bold text-sm sm:text-base tracking-tight block leading-none truncate ${accentText}`}>{appName}</span>
              <span className="text-[10.5px] opacity-65 block mt-0.5 leading-none truncate">{subtitle}</span>
            </div>
          </a>
        </div>

        <nav aria-label="Case study sections" className="hidden lg:flex items-center gap-1">
          {sections.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? isUfuq ? 'bg-white text-[#164A3A] font-semibold shadow-2xs border border-[#E9E5D9]' : 'bg-white text-[#1E5E3A] font-semibold shadow-2xs border border-[#E7E5E0]'
                    : 'text-black/60 hover:text-black/90'
                }`}
              >
                {isRtl ? sec.labelAr : sec.labelEn}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border bg-white hover:bg-black/[0.03] transition-colors ${isUfuq ? 'border-[#E9E5D9] text-[#164A3A]' : 'border-[#E7E5E0] text-[#1C1D1B]'}`}
            aria-label={isRtl ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className={`w-3.5 h-3.5 ${isUfuq ? 'text-[#B5A36A]' : 'text-[#1E5E3A]'}`} />
            <span className="font-mono">{isRtl ? 'EN' : 'عربي'}</span>
          </button>

          <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white transition-colors ${accentBg}`}>
            <span>{ctaLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-black/10 bg-white text-black/80"
            aria-label="Toggle section menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={`lg:hidden border-t px-4 py-3 ${headerSurface}`}>
          <nav className="flex flex-wrap gap-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-lg text-xs font-medium min-h-[38px] inline-flex items-center ${
                  activeId === sec.id
                    ? isUfuq ? 'bg-[#164A3A] text-white' : 'bg-[#1E5E3A] text-white'
                    : 'bg-white border border-black/10 text-black/75'
                }`}
              >
                {isRtl ? sec.labelAr : sec.labelEn}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
