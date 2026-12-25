import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Sparkles } from 'lucide-react';
import { RevealSection } from '@/components/ui/RevealSection';
import { TASHKEEL_DEMO_EXAMPLES } from '@/data/tashkeelCaseStudy';

interface TashkeelStoryAndDemoProps {
  isRtl: boolean;
}

const ARABIC_FONT = "'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif";

export const TashkeelStoryAndDemo: React.FC<TashkeelStoryAndDemoProps> = ({ isRtl }) => {
  const [selectedExampleIdx, setSelectedExampleIdx] = useState(0);
  const [isVocalizedView, setIsVocalizedView] = useState(true);
  const [copiedText, setCopiedText] = useState(false);
  const [demoNonce, setDemoNonce] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const currentExample = TASHKEEL_DEMO_EXAMPLES[selectedExampleIdx];

  const handleCopy = (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    }
  };

  return (
    <>
      {/* 01 · Problem & Product Solution */}
      <section id="story" className="scroll-mt-20 py-16 md:py-24 bg-white border-y border-[#E7E5E0]">
        <RevealSection className="max-w-6xl mx-auto px-5 sm:px-6 text-start">
          <div className="max-w-reading mb-12 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#1E5E3A] font-semibold">
              {isRtl ? 'السياق الهندسي' : '01 · Case Study Overview'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C1D1B] tracking-tight">
              {isRtl ? 'لماذا تشكيل محلي دون سحابة؟' : 'Why build an offline-only diacritization engine?'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <div className="pt-6 border-t border-[#E7E5E0] space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                {isRtl ? 'المشكلة' : 'The Problem'}
              </div>
              <h3 className="text-xl font-bold text-[#1C1D1B]">
                {isRtl ? 'الاعتماد على خوادم خارجية وتأخير الشبكة' : 'Privacy leaks and forced internet dependency'}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {isRtl
                  ? 'معظم أدوات التشكيل تجبر الكتّاب والباحثين والطلاب على رفع مسوداتهم الخاصة لخوادم بعيدة وتتوقف عن العمل فور انقطاع الاتصال أو في وضع الطيران.'
                  : 'Existing Arabic diacritization utilities push unpublished drafts and study notes to remote APIs, introducing round-trip latency and requiring live internet connectivity.'}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E7E5E0] space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1E5E3A]">
                {isRtl ? 'الحل' : 'The Solution'}
              </div>
              <h3 className="text-xl font-bold text-[#1C1D1B]">
                {isRtl ? 'تشغيل Shakkala v3 محلياً داخل التطبيق' : 'Pretrained Shakkala v3 executed directly on device'}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {isRtl
                  ? 'دمجت النموذج المدرب داخل حزمة التطبيق عبر ONNX Runtime ليعمل على عتاد iPhone و iPad بخصوصية كاملة، مع استيراد ملفات .txt وسجل محفوظات محلي.'
                  : 'Bundled Shakkala v3 directly inside the iOS binary via ONNX Runtime, enabling instant offline Harakat prediction, .txt import/export, and local history with zero accounts.'}
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 02 · Interactive Typography & Vocalization Workbench */}
      <section id="demo" className="scroll-mt-20 py-16 md:py-24">
        <RevealSection className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2.5">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E5E3A]">
              {isRtl ? 'التجربة التفاعلية للنصوص' : '02 · Diacritization Clarity'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C1D1B] tracking-tight">
              {isRtl ? 'من نص مجرّد إلى نطق وإعراب دقيق' : 'See how Harakat disambiguate Arabic prose'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {TASHKEEL_DEMO_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.titleEn}
                type="button"
                onClick={() => {
                  setSelectedExampleIdx(idx);
                  setDemoNonce((n) => n + 1);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                  selectedExampleIdx === idx
                    ? 'bg-[#1E5E3A] text-white'
                    : 'bg-white border border-[#E7E5E0] text-[#78716C] hover:text-[#1C1D1B]'
                }`}
              >
                {isRtl ? ex.titleAr : ex.titleEn}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 flex-wrap pb-4 border-b border-[#E7E5E0]">
              <div className="inline-flex p-1 rounded-xl bg-[#FBFBFA] border border-[#E7E5E0] text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setIsVocalizedView(false)}
                  className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                    !isVocalizedView ? 'bg-[#1C1D1B] text-white font-semibold' : 'text-[#78716C]'
                  }`}
                >
                  {isRtl ? 'بدون تشكيل' : 'Raw Input'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsVocalizedView(true)}
                  className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                    isVocalizedView ? 'bg-[#1E5E3A] text-white font-semibold' : 'text-[#78716C]'
                  }`}
                >
                  {isRtl ? 'بالتشكيل الكامل' : 'With Harakat'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(isVocalizedView ? currentExample.diacritized : currentExample.raw)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E5E0] bg-[#FBFBFA] text-xs font-medium text-[#1C1D1B] hover:bg-[#F3F2EE] transition-colors"
              >
                {copiedText ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E5E3A]" />
                    <span className="text-[#1E5E3A]">{isRtl ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#78716C]" />
                    <span>{isRtl ? 'نسخ النص' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="min-h-[150px] flex flex-col items-center justify-center p-5 sm:p-7 bg-[#FBFBFA] rounded-xl border border-[#E7E5E0] gap-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${selectedExampleIdx}-${isVocalizedView ? 'voc' : 'raw'}-${demoNonce}`}
                  dir="rtl"
                  style={{ fontFamily: ARABIC_FONT }}
                  className={`text-xl sm:text-2xl md:text-3xl text-center leading-[2.2] flex flex-wrap justify-center gap-x-2.5 ${
                    isVocalizedView ? 'text-[#1E5E3A] font-semibold' : 'text-[#57534E]'
                  }`}
                >
                  {(isVocalizedView ? currentExample.diacritized : currentExample.raw)
                    .split(' ')
                    .map((word, wIdx) => (
                      <motion.span
                        key={`${wIdx}-${word}`}
                        initial={shouldReduceMotion || demoNonce === 0 ? false : { opacity: 0, y: isVocalizedView ? 6 : 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: shouldReduceMotion || demoNonce === 0 ? 0 : wIdx * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                </motion.p>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => {
                  setIsVocalizedView(true);
                  setDemoNonce((n) => n + 1);
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#1E5E3A] hover:underline"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isRtl ? 'إعادة عرض التشكيل' : 'Replay sequence'}</span>
              </button>
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
};
