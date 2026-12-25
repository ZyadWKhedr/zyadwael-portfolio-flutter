import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CaseStudyHeader } from '@/components/case-study/CaseStudyHeader';
import { CaseStudyFooter } from '@/components/case-study/CaseStudyFooter';
import { CaseStudyLightbox, type LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { TashkeelHero } from '@/components/case-study/tashkeel/TashkeelHero';
import { TashkeelStoryAndDemo } from '@/components/case-study/tashkeel/TashkeelStoryAndDemo';
import { TashkeelPipelineAndShowcase } from '@/components/case-study/tashkeel/TashkeelPipelineAndShowcase';
import { TashkeelFaqAndCta } from '@/components/case-study/tashkeel/TashkeelFaqAndCta';
import {
  TASHKEEL_APP_STORE_URL,
  TASHKEEL_SECTIONS,
  TASHKEEL_SHOWCASE_SLIDES,
} from '@/data/tashkeelCaseStudy';

export const TashkeelLanding: React.FC = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState<'ar' | 'en'>(() => (i18n.language === 'ar' ? 'ar' : 'en'));
  const [activeSlide, setActiveSlide] = useState<LightboxSlide | null>(null);

  const isRtl = lang === 'ar';
  const lightboxSlides = useMemo<LightboxSlide[]>(
    () =>
      TASHKEEL_SHOWCASE_SLIDES.map((s) => ({
        src: s.image,
        caption: isRtl ? s.tabTitleAr : s.tabTitleEn,
      })),
    [isRtl]
  );

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#FBFBFA] text-[#1C1D1B] font-sans antialiased selection:bg-[#1E5E3A] selection:text-white"
    >
      <CaseStudyHeader
        isRtl={isRtl}
        appName={isRtl ? 'تَشْكِيل' : 'Tashkeel'}
        subtitle={isRtl ? 'تشكيل بالذكاء المحلي' : 'On-Device Arabic AI'}
        iconPath="assets/images/projects/tashkeel/tashkeel-icon.webp"
        sections={TASHKEEL_SECTIONS}
        onToggleLanguage={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        ctaHref={TASHKEEL_APP_STORE_URL}
        ctaLabel="App Store"
        theme="tashkeel"
      />

      <main>
        <TashkeelHero isRtl={isRtl} onOpenZoom={setActiveSlide} />
        <TashkeelStoryAndDemo isRtl={isRtl} />
        <TashkeelPipelineAndShowcase isRtl={isRtl} onOpenZoom={setActiveSlide} />
        <TashkeelFaqAndCta isRtl={isRtl} />
      </main>

      <CaseStudyFooter
        isRtl={isRtl}
        appName={isRtl ? 'تَشْكِيل' : 'Tashkeel'}
        tagline={
          isRtl
            ? 'تشكيل النصوص العربية بالذكاء الاصطناعي المحلي'
            : 'Offline on-device Arabic diacritization for iOS & iPadOS'
        }
        theme="tashkeel"
        nextCaseStudy={{
          to: '/ufuq/',
          labelEn: 'Ufuq — Serene Islamic Companion',
          labelAr: 'أُفُق — رفيق المسلم اليومي دون إعلانات',
          subEn: 'Explore offline SQLite Mushaf, solar prayer math & widgets',
          subAr: 'استكشف المصحف العثماني دون إنترنت وحسابات المواقيت',
        }}
        extraLinks={
          <a
            href={TASHKEEL_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1C1D1B] transition-colors"
          >
            App Store
          </a>
        }
      />

      <CaseStudyLightbox
        slides={lightboxSlides}
        activeSlide={activeSlide}
        onClose={() => setActiveSlide(null)}
        onSelect={setActiveSlide}
        captionClassName="text-[#1C1D1B]"
      />
    </div>
  );
};

export default TashkeelLanding;
