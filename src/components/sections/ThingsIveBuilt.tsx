import React, { useState } from 'react';
import {
  Terminal,
  Copy,
  Check,
  ExternalLink,
  Cpu,
  ArrowUpRight,
  Code2,
  Layers,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '@/lib/utils';
import { scrollReveal } from '@/lib/animations';
import LiquidNavbarInteractive from '@/components/showcase/LiquidNavbarInteractive';

export const ThingsIveBuilt: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  const [copiedBoa, setCopiedBoa] = useState(false);
  const [isTashkeelVocalized, setIsTashkeelVocalized] = useState(true);

  const copyBoaInstall = () => {
    navigator.clipboard.writeText('go install github.com/ZyadWKhedr/Boa@latest');
    setCopiedBoa(true);
    setTimeout(() => setCopiedBoa(false), 2000);
  };

  return (
    <section id="projects" className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle bg-surface/30">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        {/* Section Header */}
        <motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-reading mb-14 md:mb-18 text-start"
        >
          <div className="type-overline text-accent font-mono mb-2.5">
            {t('thingsIveBuilt.eyebrow', isRtl ? 'منتجات مستقلة ومفتوحة المصدر' : 'INDEPENDENT PRODUCTS & OPEN SOURCE')}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
            {t('thingsIveBuilt.title', isRtl ? 'مشاريع وأدوات بنيتها' : "Things I've built")}
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {t(
              'thingsIveBuilt.subtitle',
              isRtl
                ? 'تطبيقات مستقلة وأدوات مفتوحة المصدر طوّرتها لحل مشكلات عملية.'
                : 'Independent apps and open-source tools built to solve practical problems.'
            )}
          </p>
        </motion.div>

        <div className="space-y-12 md:space-y-16">
          {/* ========================================================================= */}
          {/* 01 · TASHKEEL: ON-DEVICE ARABIC DIACRITIZATION APP */}
          {/* ========================================================================= */}
          <motion.div
            variants={scrollReveal}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-10 shadow-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Description & App Details (6 cols) */}
              <div className="lg:col-span-6 space-y-4 text-start">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <Cpu className="w-4 h-4" />
                  <span>
                    {isRtl
                      ? 'تطبيق iOS · معالجة محلية على الجهاز'
                      : 'IOS APP · ON-DEVICE PROCESSING'}
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl overflow-hidden bg-surface border border-border p-1 shrink-0">
                    <img
                      src={getAssetUrl('assets/images/projects/tashkeel/tashkeel-icon.webp')}
                      alt={isRtl ? 'أيقونة تطبيق تشكيل' : 'Tashkeel icon'}
                      width={44}
                      height={44}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink">
                      {isRtl ? 'تَشْكِيل — Tashkeel' : 'Tashkeel — تَشْكِيل'}
                    </h3>
                    <span className="text-xs font-mono text-ink-muted">
                      {isRtl ? 'متاح على App Store لأجهزة iPhone وiPad' : 'Available on iOS & iPadOS'}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {isRtl
                    ? 'تطبيق iOS لتشكيل النصوص العربية تلقائياً دون اتصال بالإنترنت. يعتمد على نموذج Shakkala v3 عبر ONNX Runtime محلياً على جهازك، دون رفع أي نصوص إلى خوادم خارجية.'
                    : 'An iOS app that adds Arabic diacritics (Harakat) to unvocalized text completely offline. Runs the pretrained Shakkala v3 model locally via ONNX Runtime so your text never leaves your device.'}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-ink-secondary">
                  <div className="p-3 rounded-lg bg-elevated border border-border-subtle">
                    <span className="text-ink font-semibold block mb-0.5">
                      {isRtl ? 'نموذج Shakkala v3' : 'Shakkala v3 ONNX'}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {isRtl ? 'تشغيل محلي على الجهاز' : 'On-device inference'}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-elevated border border-border-subtle">
                    <span className="text-ink font-semibold block mb-0.5">
                      {isRtl ? 'دون إنترنت 100%' : '100% Offline'}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {isRtl ? 'لا تُرفع نصوصك لأي خادم' : 'No text uploaded'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {['Flutter', 'Dart', 'ONNX Runtime', 'Shakkala v3'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface border border-border-subtle text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/tashkeel/"
                    className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
                  >
                    <span>{isRtl ? 'زيارة صفحة التطبيق' : 'View Product Page'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href="https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-border bg-surface text-ink hover:border-accent transition-all"
                  >
                    <span>App Store</span>
                    <ExternalLink className="w-3 h-3 text-ink-muted" />
                  </a>
                </div>
              </div>

              {/* Right Column: Live Before/After Diacritization Demonstration (6 cols) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-xl border border-border bg-elevated p-5 sm:p-6 text-start space-y-4">
                  <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                    <span className="text-xs font-mono font-semibold text-accent uppercase tracking-wider">
                      {isRtl ? 'معاينة التشكيل' : 'Before & After'}
                    </span>
                    <div className="inline-flex p-0.5 rounded-lg bg-surface border border-border text-[11px] font-mono">
                      <button
                        type="button"
                        onClick={() => setIsTashkeelVocalized(false)}
                        className={`px-2.5 py-1 rounded transition-colors ${
                          !isTashkeelVocalized
                            ? 'bg-ink text-canvas font-semibold'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {isRtl ? 'قبل' : 'Raw'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsTashkeelVocalized(true)}
                        className={`px-2.5 py-1 rounded transition-colors ${
                          isTashkeelVocalized
                            ? 'bg-accent text-accent-fg font-semibold'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {isRtl ? 'بعد' : 'Vocalized'}
                      </button>
                    </div>
                  </div>

                  {/* Display Area */}
                  <div className="min-h-[100px] flex items-center justify-center p-4 rounded-lg bg-surface border border-border-subtle">
                    <p
                      dir="rtl"
                      className={`text-xl sm:text-2xl font-serif text-center leading-[2] transition-colors duration-200 ${
                        isTashkeelVocalized ? 'text-accent font-bold' : 'text-ink-secondary'
                      }`}
                    >
                      {isTashkeelVocalized
                        ? 'ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ صَبَاحًا بِنَشَاطٍ'
                        : 'ذهب الطالب الى المدرسة صباحا بنشاط'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted pt-1">
                    <span>
                      {isTashkeelVocalized
                        ? isRtl
                          ? 'نص مشكول بالكامل'
                          : 'Vocalized Arabic text'
                        : isRtl
                          ? 'نص بدون تشكيل'
                          : 'Unvocalized Arabic text'}
                    </span>
                    <span>{isRtl ? 'معالجة محلية على الجهاز' : 'Processed locally'}</span>
                  </div>
                </div>

                {/* Real App Screenshot Thumbnail Preview */}
                <div className="relative rounded-xl border border-border overflow-hidden aspect-[16/7] bg-black">
                  <img
                    src={getAssetUrl('assets/images/projects/tashkeel/tashkeel-preview.webp')}
                    alt={isRtl ? 'لقطة شاشة من تطبيق تشكيل' : 'Tashkeel App Output Preview'}
                    width={500}
                    height={218}
                    className="w-full h-full object-cover object-top filter contrast-[1.03]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 02 & 03 · COMPACT OPEN SOURCE TOOLS: LIQUID NAVBAR & BOA */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Liquid Navbar (7 cols) */}
            <motion.div
              variants={scrollReveal}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="lg:col-span-7 rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6 text-start"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <Layers className="w-4 h-4" />
                  <span>{isRtl ? 'حزمة فلاتر · PUB.DEV' : 'FLUTTER PACKAGE · PUB.DEV'}</span>
                </div>

                <h3 className="text-2xl font-bold font-display text-ink">
                  Liquid Navbar
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {isRtl
                    ? 'حزمة فلاتر مفتوحة المصدر منشورة على pub.dev لشريط تنقل عائم بحركة سلسة مبنية بـ CustomPainter ومنحنيات Bezier دون مكتبات خارجية.'
                    : 'An open-source Flutter navigation bar package published on pub.dev, built with CustomPainter and Bezier curves with zero external animation dependencies.'}
                </p>

                {/* Contained Interactive Preview */}
                <div className="rounded-xl border border-border bg-elevated p-4 sm:p-5 text-center space-y-2 overflow-hidden">
                  <div className="py-3 flex justify-center">
                    <LiquidNavbarInteractive />
                  </div>
                  <p className="text-[11px] font-mono text-ink-muted">
                    {isRtl
                      ? 'اضغط على أي تبويب لتجربة حركة النابض.'
                      : 'Tap a tab to see the spring animation.'}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://pub.dev/packages/liquid_navbar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
                >
                  <span>{isRtl ? 'عرض على pub.dev' : 'View on pub.dev'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/ZyadWKhedr/Liquid_NavBar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-border bg-surface text-ink hover:border-accent transition-all"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>

            {/* Boa — Compact Open Source CLI Card (5 cols) */}
            <motion.div
              variants={scrollReveal}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="lg:col-span-5 rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6 text-start"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <Terminal className="w-4 h-4" />
                  <span>{isRtl ? 'أداة سطر أوامر بلغة Go' : 'OPEN SOURCE · GO CLI'}</span>
                </div>

                <h3 className="text-2xl font-bold font-display text-ink">
                  Boa
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed">
                  {isRtl
                    ? 'أداة سطر أوامر مفتوحة المصدر بلغة Go لضغط الملفات وفك ضغطها (Zstandard وDEFLATE)، واستعراض الأرشيف دون فك الضغط، مع حماية من ثغرات Zip-Slip.'
                    : 'An open-source Go command-line tool for compressing and inspecting archives (Zstandard and DEFLATE) without extracting them, with built-in Zip-Slip path protection.'}
                </p>

                <div className="p-3.5 rounded-xl bg-elevated border border-border-subtle font-mono text-xs text-ink-secondary space-y-2" dir="ltr">
                  <div className="text-[11px] text-ink-muted">
                    {isRtl ? 'أمر التثبيت' : 'Install via Go'}
                  </div>
                  <code className="block text-ink break-all text-[11px]">
                    go install github.com/ZyadWKhedr/Boa@latest
                  </code>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {['Go', 'Zstandard', 'DEFLATE', 'CLI'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface border border-border-subtle text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/ZyadWKhedr/Boa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'الكود على GitHub' : 'GitHub'}</span>
                </a>

                <button
                  type="button"
                  onClick={copyBoaInstall}
                  className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded-lg border border-border bg-surface text-ink hover:border-accent transition-all"
                >
                  {copiedBoa ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">{isRtl ? 'تم النسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-ink-muted" />
                      <span>{isRtl ? 'نسخ أمر التثبيت' : 'Copy install'}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThingsIveBuilt;
