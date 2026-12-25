import React, { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Apple, ArrowDown, Cpu, Lock, Maximize2, WifiOff } from 'lucide-react';
import type { LightboxSlide } from '@/components/case-study/CaseStudyLightbox';
import { TASHKEEL_APP_STORE_URL } from '@/data/tashkeelCaseStudy';
import { getAssetUrl } from '@/lib/utils';

interface TashkeelHeroProps {
  isRtl: boolean;
  onOpenZoom: (slide: LightboxSlide) => void;
}

const ARABIC_FONT = "'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif";

export const TashkeelHero: React.FC<TashkeelHeroProps> = ({ isRtl, onOpenZoom }) => {
  const [diacritizedPreview, setDiacritizedPreview] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const foregroundY = useTransform(scrollYProgress, [0, 0.25], [0, -18]);
  const backgroundY = useTransform(scrollYProgress, [0, 0.25], [0, 12]);

  const vocalizedImg = getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-history.webp');
  const inputImg = getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-result.webp');

  return (
    <section id="hero" className="scroll-mt-20 pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 min-w-0 text-start space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E5E0] text-[11px] font-mono text-[#1E5E3A]">
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>SHAKKALA V3 · ONNX RUNTIME · 100% OFFLINE</span>
            </div>

            <div className="space-y-2">
              <h1
                className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-[#1C1D1B] tracking-tight"
                style={{ fontFamily: isRtl ? ARABIC_FONT : undefined, lineHeight: isRtl ? 1.35 : 1.14 }}
              >
                {isRtl ? 'لِلْعَرَبِيَّةِ جَمَالُهَا بِحَرَكَاتِهَا.' : 'Tashkeel: On-device Arabic diacritization.'}
              </h1>
              <p
                dir={isRtl ? 'ltr' : 'rtl'}
                className={`text-lg sm:text-2xl text-[#57534E] font-medium ${isRtl ? 'text-start' : 'text-end'}`}
                style={{ fontFamily: !isRtl ? ARABIC_FONT : undefined, lineHeight: 1.75 }}
              >
                {isRtl
                  ? 'Private, zero-network Arabic diacritization on iOS & iPadOS.'
                  : 'لِلْعَرَبِيَّةِ جَمَالُهَا بِحَرَكَاتِهَا — ذَكَاءٌ اصْطِنَاعِيٌّ مَحَلِّيٌّ دُونَ إِنْتَرْنِت.'}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E5E0] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#78716C]">
                <span>{diacritizedPreview ? 'Shakkala v3 · Vocalized' : 'Raw Input Text'}</span>
                <button
                  type="button"
                  onClick={() => setDiacritizedPreview((prev) => !prev)}
                  className="px-2.5 py-1 rounded-md bg-[#F3F2EE] hover:bg-[#E7E5E0] text-[#1E5E3A] font-semibold transition-colors"
                >
                  {diacritizedPreview
                    ? isRtl ? 'عرض بدون تشكيل' : 'Compare unvocalized'
                    : isRtl ? 'تطبيق التشكيل' : 'Apply Harakat'}
                </button>
              </div>
              <p
                dir="rtl"
                style={{ fontFamily: ARABIC_FONT }}
                className={`text-xl sm:text-2xl font-semibold text-start leading-[2] transition-colors ${
                  diacritizedPreview ? 'text-[#1E5E3A]' : 'text-[#57534E]'
                }`}
              >
                {diacritizedPreview
                  ? 'اَلْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ، وَبِهِ تَرْتَقِي الْأُمَمُ.'
                  : 'العلم نور والجهل ظلام، وبه ترتقي الأمم.'}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#E7E5E0] text-xs">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">{isRtl ? 'الدور الهندسي' : 'Role'}</div>
                <div className="font-semibold text-[#1C1D1B] mt-0.5">{isRtl ? 'مطور فلاتر وذكاء محلي' : 'Flutter & Edge-AI'}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">{isRtl ? 'المحرك' : 'Engine'}</div>
                <div className="font-semibold text-[#1C1D1B] mt-0.5">ONNX (~68.7MB)</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">{isRtl ? 'المنصة' : 'Platform'}</div>
                <div className="font-semibold text-[#1C1D1B] mt-0.5">iOS 15+ &amp; iPadOS</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={TASHKEEL_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#1E5E3A] text-white hover:bg-[#16482C] transition-colors font-semibold text-sm active:scale-[0.98]"
              >
                <Apple className="w-4 h-4 fill-current shrink-0" />
                <span>{isRtl ? 'تحميل على App Store' : 'Download on App Store'}</span>
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-[#E7E5E0] hover:border-[#D6D3CB] text-xs font-semibold text-[#1C1D1B] transition-colors"
              >
                <span>{isRtl ? 'التجربة التفاعلية' : 'Interactive Demo'}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#78716C]" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#78716C]">
              <span className="inline-flex items-center gap-1.5"><WifiOff className="w-3.5 h-3.5 text-[#1E5E3A]" />{isRtl ? 'يعمل بدون إنترنت' : '100% Offline'}</span>
              <span className="inline-flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-[#1E5E3A]" />{isRtl ? 'لا تُرسل أي نصوص للسحابة' : 'Zero Cloud Uploads'}</span>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex justify-center">
            <div className="relative w-full max-w-[330px] sm:max-w-[380px] py-4 flex justify-center lg:justify-end">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: backgroundY }}
                className={`hidden sm:block w-[225px] absolute top-10 ${isRtl ? 'right-0' : 'left-0'} rounded-2xl overflow-hidden border border-[#E7E5E0] shadow-lg opacity-90 scale-95`}
              >
                <img
                  src={inputImg}
                  alt={isRtl ? 'شاشة إدخال النصوص في تشكيل' : 'Tashkeel Editor Input Screen'}
                  width={225}
                  height={488}
                  className="w-full h-auto block cursor-pointer"
                  onClick={() => onOpenZoom({ src: inputImg, caption: isRtl ? 'مساحة الإدخال' : 'Clean Input Canvas' })}
                />
              </motion.div>

              <motion.div
                style={shouldReduceMotion ? undefined : { y: foregroundY }}
                className={`group relative z-10 w-[250px] sm:w-[275px] rounded-2xl overflow-hidden border border-[#E7E5E0] shadow-2xl bg-white ${isRtl ? 'sm:me-auto sm:ms-0' : 'sm:ms-auto sm:me-0'}`}
              >
                <img
                  src={vocalizedImg}
                  alt={isRtl ? 'النتيجة المشكولة في تطبيق تشكيل' : 'Tashkeel Vocalized Result Screen'}
                  width={275}
                  height={596}
                  className="w-full h-auto block cursor-pointer group-hover:scale-[1.015] transition-transform duration-300"
                  onClick={() => onOpenZoom({ src: vocalizedImg, caption: isRtl ? 'النتيجة المشكولة' : 'Vocalized Output' })}
                />
                <button
                  type="button"
                  onClick={() => onOpenZoom({ src: vocalizedImg, caption: isRtl ? 'النتيجة المشكولة' : 'Vocalized Output' })}
                  aria-label="Enlarge Tashkeel screenshot"
                  className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 text-white opacity-85 hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
