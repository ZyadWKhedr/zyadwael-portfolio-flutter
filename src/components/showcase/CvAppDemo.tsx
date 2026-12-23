import React from 'react';
import { FileDown, Mail, ExternalLink } from 'lucide-react';
import experienceData from '@/data/experience.json';
import { MiniAppBackButton } from './MiniAppBackButton';

const CV_URL =
  'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const EMAIL = 'ziad.w.khedr@gmail.com';

interface CvAppDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const CORE_SKILLS = [
  'Flutter',
  'Dart',
  'Clean Architecture',
  'Riverpod',
  'BLoC',
  'SQLite',
  'Supabase',
  'Firebase',
  'ONNX Runtime',
  'OpenStreetMap',
];

export const CvAppDemo: React.FC<CvAppDemoProps> = ({ isRtl, onBack }) => {
  const { jobs, education } = experienceData;

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3 pt-2 pb-6 bg-[#ECECE8] dark:bg-[#111316] text-[#111111] dark:text-[#F2F2EE] text-start">
      {/* QuickLook Header with top-left Back button */}
      <div className="flex items-center justify-between gap-2 pb-2 text-[10px] font-mono shrink-0" dir="ltr">
        <div className="flex items-center gap-2 min-w-0">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="auto" />
          <span className="truncate opacity-75">CV_Zyad_Wael.pdf</span>
        </div>
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 opacity-75 hover:opacity-100 underline underline-offset-2 shrink-0"
        >
          <span>PDF</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>

      {/* Scrollable Resume Sheet */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar rounded-xl bg-white dark:bg-[#1A1C20] border border-black/[0.08] dark:border-white/[0.08] p-3.5 shadow-sm space-y-3.5">
        {/* Header */}
        <header className="pb-2.5 border-b border-black/[0.08] dark:border-white/[0.08] space-y-1">
          <h3 className="font-display font-bold text-base leading-tight">
            {isRtl ? 'زياد وائل' : 'Zyad Wael'}
          </h3>
          <p className="text-[11px] font-medium opacity-80">
            {isRtl ? 'مهندس برمجيات · مطوّر Flutter' : 'Software Engineer · Flutter Mobile Developer'}
          </p>
          <p className="text-[10px] font-mono opacity-60" dir="ltr">
            Alexandria, Egypt · {EMAIL}
          </p>
        </header>

        {/* Summary */}
        <section className="space-y-1">
          <h4 className="text-[10px] font-mono uppercase tracking-wider opacity-55">
            {isRtl ? 'الملخص' : 'Summary'}
          </h4>
          <p className="text-[11px] leading-relaxed opacity-85">
            {isRtl
              ? 'طالب علوم بيانات ومهندس Flutter، أبني تطبيقات iOS و Android بمعمارية نظيفة وتخزين محلي عبر SQLite وتشغيل نماذج الذكاء الاصطناعي على الجهاز.'
              : 'Data Science student and Flutter developer building iOS & Android apps with Clean Architecture, offline SQLite caching, and on-device ML.'}
          </p>
        </section>

        {/* Experience */}
        <section className="space-y-2">
          <h4 className="text-[10px] font-mono uppercase tracking-wider opacity-55">
            {isRtl ? 'الخبرة العملية' : 'Experience'}
          </h4>
          <div className="space-y-2">
            {jobs.map((job) => {
              const company = job.company.toLowerCase() === 'zeroonez'
                ? isRtl ? 'فريق هندسة الموبايل' : 'Mobile Product Team'
                : job.company;
              return (
                <div key={job.id} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold leading-tight">
                      {isRtl ? job.role.ar : job.role.en}
                    </span>
                    <span className="text-[9.5px] font-mono opacity-55 shrink-0">
                      {isRtl ? job.period.ar : job.period.en}
                    </span>
                  </div>
                  <div className="text-[10px] opacity-70 font-medium">
                    {company} · {isRtl ? job.location.ar : job.location.en}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section className="pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-0.5">
          <h4 className="text-[10px] font-mono uppercase tracking-wider opacity-55 mb-1">
            {isRtl ? 'التعليم' : 'Education'}
          </h4>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-semibold leading-tight">
              {isRtl ? education.institution.ar : education.institution.en}
            </span>
            <span className="text-[9.5px] font-mono opacity-55 shrink-0">
              {isRtl ? education.period.ar : education.period.en}
            </span>
          </div>
          <p className="text-[10.5px] opacity-75">
            {isRtl ? education.degree.ar : education.degree.en}
          </p>
        </section>

        {/* Shipped Apps */}
        <section className="pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-1">
          <h4 className="text-[10px] font-mono uppercase tracking-wider opacity-55">
            {isRtl ? 'التطبيقات المنشورة' : 'Shipped Apps'}
          </h4>
          <p className="text-[10.5px] leading-relaxed opacity-85">
            {isRtl
              ? 'متاحة على App Store و Google Play: شطرنج الجراند ماستر، قرعة: رمي العملة، تشكيل، أُفُق، ومترو الإسكندرية.'
              : 'Live on App Store & Google Play: Grandmaster Chess, Call It: Coin Flip & Toss, Tashkeel, Ufuq, Alex Metro.'}
          </p>
        </section>

        {/* Core Skills */}
        <section className="pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-1.5">
          <h4 className="text-[10px] font-mono uppercase tracking-wider opacity-55">
            {isRtl ? 'التقنيات الأساسية' : 'Core Skills'}
          </h4>
          <div className="flex flex-wrap gap-1">
            {CORE_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.08] text-[9.5px] font-mono"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Actions */}
      <div className="pt-2 flex items-center gap-2 shrink-0">
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-[#111111] dark:bg-[#F2F2EE] text-[#FAFAFA] dark:text-[#111111] px-3 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <FileDown className="w-3.5 h-3.5 shrink-0" />
          <span>{isRtl ? 'تحميل السيرة الذاتية' : 'Download CV'}</span>
        </a>
        <a
          href={`mailto:${EMAIL}?subject=Hello%20Zyad`}
          className="rounded-full bg-white dark:bg-[#1C1E22] border border-black/15 dark:border-white/15 px-3.5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span>{isRtl ? 'بريد' : 'Email'}</span>
        </a>
      </div>
    </div>
  );
};

export default CvAppDemo;
