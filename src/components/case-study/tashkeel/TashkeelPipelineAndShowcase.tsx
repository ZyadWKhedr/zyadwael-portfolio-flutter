import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Cpu, Maximize2, WifiOff } from 'lucide-react';
import type { LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { RevealSection } from '@/components/ui/RevealSection';
import {
  TASHKEEL_ARCHITECTURE_DECISIONS,
  TASHKEEL_PIPELINE_STAGES,
  TASHKEEL_SHOWCASE_SLIDES,
} from '@/data/tashkeelCaseStudy';

interface TashkeelPipelineAndShowcaseProps {
  isRtl: boolean;
  onOpenZoom: (slide: LightboxSlide) => void;
}

export const TashkeelPipelineAndShowcase: React.FC<TashkeelPipelineAndShowcaseProps> = ({ isRtl, onOpenZoom }) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeSlide = TASHKEEL_SHOWCASE_SLIDES[activeSlideIdx];
  const openActiveZoom = () => onOpenZoom({ src: activeSlide.image, caption: isRtl ? activeSlide.tabTitleAr : activeSlide.tabTitleEn });

  return (
    <>
      <section id="pipeline" className="scroll-mt-20 py-16 md:py-24 bg-[#16201A] text-white">
        <RevealSection className="max-w-6xl mx-auto px-5 sm:px-6 text-start space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-emerald-300">
              <Cpu className="w-3.5 h-3.5" />
              <span>{isRtl ? 'مسار الاستدلال المحلي' : '03 · On-Device Inference Pipeline'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {isRtl ? 'كيف تتحول الحروف العربية إلى نص مشكول محلياً' : 'From raw Arabic text to diacritized output without touching a server'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TASHKEEL_PIPELINE_STAGES.map((stage, idx) => (
              <div key={stage.step} className="relative p-5 rounded-2xl bg-white/[0.06] border border-white/12 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/15">{stage.step}</span>
                  {idx < TASHKEEL_PIPELINE_STAGES.length - 1 && <ArrowRight className="hidden lg:block w-4 h-4 text-white/35 rtl:rotate-180" />}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-white">{isRtl ? stage.titleAr : stage.titleEn}</h3>
                  <p className="text-xs text-stone-300 leading-relaxed">{isRtl ? stage.descAr : stage.descEn}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-white/15 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
              <WifiOff className="w-3.5 h-3.5" />
              <span>{isRtl ? 'التحديات والقرارات الهندسية' : 'Engineering Challenges & Decisions'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TASHKEEL_ARCHITECTURE_DECISIONS.map((item) => (
                <div key={item.titleEn} className="pt-5 border-t border-white/12 space-y-1.5">
                  <h4 className="font-bold text-sm sm:text-base text-white">{isRtl ? item.titleAr : item.titleEn}</h4>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">{isRtl ? item.descAr : item.descEn}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      <section id="showcase" className="scroll-mt-20 py-16 md:py-24 bg-white border-b border-[#E7E5E0]">
        <RevealSection className="max-w-6xl mx-auto px-5 sm:px-6 text-start space-y-12">
          <div className="max-w-xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E5E3A]">{isRtl ? 'تفاصيل الواجهة' : '04 · Production Interface'}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C1D1B] tracking-tight">{isRtl ? 'منتج متكامل للكتابة والبحث' : 'A complete writing tool, not just a model wrapper'}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-3 order-2 lg:order-1">
              {TASHKEEL_SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`w-full text-start p-5 rounded-2xl border transition-colors ${activeSlideIdx === idx ? 'bg-[#FBFBFA] border-[#1E5E3A]' : 'bg-white border-[#E7E5E0] hover:border-[#D6D3CB]'}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm sm:text-base font-bold text-[#1C1D1B]">{isRtl ? slide.headlineAr : slide.headlineEn}</span>
                    <span className="text-[11px] font-mono text-[#1E5E3A] shrink-0">0{idx + 1}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{isRtl ? slide.descAr : slide.descEn}</p>
                </button>
              ))}

              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSlideIdx((prev) => (prev > 0 ? prev - 1 : TASHKEEL_SHOWCASE_SLIDES.length - 1))}
                    className="p-2.5 rounded-lg border border-[#E7E5E0] bg-white hover:bg-[#F3F2EE] transition-colors"
                    aria-label="Previous screen"
                  >
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlideIdx((prev) => (prev < TASHKEEL_SHOWCASE_SLIDES.length - 1 ? prev + 1 : 0))}
                    className="p-2.5 rounded-lg border border-[#E7E5E0] bg-white hover:bg-[#F3F2EE] transition-colors"
                    aria-label="Next screen"
                  >
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>

                <button type="button" onClick={openActiveZoom} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E5E3A] hover:underline">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'تكبير الشاشة' : 'Inspect full size'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 flex justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-[300px] sm:max-w-[325px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative rounded-2xl overflow-hidden border border-[#E7E5E0] shadow-xl bg-white"
                  >
                    <img src={activeSlide.image} alt={isRtl ? activeSlide.tabTitleAr : activeSlide.tabTitleEn} width={325} height={704} className="w-full h-auto block cursor-pointer" onClick={openActiveZoom} />
                    <button type="button" onClick={openActiveZoom} aria-label="Enlarge screenshot" className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 text-white opacity-85 hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
};
