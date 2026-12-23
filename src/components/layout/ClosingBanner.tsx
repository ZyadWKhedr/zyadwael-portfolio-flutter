import React from 'react';
import { useTranslation } from 'react-i18next';

const EMAIL = 'ziad.w.khedr@gmail.com';
const CV_URL = 'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';

interface ClosingBannerProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export const ClosingBanner: React.FC<ClosingBannerProps> = ({
  motionPaused,
  onToggleMotion,
}) => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const handleLetsTalk = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth' });
      setTimeout(() => {
        document.getElementById('contact-name')?.focus();
      }, 350);
    }
  };

  return (
    <section aria-label={isRtl ? 'بدء مشروع جديد' : 'Start a project'} className="pt-10 md:pt-14">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <div className="rounded-t-[32px] sm:rounded-t-[40px] bg-[#F46C4F] dark:bg-[#F0F0EC] text-[#111111] px-7 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center text-start">
            {/* Left Column: Display Heading + Subtitle */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-tight text-[#111111]">
                {isRtl ? 'لنبني تطبيقك.' : "Let's build your app."}
              </h2>

              <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed max-w-md">
                {isRtl
                  ? 'هل لديك مشروع في ذهنك أو فرصة عمل لمطوّر فلاتر في فريقك؟ يسعدني سماع ما تعمل عليه.'
                  : "Have a project in mind or a Flutter role on your team? I'd love to hear what you're working on."}
              </p>
            </div>

            {/* Right Column: Primary Pill, Email, Download CV, Pause Motion */}
            <div className="lg:col-span-5 flex flex-col items-start lg:ps-10 gap-4">
              <button
                type="button"
                onClick={handleLetsTalk}
                className="touch-target inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#111111] text-[#FAFAFA] hover:bg-[#27272A] text-sm font-semibold transition-colors"
              >
                {isRtl ? 'لنتحدث' : "Let's talk"}
              </button>

              <a
                href={`mailto:${EMAIL}?subject=Hello%20Zyad`}
                dir="ltr"
                className="whitespace-nowrap text-sm sm:text-base font-medium text-[#111111] hover:underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {EMAIL}
              </a>

              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-medium text-[#111111] underline underline-offset-4 hover:opacity-75 transition-opacity"
              >
                {isRtl ? 'تحميل السيرة الذاتية' : 'Download CV'}
              </a>

              <button
                type="button"
                onClick={onToggleMotion}
                aria-pressed={motionPaused}
                className="mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#111111]/55 text-xs font-medium text-[#111111] hover:bg-[#111111]/10 transition-colors"
              >
                {motionPaused
                  ? isRtl ? 'تشغيل الحركة' : 'Resume motion'
                  : isRtl ? 'إيقاف الحركة' : 'Pause motion'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingBanner;
