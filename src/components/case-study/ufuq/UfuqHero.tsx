import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Check } from 'lucide-react';
import { CaseStudyDeviceFrame } from '@/components/case-study/CaseStudyDeviceFrame';
import type { LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { UFUQ_APP_STORE_URL, UFUQ_PLAY_STORE_URL } from '@/data/ufuqCaseStudy';
import { getAssetUrl } from '@/lib/utils';

interface UfuqHeroProps {
  isRtl: boolean;
  onOpenZoom: (slide: LightboxSlide) => void;
}

export const UfuqHero: React.FC<UfuqHeroProps> = ({ isRtl, onOpenZoom }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const foregroundY = useTransform(scrollYProgress, [0, 0.25], [0, -18]);
  const backgroundY = useTransform(scrollYProgress, [0, 0.25], [0, 14]);

  const homeImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-home.webp');
  const quranImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-quran.webp');

  return (
    <section id="hero" className="scroll-mt-20 pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Narrative & Identity (7 cols) */}
          <div className="lg:col-span-7 min-w-0 text-start space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E5D9] text-[11px] font-mono text-[#164A3A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B5A36A]" aria-hidden="true" />
              <span>FLUTTER · DART · SQLITE · iOS &amp; ANDROID</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-bold text-[#164A3A] leading-[1.15] tracking-tight">
                {isRtl
                  ? 'أُفُق: رفيقك الهادئ للقرآن والصلاة والذكر دون إعلانات.'
                  : 'Ufuq: A calm companion for Quran reading, prayer times, and daily remembrance.'}
              </h1>
              <p className="text-base sm:text-lg text-[#5E6158] leading-relaxed max-w-2xl">
                {isRtl
                  ? 'تطبيق إسلامي شامل يعمل دون إنترنت في أساسياته — يجمع المصحف بالرسم العثماني، المواقيت الفلكية، القبلة، المسبحة، الأذكار، وإذاعة القاهرة في واجهة هادئة واحدة.'
                  : 'Designed and engineered in Flutter to replace ad-cluttered utility apps with an offline-first experience uniting the Uthmani Mushaf, solar prayer times, Qibla compass, Tasbeeh, Athkar, and live Cairo Quran Radio.'}
              </p>
            </div>

            {/* Concise Engineer Contribution Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#E9E5D9] text-xs">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#77796F]">
                  {isRtl ? 'الدور الهندسي' : 'Role'}
                </div>
                <div className="font-semibold text-[#164A3A] mt-0.5">
                  {isRtl ? 'مهندس فلاتر (بناء متكامل)' : 'Flutter Engineer (End-to-End)'}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#77796F]">
                  {isRtl ? 'المنصات' : 'Platforms'}
                </div>
                <div className="font-semibold text-[#164A3A] mt-0.5">iOS &amp; Android</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#77796F]">
                  {isRtl ? 'البنية' : 'Core Architecture'}
                </div>
                <div className="font-semibold text-[#164A3A] mt-0.5">SQLite · Widgets · GPS</div>
              </div>
            </div>

            {/* Store CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={UFUQ_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#164A3A] text-white hover:bg-[#11382C] transition-colors shadow-sm active:scale-[0.98]"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.66-.82 1.11-1.96.99-3.1-.96.04-2.12.64-2.8 1.44-.6.69-1.12 1.83-.98 2.95 1.08.08 2.15-.55 2.79-1.29z" />
                </svg>
                <span className="text-sm font-semibold">App Store</span>
              </a>

              <a
                href={UFUQ_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-[#E9E5D9] text-[#164A3A] hover:border-[#B5A36A] transition-colors active:scale-[0.98]"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.996 1.996 0 0 1-.61-1.446V3.26c0-.555.225-1.057.61-1.446zM15.207 13.414l2.586 2.586-11.83 6.83 9.244-9.416zm0-2.828L5.963 1.17l11.83 6.83-2.586 2.586zm1.414 1.414l3.182 1.837c.87.502.87 1.324 0 1.826l-3.182 1.837-2.122-2.75 2.122-2.75z" />
                </svg>
                <span className="text-sm font-semibold">Google Play</span>
              </a>

              <a
                href="#story"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#5E6158] hover:text-[#164A3A] transition-colors"
              >
                <span>{isRtl ? 'اقرأ دراسة الحالة' : 'Read Case Study'}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#77796F]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#B5A36A]" />
                {isRtl ? 'بدون إعلانات' : 'Zero Ads'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#B5A36A]" />
                {isRtl ? 'مصحف بدون إنترنت' : 'Offline Quran & Prayer Math'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#B5A36A]" />
                {isRtl ? 'موقعك يبقى على جهازك' : 'On-Device Location Only'}
              </span>
            </div>
          </div>

          {/* Layered Dual-Device Visual Presentation (5 cols) */}
          <div className="lg:col-span-5 min-w-0 flex justify-center">
            <div className="relative w-full max-w-[330px] sm:max-w-[380px] py-4 flex justify-center lg:justify-end">
              {/* Secondary depth device screen peeking subtly behind */}
              <motion.div
                style={shouldReduceMotion ? undefined : { y: backgroundY }}
                className={`hidden sm:block w-[220px] absolute top-12 ${
                  isRtl ? 'right-0' : 'left-0'
                } opacity-90 scale-95`}
              >
                <CaseStudyDeviceFrame
                  src={quranImg}
                  alt={isRtl ? 'شاشة القرآن الكريم في أُفُق' : 'Ufuq Offline Quran Screen'}
                  caption={isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Ufuq Uthmani Mushaf'}
                  onZoom={() =>
                    onOpenZoom({
                      src: quranImg,
                      caption: isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Offline Uthmani Quran Reader',
                    })
                  }
                />
              </motion.div>

              {/* Primary foreground home dashboard frame */}
              <motion.div
                style={shouldReduceMotion ? undefined : { y: foregroundY }}
                className={`relative z-10 w-[250px] sm:w-[270px] ${
                  isRtl ? 'sm:me-auto sm:ms-0' : 'sm:ms-auto sm:me-0'
                }`}
              >
                <CaseStudyDeviceFrame
                  src={homeImg}
                  alt={isRtl ? 'الشاشة الرئيسية لتطبيق أُفُق' : 'Ufuq App Home Dashboard'}
                  caption={isRtl ? 'الشاشة الرئيسية لتطبيق أُفُق' : 'Ufuq Home Dashboard'}
                  priority
                  onZoom={() =>
                    onOpenZoom({
                      src: homeImg,
                      caption: isRtl ? 'الشاشة الرئيسية لتطبيق أُفُق' : 'Ufuq Home Dashboard',
                    })
                  }
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
