import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { CaseStudyDeviceFrame } from '@/components/case-study/CaseStudyDeviceFrame';
import type { LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { RevealSection } from '@/components/ui/RevealSection';
import { UFUQ_DHIKR_PHRASES, UFUQ_EXTRA_FEATURES } from '@/data/ufuqCaseStudy';
import { getAssetUrl } from '@/lib/utils';

interface UfuqTasbeehAndDetailsProps {
  isRtl: boolean;
  onOpenZoom: (slide: LightboxSlide) => void;
}

export const UfuqTasbeehAndDetails: React.FC<UfuqTasbeehAndDetailsProps> = ({ isRtl, onOpenZoom }) => {
  const [count, setCount] = useState(0);
  const [dhikrIdx, setDhikrIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const tasbeehImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-tasbeeh.webp');
  const athkarImg = getAssetUrl('assets/images/projects/ufuq/ufuq-screen-athkar.webp');
  const ringCount = count % 33 === 0 && count > 0 ? 33 : count % 33;

  return (
    <section id="worship" className="scroll-mt-20 py-16 md:py-24 bg-white border-y border-[#E9E5D9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-20">
        {/* Spread C: Interactive Tasbeeh Demo + Athkar Screenshots */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center text-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="inline-block px-2.5 py-1 rounded bg-[#F8F6EF] border border-[#E9E5D9] text-xs font-mono text-[#B5A36A] font-semibold">
                {isRtl ? 'المسبحة والأذكار' : '03 · Tactile Remembrance'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#164A3A] tracking-tight">
                {isRtl ? 'مسبحة لمسية وأذكار منظمة' : 'Digital Tasbeeh and daily Hisn al-Muslim Athkar'}
              </h3>
              <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
                {isRtl
                  ? 'صُممت المسبحة لتناسب الاستخدام بيد واحدة مع عداد دورات وأهداف (33 / 99 / 100)، بينما تعرض صفحة الأذكار عدد التكرار المتبقي بسلاسة.'
                  : 'Designed for comfortable single-hand use with customizable bead targets (33, 99, 100) and structured morning, evening, and post-prayer Athkar repetition cards.'}
              </p>
            </div>

            {/* Embedded Live Tasbeeh Widget */}
            <div className="p-5 rounded-2xl bg-[#164A3A] text-white space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#B5A36A]">
                  {isRtl ? 'جرّب المسبحة هنا' : 'Try the Tasbeeh Counter'}
                </span>
                <button
                  type="button"
                  onClick={() => setCount(0)}
                  className="inline-flex items-center gap-1 text-[11px] text-white/75 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isRtl ? 'تصفير' : 'Reset'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {UFUQ_DHIKR_PHRASES.map((phrase, idx) => (
                  <button
                    key={phrase.en}
                    type="button"
                    onClick={() => setDhikrIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${
                      dhikrIdx === idx
                        ? 'bg-[#B5A36A] text-[#164A3A] font-semibold'
                        : 'bg-white/10 text-white/85 hover:bg-white/15'
                    }`}
                  >
                    {isRtl ? phrase.ar : phrase.en}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15.5"
                      fill="none"
                      stroke="#B5A36A"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={false}
                      animate={{ pathLength: count === 0 ? 0 : ringCount / 33 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold tabular-nums">
                    {ringCount}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-2xl font-bold font-mono tabular-nums leading-none">
                    {count}
                    <span className="text-xs font-normal text-white/60 ms-1.5">/ 33</span>
                  </div>
                  <p className="text-xs text-white/80 mt-1 truncate">
                    {isRtl ? UFUQ_DHIKR_PHRASES[dhikrIdx].ar : UFUQ_DHIKR_PHRASES[dhikrIdx].en}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => setCount((c) => c + 1)}
                className="w-full py-2.5 rounded-xl bg-[#B5A36A] text-[#164A3A] font-bold text-xs hover:bg-[#c6b57c] transition-colors"
              >
                {isRtl ? 'تسبيح +١' : 'Tap to Count (+1)'}
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-7 max-w-[540px] mx-auto w-full items-start">
            <CaseStudyDeviceFrame
              src={tasbeehImg}
              alt={isRtl ? 'شاشة المسبحة الإلكترونية' : 'Ufuq Electronic Tasbeeh Screen'}
              caption={isRtl ? 'المسبحة الإلكترونية' : 'Tactile Digital Tasbeeh'}
              onZoom={() =>
                onOpenZoom({
                  src: tasbeehImg,
                  caption: isRtl ? 'المسبحة الإلكترونية' : 'Tactile Digital Tasbeeh',
                })
              }
            />
            <div className="mt-6 sm:mt-10">
              <CaseStudyDeviceFrame
                src={athkarImg}
                alt={isRtl ? 'شاشة الأذكار اليومية' : 'Ufuq Daily Athkar Screen'}
                caption={isRtl ? 'الأذكار اليومية' : 'Daily Athkar & Supplications'}
                onZoom={() =>
                  onOpenZoom({
                    src: athkarImg,
                    caption: isRtl ? 'الأذكار اليومية' : 'Daily Athkar & Supplications',
                  })
                }
              />
            </div>
          </div>
        </RevealSection>

        {/* Supporting Details & Radio Strip (Compact hairline items, no card overload) */}
        <RevealSection className="pt-14 border-t border-[#E9E5D9] text-start space-y-8">
          <div className="max-w-reading">
            <h3 className="text-xl sm:text-2xl font-bold text-[#164A3A]">
              {isRtl ? 'إذاعة القرآن وتفاصيل اليوم المسلم' : 'Cairo Radio & everyday supporting utilities'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {UFUQ_EXTRA_FEATURES.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.titleEn} className="pt-5 border-t border-[#E9E5D9] space-y-2">
                  <div className="flex items-center gap-2.5 text-[#164A3A]">
                    <IconComp className="w-4 h-4 text-[#B5A36A] shrink-0" />
                    <h4 className="font-bold text-sm sm:text-base">
                      {isRtl ? item.titleAr : item.titleEn}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5E6158] leading-relaxed">
                    {isRtl ? item.descAr : item.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
