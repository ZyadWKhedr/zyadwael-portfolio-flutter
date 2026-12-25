import React from 'react';
import { Briefcase, GraduationCap, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RevealSection } from '@/components/ui/RevealSection';
import experienceData from '@/data/experience.json';

export const AboutSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const jobs = experienceData.jobs;

  return (
    <section id="about" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start text-start">
          {/* Left Column: About Bio, Education & University Mentoring (6 cols) */}
          <div className="lg:col-span-6 space-y-6 max-w-reading">
            <div>
              <div className="type-overline text-ink-muted font-mono mb-2.5">
                {isRtl ? 'نبذة والخبرة' : 'ABOUT & EXPERIENCE'}
              </div>

              <h2 className="type-h2 font-display text-ink tracking-tight">
                {isRtl ? 'نبذة عني والخبرة العملية' : 'About Me & Experience'}
              </h2>
            </div>

            <div className="space-y-3.5 type-body text-ink-secondary leading-relaxed">
              <p>
                {t('about.p1', "I'm a Data Science student and Flutter developer based in Alexandria, Egypt.")}
              </p>
              <p>
                {t('about.p2', 'I build cross-platform mobile apps for clients and publish independent tools like Ufuq, Tashkeel, and Grandmaster Chess.')}
              </p>
              <p>
                {t('about.p3', 'Alongside mobile work, I write technical articles on Flutter architecture and experiment with on-device ML and CLI tools in Go.')}
              </p>
            </div>

            {/* Education & University Activities */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="pt-4 border-t border-border-subtle space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-muted">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{t('about.educationTitle', 'Education')}</span>
                </div>
                <div className="text-sm font-semibold text-ink">
                  {t('about.educationDegree', 'Faculty of Computers and Data Science, Alexandria University')}
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed">
                  {t('about.educationDesc', 'Focusing on statistical modeling, algorithms, and practical machine learning applications.')}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-muted">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{t('about.communityTitle', 'Community Mentorship')}</span>
                </div>
                <div className="text-sm font-semibold text-ink">
                  {t('about.communityRole', 'HackerRank Campus Club')}
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed">
                  {t('about.communityDesc', 'Flutter Committee mentor, sharing Clean Architecture patterns and state management practices.')}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Experience (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-muted pb-2 border-b border-border-subtle">
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>{isRtl ? 'الخبرة المهنية' : 'WHERE I’VE WORKED'}</span>
            </div>

            <div className="divide-y divide-border-subtle">
              {jobs.map((job) => (
                <div key={job.id} className="py-4 first:pt-2 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-sm font-semibold text-ink">
                        {isRtl ? job.role.ar : job.role.en}
                      </span>
                      <span className="text-ink-muted mx-1.5">·</span>
                      <span className="text-sm font-medium text-ink-secondary">
                        {job.company}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted shrink-0">
                      {isRtl ? job.period.ar : job.period.en}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-ink-muted">
                    {isRtl ? job.location.ar : job.location.en}
                  </div>

                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {isRtl ? job.description.ar : job.description.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default AboutSection;
