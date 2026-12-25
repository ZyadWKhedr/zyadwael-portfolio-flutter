import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

interface CaseStudyFooterProps {
  isRtl: boolean;
  appName: string;
  tagline: string;
  nextCaseStudy: {
    to: string;
    labelEn: string;
    labelAr: string;
    subEn: string;
    subAr: string;
  };
  extraLinks?: React.ReactNode;
  theme: 'ufuq' | 'tashkeel';
}

export const CaseStudyFooter: React.FC<CaseStudyFooterProps> = ({
  isRtl,
  appName,
  tagline,
  nextCaseStudy,
  extraLinks,
  theme,
}) => {
  const isUfuq = theme === 'ufuq';
  const surface = isUfuq ? 'bg-[#F8F6EF] border-[#E9E5D9] text-[#77796F]' : 'bg-[#FBFBFA] border-[#E7E5E0] text-[#78716C]';
  const titleColor = isUfuq ? 'text-[#164A3A]' : 'text-[#1E5E3A]';
  const cardBorder = isUfuq ? 'border-[#E9E5D9] hover:border-[#B5A36A]' : 'border-[#E7E5E0] hover:border-[#1E5E3A]';

  return (
    <footer className={`border-t py-14 text-xs ${surface}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
        {/* Case Study Navigation Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-start">
          <Link
            to="/#work"
            className={`p-5 rounded-2xl bg-white border transition-colors flex items-center justify-between gap-4 ${cardBorder}`}
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider opacity-70">
                {isRtl ? 'العودة إلى المعرض' : 'Portfolio'}
              </span>
              <div className={`text-sm font-bold flex items-center gap-2 ${titleColor}`}>
                <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                <span>{isRtl ? 'تصفح جميع المشاريع' : 'Back to All Featured Projects'}</span>
              </div>
            </div>
          </Link>

          <Link
            to={nextCaseStudy.to}
            className={`p-5 rounded-2xl bg-white border transition-colors flex items-center justify-between gap-4 ${cardBorder}`}
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider opacity-70">
                {isRtl ? 'دراسة الحالة التالية' : 'Next Case Study'}
              </span>
              <div className={`text-sm font-bold ${titleColor}`}>
                {isRtl ? nextCaseStudy.labelAr : nextCaseStudy.labelEn}
              </div>
              <p className="text-xs opacity-75">
                {isRtl ? nextCaseStudy.subAr : nextCaseStudy.subEn}
              </p>
            </div>
            <ArrowUpRight className={`w-5 h-5 shrink-0 ${titleColor}`} />
          </Link>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 text-center sm:text-start">
            <span className={`font-bold text-sm ${titleColor}`}>{appName}</span>
            <span aria-hidden="true">·</span>
            <span>{tagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {extraLinks}
            <Link to="/" className={`font-semibold hover:underline ${titleColor}`}>
              {isRtl ? 'ملف المطور (زياد وائل)' : 'Zyad Wael Portfolio'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
