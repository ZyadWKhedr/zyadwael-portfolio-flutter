import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { scrollReveal } from '@/lib/animations';
import { SOLO_PROJECTS_LIST } from '@/data/soloProjects';
import { SelectedWorkItem } from './SelectedWorkItem';
import { TeamWorkSection } from './TeamWorkSection';

export const SelectedWork: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="work" className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        {/* Section 1: Independent / Solo Products */}
        <motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-reading mb-12 md:mb-16 text-start"
        >
          <div className="type-overline text-ink-muted font-mono mb-2.5">
            {isRtl ? 'بناء فردي · منتجات مستقلة' : 'SOLO BUILD · INDEPENDENT PRODUCTS'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
            {t('work.title', 'Selected work')}
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {isRtl
              ? 'تطبيقات صممتها وطورتها ونشرتها بشكل فردي من الفكرة إلى المتاجر.'
              : 'Apps I designed, built, and shipped solo — followed by production client work with the zeroOneZ team.'}
          </p>
        </motion.div>

        <div className="space-y-16 md:space-y-24">
          {SOLO_PROJECTS_LIST.map((project, idx) => (
            <SelectedWorkItem
              key={project.id}
              project={project}
              isReversed={idx % 2 !== 0}
              isRtl={isRtl}
            />
          ))}
        </div>

        {/* Section 2: Client & Team Work — zeroOneZ */}
        <TeamWorkSection isRtl={isRtl} />
      </div>
    </section>
  );
};

export default SelectedWork;
