import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ufuqIcon from '@/assets/ufuq-icon.png';
import { CaseStudyHeader } from '@/components/case-study/CaseStudyHeader';
import { CaseStudyFooter } from '@/components/case-study/CaseStudyFooter';
import { CaseStudyLightbox, type LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { UfuqHero } from '@/components/case-study/ufuq/UfuqHero';
import { UfuqStoryAndFeatures } from '@/components/case-study/ufuq/UfuqStoryAndFeatures';
import { UfuqTasbeehAndDetails } from '@/components/case-study/ufuq/UfuqTasbeehAndDetails';
import { UfuqEngineeringAndCta } from '@/components/case-study/ufuq/UfuqEngineeringAndCta';
import { UfuqPrivacyModal } from '@/components/case-study/ufuq/UfuqModals';
import { getUfuqModalSlides, UFUQ_APP_STORE_URL, UFUQ_SECTIONS } from '@/data/ufuqCaseStudy';

export const UfuqLanding: React.FC = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState<'ar' | 'en'>(() => (i18n.language === 'ar' ? 'ar' : 'en'));
  const [activeSlide, setActiveSlide] = useState<LightboxSlide | null>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const isRtl = lang === 'ar';
  const slides = useMemo(() => getUfuqModalSlides(isRtl), [isRtl]);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F8F6EF] text-[#292D27] selection:bg-[#B5A36A]/30 selection:text-[#164A3A]"
      style={{
        fontFamily: isRtl
          ? "'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif"
          : "'Inter', system-ui, sans-serif",
      }}
    >
      <CaseStudyHeader
        isRtl={isRtl}
        appName={isRtl ? 'أُفُق' : 'Ufuq'}
        subtitle={isRtl ? 'رفيق المسلم اليومي' : 'Islamic Companion'}
        iconPath={ufuqIcon}
        sections={UFUQ_SECTIONS}
        onToggleLanguage={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        ctaHref={UFUQ_APP_STORE_URL}
        ctaLabel={isRtl ? 'App Store' : 'Get Ufuq'}
        theme="ufuq"
      />

      <main>
        <UfuqHero isRtl={isRtl} onOpenZoom={setActiveSlide} />
        <UfuqStoryAndFeatures isRtl={isRtl} onOpenZoom={setActiveSlide} />
        <UfuqTasbeehAndDetails isRtl={isRtl} onOpenZoom={setActiveSlide} />
        <UfuqEngineeringAndCta isRtl={isRtl} onOpenPrivacy={() => setShowPrivacyModal(true)} />
      </main>

      <CaseStudyFooter
        isRtl={isRtl}
        appName={isRtl ? 'أُفُق' : 'Ufuq'}
        tagline={isRtl ? 'القرآن الكريم، مواقيت الصلاة والأذكار بدون إعلانات' : 'Offline Uthmani Quran, Prayer Times & Daily Athkar'}
        theme="ufuq"
        nextCaseStudy={{
          to: '/tashkeel/',
          labelEn: 'Tashkeel — On-Device Arabic Diacritization',
          labelAr: 'تَشْكِيل — تشكيل النصوص العربية بالذكاء الاصطناعي المحلي',
          subEn: 'Explore Shakkala v3 via ONNX Runtime on iOS & iPadOS',
          subAr: 'استكشف تشغيل Shakkala v3 محلياً عبر ONNX Runtime',
        }}
        extraLinks={
          <>
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-[#164A3A] transition-colors"
            >
              {isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </button>
            <a
              href="mailto:ziad.w.khedr@gmail.com?subject=Ufuq%20App%20Support"
              className="hover:text-[#164A3A] transition-colors"
            >
              {isRtl ? 'الدعم' : 'Support'}
            </a>
          </>
        }
      />

      <CaseStudyLightbox
        slides={slides}
        activeSlide={activeSlide}
        onClose={() => setActiveSlide(null)}
        onSelect={setActiveSlide}
        captionClassName="text-[#164A3A]"
      />

      <UfuqPrivacyModal
        open={showPrivacyModal}
        isRtl={isRtl}
        onClose={() => setShowPrivacyModal(false)}
      />
    </div>
  );
};

export default UfuqLanding;
