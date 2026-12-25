import React from 'react';
import { Maximize2 } from 'lucide-react';
import { CaseStudyDeviceFrame } from '@/components/case-study/CaseStudyDeviceFrame';
import type { LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { RevealSection } from '@/components/ui/RevealSection';
import { getAssetUrl } from '@/lib/utils';

interface UfuqStoryAndFeaturesProps {
  isRtl: boolean;
  onOpenZoom: (slide: LightboxSlide) => void;
}

export const UfuqStoryAndFeatures: React.FC<UfuqStoryAndFeaturesProps> = ({ isRtl, onOpenZoom }) => {
  const quranImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-quran.webp');
  const prayerImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-prayer.webp');
  const qiblaImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-qibla.webp');

  return (
    <>
      {/* 01 · Problem & Product Solution */}
      <section id="story" className="scroll-mt-20 py-16 md:py-24 bg-white border-y border-[#E9E5D9]">
        <RevealSection className="max-w-6xl mx-auto px-5 sm:px-6 text-start">
          <div className="max-w-reading mb-12 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B5A36A] font-semibold">
              {isRtl ? 'السياق الهندسي والمنتج' : '01 · Case Study Overview'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#164A3A] tracking-tight">
              {isRtl ? 'لماذا بُني تطبيق أُفُق؟' : 'Why Ufuq was built'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <div className="pt-6 border-t border-[#E9E5D9] space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#77796F]">
                {isRtl ? 'المشكلة' : 'The Problem'}
              </div>
              <h3 className="text-xl font-bold text-[#164A3A]">
                {isRtl ? 'تطبيقات مزدحمة بالإعلانات وتشتيت الأدوات' : 'Intrusive ads and fragmented daily tools'}
              </h3>
              <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
                {isRtl
                  ? 'كثير من تطبيقات القرآن والمواقيت تعتمد على إعلانات مفاجئة وتطلب الاتصال بالإنترنت لقراءة أبسط الأذكار، ما يقطع التركيز والسكينة أثناء القراءة أو الصلاة.'
                  : 'Many Islamic utility apps interrupt daily Quran reading with ad networks, require sign-ins, or scatter prayer times, Athkar, and Qibla across inconsistent screens.'}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E9E5D9] space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B5A36A]">
                {isRtl ? 'الحل في أُفُق' : 'The Solution'}
              </div>
              <h3 className="text-xl font-bold text-[#164A3A]">
                {isRtl ? 'تجربة موحدة سريعة وتعمل دون إنترنت' : 'One unified offline-first sanctuary'}
              </h3>
              <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
                {isRtl
                  ? 'يجمع أُفُق المصحف العثماني المحفوظ محلياً، وحسابات الصلاة الفلكية، والقبلة، والمسبحة، والأذكار، وودجات الشاشة في تطبيق واحد سريع، هادئ، ومجاني بالكامل.'
                  : 'Ufuq consolidates a locally indexed Uthmani Mushaf, astronomical prayer scheduling, calibrated Qibla compass, daily Athkar, home widgets, and Cairo Radio into one calm Flutter app.'}
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 02 · Varied Product Experience Showcases */}
      <section id="features" className="scroll-mt-20 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-24">
          {/* Spread A: Featured Spotlight — Offline Uthmani Quran */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center text-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block px-2.5 py-1 rounded bg-white border border-[#E9E5D9] text-xs font-mono text-[#B5A36A] font-semibold">
                {isRtl ? 'القرآن الكريم · بدون إنترنت' : '01 · Offline Uthmani Reader'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#164A3A] tracking-tight">
                {isRtl ? 'مصحف عثماني كامل متاح في كل وقت' : 'Full 604-page Mushaf indexed cleanly in SQLite'}
              </h3>
              <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
                {isRtl
                  ? 'قراءة مريحة بالرسم العثماني مع علامات حفظ الموضع الأخير، وفهرسة محلية للسور والأجزاء تمنحك فتحاً فورياً للصفحات حتى في وضع الطيران.'
                  : 'Renders authentic Uthmani script completely offline. Last-read bookmarking and local Surah/Juz SQLite indexing deliver instant page turns even in airplane mode.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenZoom({
                    src: quranImg,
                    caption: isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Offline Uthmani Quran Reader',
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A3A] hover:text-[#B5A36A] transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isRtl ? 'تكبير شاشة المصحف' : 'Inspect Quran interface'}</span>
              </button>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <CaseStudyDeviceFrame
                src={quranImg}
                alt={isRtl ? 'شاشة القرآن الكريم' : 'Ufuq Holy Quran Screen'}
                caption={isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Offline Uthmani Quran Reader'}
                onZoom={() =>
                  onOpenZoom({
                    src: quranImg,
                    caption: isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Offline Uthmani Quran Reader',
                  })
                }
                className="w-[260px] sm:w-[285px]"
              />
            </div>
          </RevealSection>

          {/* Spread B: Paired Dual Screens — Prayer Times + Qibla Direction */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center text-start pt-14 border-t border-[#E9E5D9]">
            <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-2 gap-4 sm:gap-7 max-w-[540px] mx-auto w-full items-start">
              <CaseStudyDeviceFrame
                src={prayerImg}
                alt={isRtl ? 'شاشة مواقيت الصلاة' : 'Ufuq Prayer Times Screen'}
                caption={isRtl ? 'مواقيت الصلاة والعد التنازلي' : 'Astronomical Prayer Times'}
                onZoom={() =>
                  onOpenZoom({
                    src: prayerImg,
                    caption: isRtl ? 'مواقيت الصلاة والعد التنازلي' : 'Astronomical Prayer Times',
                  })
                }
              />
              <div className="mt-6 sm:mt-10">
                <CaseStudyDeviceFrame
                  src={qiblaImg}
                  alt={isRtl ? 'شاشة اتجاه القبلة' : 'Ufuq Qibla Compass Screen'}
                  caption={isRtl ? 'اتجاه القبلة بالبوصلة الرقمية' : 'Digital Qibla Compass'}
                  onZoom={() =>
                    onOpenZoom({
                      src: qiblaImg,
                      caption: isRtl ? 'اتجاه القبلة بالبوصلة الرقمية' : 'Digital Qibla Compass',
                    })
                  }
                />
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
              <span className="inline-block px-2.5 py-1 rounded bg-white border border-[#E9E5D9] text-xs font-mono text-[#B5A36A] font-semibold">
                {isRtl ? 'المواقيت والقبلة · حساب محلي' : '02 · Prayer Math & Qibla'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#164A3A] tracking-tight">
                {isRtl ? 'مواقيت فلكية دقيقة وبوصلة دون اتصال' : 'Astronomical timings and magnetometer compass on-device'}
              </h3>
              <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
                {isRtl
                  ? 'يعرض التطبيق جدول الصلوات الخمس مع العد التنازلي للصلاة القادمة وإقامة كل صلاة، وبوصلة قبلة تعتمد على حساسات الجهاز وتُبقي موقعك الجغرافي داخله بالكامل.'
                  : 'Displays exact daily prayers, Iqamah offsets, and the live next-prayer countdown alongside a calibrated Kaaba bearing compass. Coordinates stay strictly local.'}
              </p>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
};
