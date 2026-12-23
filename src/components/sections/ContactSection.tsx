import React from 'react';
import { useTranslation } from 'react-i18next';
import { RevealSection } from '@/components/ui/RevealSection';
import { ContactForm } from './ContactForm';

const EMAIL = 'ziad.w.khedr@gmail.com';
const CV_URL =
  'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';

export const ContactSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section
      id="contact"
      aria-label={isRtl ? 'التواصل وبدء مشروع' : 'Contact and project inquiries'}
      className="scroll-mt-20 pt-12 md:pt-16"
    >
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <RevealSection className="rounded-t-[32px] sm:rounded-t-[40px] bg-[#141414] dark:bg-[#F4F3EF] text-[#F7F7F5] dark:text-[#111111] px-7 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-start">
            {/* Left Column: Display Heading, Subtitle, Email & CV */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-tight text-[#F7F7F5] dark:text-[#111111]">
                  {isRtl ? 'لنبني تطبيقك.' : "Let's build your app."}
                </h2>

                <p className="text-sm sm:text-base text-[#F7F7F5]/75 dark:text-[#111111]/75 leading-relaxed max-w-md">
                  {isRtl
                    ? 'هل لديك مشروع في ذهنك أو فرصة عمل لمطوّر فلاتر في فريقك؟ يسعدني سماع ما تعمل عليه.'
                    : "Have a project in mind or a Flutter role on your team? I'd love to hear what you're working on."}
                </p>
              </div>

              <div className="pt-2 flex flex-col items-start gap-3">
                <a
                  href={`mailto:${EMAIL}?subject=Hello%20Zyad`}
                  dir="ltr"
                  className="whitespace-nowrap text-sm sm:text-base font-semibold text-[#F7F7F5] dark:text-[#111111] hover:underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  {EMAIL}
                </a>

                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-medium text-[#F7F7F5] dark:text-[#111111] underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  {isRtl ? 'تحميل السيرة الذاتية' : 'Download CV'}
                </a>
              </div>
            </div>

            {/* Right Column: Integrated Minimal Contact Form */}
            <div className="lg:col-span-6 w-full">
              <ContactForm recipientEmail={EMAIL} />
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default ContactSection;
