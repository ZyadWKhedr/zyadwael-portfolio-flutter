import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Apple, ChevronDown } from 'lucide-react';
import { RevealSection } from '@/components/ui/RevealSection';
import { TASHKEEL_APP_STORE_URL, TASHKEEL_FAQS } from '@/data/tashkeelCaseStudy';
import { getAssetUrl } from '@/lib/utils';

interface TashkeelFaqAndCtaProps {
  isRtl: boolean;
}

export const TashkeelFaqAndCta: React.FC<TashkeelFaqAndCtaProps> = ({ isRtl }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* 05 · Technical FAQ */}
      <section id="faq" className="scroll-mt-20 py-16 md:py-24 border-b border-[#E7E5E0]">
        <RevealSection className="max-w-3xl mx-auto px-5 sm:px-6 text-start space-y-8">
          <div className="space-y-2 text-center">
            <span className="text-xs font-mono uppercase tracking-wider text-[#1E5E3A] font-semibold">
              {isRtl ? 'الأسئلة الشائعة' : '05 · Technical FAQ'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C1D1B] tracking-tight">
              {isRtl ? 'تفاصيل التشغيل والخصوصية' : 'Everything about offline execution'}
            </h2>
          </div>

          <div className="space-y-3">
            {TASHKEEL_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.questionEn}
                  className="rounded-2xl border border-[#E7E5E0] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#1C1D1B] hover:text-[#1E5E3A] transition-colors"
                  >
                    <span>{isRtl ? faq.questionAr : faq.questionEn}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#78716C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1E5E3A]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-3 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#F3F2EE]">
                          {isRtl ? faq.answerAr : faq.answerEn}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* 06 · App Store Conclusion */}
      <section className="py-16 md:py-24 bg-white">
        <RevealSection className="max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#E7E5E0] bg-white p-1 mx-auto">
            <img
              src={getAssetUrl('assets/images/projects/tashkeel/tashkeel-icon.webp')}
              alt="Tashkeel App Icon"
              width={64}
              height={64}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C1D1B] tracking-tight">
              {isRtl ? 'جرّب تَشْكِيل على iPhone و iPad' : 'Get Tashkeel on the App Store'}
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {isRtl
                ? 'مجاني بدون اشتراكات أو إعلانات، مع معالجة محلية بالكامل.'
                : 'Free on iOS 15.0 or later with zero ads, zero accounts, and full offline privacy.'}
            </p>
          </div>

          <div className="flex justify-center">
            <a
              href={TASHKEEL_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1E5E3A] text-white hover:bg-[#16482C] font-semibold text-sm transition-colors"
            >
              <Apple className="w-5 h-5 fill-current" />
              <span>Apple App Store</span>
            </a>
          </div>

          <div className="pt-2 text-[11px] font-mono text-[#78716C] flex flex-wrap items-center justify-center gap-3">
            <span>BUNDLE: com.ziad.tashkeel</span>
            <span aria-hidden="true">·</span>
            <span>ID: 6827159466</span>
            <span aria-hidden="true">·</span>
            <span>ONNX RUNTIME</span>
          </div>
        </RevealSection>
      </section>
    </>
  );
};
