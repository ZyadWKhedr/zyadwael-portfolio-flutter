import React from 'react';
import { useTranslation } from 'react-i18next';
import { FEATURED_PROJECTS_LIST } from '@/data/soloProjects';
import { RevealSection } from '@/components/ui/RevealSection';
import { SelectedWorkItem } from './SelectedWorkItem';
import { TeamWorkSection } from './TeamWorkSection';
import { OpenSourceBlock } from './OpenSourceBlock';

export const SelectedWork: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="work" className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        {/* Section 1: Featured Mobile Apps */}
        <RevealSection className="max-w-reading mb-12 md:mb-16 text-start">
          <div className="type-overline text-ink-muted font-mono mb-2.5">
            {isRtl ? 'تطبيقات الموبايل' : 'MOBILE APPLICATIONS'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
            {t('work.title', 'Selected work')}
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {isRtl
              ? 'تطبيقات موبايل منشورة ومشاريع للعملاء على نظامي iOS و Android.'
              : 'Published mobile apps and client engineering work across iOS and Android.'}
          </p>
        </RevealSection>

        <div className="space-y-16 md:space-y-24">
          {FEATURED_PROJECTS_LIST.map((project, idx) => (
            <SelectedWorkItem
              key={project.id}
              project={project}
              isReversed={idx % 2 !== 0}
              isRtl={isRtl}
            />
          ))}
        </div>

        {/* Section 2: Client Work */}
        <TeamWorkSection isRtl={isRtl} />

        {/* Section 3: Open Source Packages & CLI Tools */}
        <OpenSourceBlock isRtl={isRtl} />
      </div>
    </section>
  );
};

export default SelectedWork;
