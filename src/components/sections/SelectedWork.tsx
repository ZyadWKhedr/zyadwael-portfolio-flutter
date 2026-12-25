import React from 'react';
import { useTranslation } from 'react-i18next';
import { FEATURED_PROJECTS_LIST } from '@/data/soloProjects';
import { RevealSection } from '@/components/ui/RevealSection';
import { SelectedWorkItem } from './SelectedWorkItem';

export const SelectedWork: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="work" className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <RevealSection className="max-w-reading mb-12 md:mb-16 text-start">
          <div className="type-overline text-ink-muted font-mono mb-2.5">
            {isRtl ? 'مشاريع مختارة' : 'FEATURED PROJECTS'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
            {isRtl ? 'أبرز التطبيقات' : 'Featured Projects'}
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {isRtl
              ? 'أقوى التطبيقات التي طوّرتها ونشرتها مع لقطات الشاشة والتحديات التقنية.'
              : 'Published applications with real screenshots, store links, technical challenges, and my contribution.'}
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
      </div>
    </section>
  );
};

export default SelectedWork;
