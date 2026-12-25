import React from 'react';
import { ArrowUpRight, Code2, Layers, Terminal } from 'lucide-react';
import { RevealSection } from '@/components/ui/RevealSection';

interface OpenSourceBlockProps {
  isRtl: boolean;
}

export const OpenSourceBlock: React.FC<OpenSourceBlockProps> = ({ isRtl }) => {
  return (
    <div id="open-source" className="mt-20 md:mt-24 pt-14 md:pt-16 border-t border-border-subtle">
      <RevealSection className="max-w-reading mb-10 text-start">
        <div className="type-overline text-ink-muted font-mono mb-2">
          {isRtl ? 'مفتوح المصدر' : 'OPEN SOURCE'}
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink tracking-tight">
          {isRtl ? 'حزم وأدوات مفتوحة المصدر' : 'Packages & CLI tools'}
        </h3>
      </RevealSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {/* Liquid Navbar */}
        <RevealSection className="pt-5 border-t border-border-subtle flex flex-col justify-between space-y-5 text-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              <Layers className="w-3.5 h-3.5" />
              <span>{isRtl ? 'حزمة فلاتر · pub.dev' : 'Flutter Package · pub.dev'}</span>
            </div>

            <h4 className="text-xl font-bold font-display text-ink">Liquid Navbar</h4>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {isRtl
                ? 'حزمة فلاتر مفتوحة المصدر لشريط تنقل عائم بحركة سلسة مبنية بـ CustomPainter ومنحنيات Bezier دون مكتبات خارجية.'
                : 'An open-source Flutter navigation bar package built with CustomPainter and Bezier curves with zero external animation dependencies.'}
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              {['Flutter', 'Dart', 'CustomPainter', 'pub.dev'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-elevated text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://pub.dev/packages/liquid_navbar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
            >
              <span>{isRtl ? 'عرض على pub.dev' : 'View on pub.dev'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://github.com/ZyadWKhedr/Liquid_NavBar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-border-strong bg-surface text-ink hover:bg-elevated transition-all"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </RevealSection>

        {/* Boa */}
        <RevealSection className="pt-5 border-t border-border-subtle flex flex-col justify-between space-y-5 text-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              <Terminal className="w-3.5 h-3.5" />
              <span>{isRtl ? 'أداة سطر أوامر · Go' : 'CLI Tool · Go'}</span>
            </div>

            <h4 className="text-xl font-bold font-display text-ink">Boa</h4>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {isRtl
                ? 'أداة سطر أوامر مفتوحة المصدر بلغة Go لضغط الملفات وفك ضغطها (Zstandard وDEFLATE)، واستعراض الأرشيف دون فك الضغط، مع حماية من ثغرات Zip-Slip.'
                : 'An open-source Go command-line tool for compressing and inspecting archives (Zstandard and DEFLATE) without extracting them, with built-in Zip-Slip path protection.'}
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              {['Go', 'Zstandard', 'DEFLATE', 'CLI'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-elevated text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/ZyadWKhedr/Boa"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{isRtl ? 'الكود على GitHub' : 'GitHub'}</span>
            </a>
          </div>
        </RevealSection>
      </div>
    </div>
  );
};
