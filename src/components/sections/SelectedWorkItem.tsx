import React from 'react';
import { Apple, Play, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '@/lib/utils';
import { scrollReveal } from '@/lib/animations';
import type { CommercialProjectItem } from '@/data/commercialProjects';

interface SelectedWorkItemProps {
  project: CommercialProjectItem;
  isReversed: boolean;
  isRtl: boolean;
}

export const SelectedWorkItem: React.FC<SelectedWorkItemProps> = ({
  project,
  isReversed,
  isRtl,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      variants={scrollReveal}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
    >
      {/* Content Column (6 cols) */}
      <div
        className={`lg:col-span-6 space-y-5 text-start ${
          isReversed ? 'order-1 lg:order-2' : 'order-1'
        }`}
      >
        <div className="flex items-center gap-3 text-xs font-mono text-ink-muted">
          <span className="font-semibold text-ink">{project.number}</span>
          <span aria-hidden="true">/</span>
          <span>{isRtl ? project.categoryAr : project.categoryEn}</span>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface border border-border-strong p-1 shrink-0 flex items-center justify-center">
            <img
              src={getAssetUrl(project.icon)}
              alt={`${project.title} icon`}
              width={48}
              height={48}
              className="w-full h-full object-contain rounded-lg"
              loading="lazy"
            />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink">
            {isRtl ? project.arabicTitle : project.title}
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {isRtl ? project.descAr : project.descEn}
          </p>
          <p className="text-xs font-mono text-ink-muted">
            {isRtl ? project.scopeAr : project.scopeEn}
          </p>
        </div>

        {project.caseStudy && (
          <div className="pt-4 border-t border-border-subtle space-y-2 text-xs">
            <div className="font-mono font-semibold text-ink uppercase tracking-wider">
              {isRtl ? 'دراسة حالة موجزة' : 'Case Study'}
            </div>
            <p className="text-ink-secondary leading-relaxed">
              <strong className="text-ink">{isRtl ? 'المشكلة: ' : 'Problem: '}</strong>
              {isRtl ? project.caseStudy.problemAr : project.caseStudy.problemEn}
            </p>
            <p className="text-ink-secondary leading-relaxed">
              <strong className="text-ink">{isRtl ? 'ما بنيته: ' : 'Built: '}</strong>
              {isRtl ? project.caseStudy.solutionAr : project.caseStudy.solutionEn}
            </p>
            <p className="text-ink-secondary leading-relaxed">
              <strong className="text-ink">{isRtl ? 'النتيجة: ' : 'Outcome: '}</strong>
              {isRtl ? project.caseStudy.outcomeAr : project.caseStudy.outcomeEn}
            </p>
          </div>
        )}

        <div className="border-s-2 border-border-strong ps-4 space-y-2">
          <div className="text-xs font-bold font-mono text-ink uppercase tracking-wider">
            {isRtl ? 'مساهمتي في المشروع:' : 'My Contribution:'}
          </div>
          <ul className="space-y-1.5 text-xs text-ink-secondary">
            {(isRtl ? project.contributionAr : project.contributionEn).map((detail, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-ink-muted shrink-0 mt-0.5" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-elevated text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          {project.links.appStore && (
            <a
              href={project.links.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-all"
            >
              <Apple className="w-3.5 h-3.5 fill-current" />
              <span>App Store</span>
            </a>
          )}
          {project.links.playStore && (
            <a
              href={project.links.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Google Play</span>
            </a>
          )}
          {project.links.productPage && (
            <Link
              to={project.links.productPage}
              className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
            >
              <span>{isRtl ? 'صفحة التطبيق' : 'Product Page'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Screenshots Gallery Column (6 cols) */}
      <div
        className={`lg:col-span-6 min-w-0 w-full ${
          isReversed ? 'order-2 lg:order-1' : 'order-2'
        }`}
      >
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scrollbar-thin">
          {project.screenshots.map((shot, sIndex) => (
            <div
              key={sIndex}
              className="shrink-0 w-[210px] sm:w-[235px] snap-start relative rounded-[26px] sm:rounded-[30px] overflow-hidden bg-black/90 border border-border-strong shadow-card group"
            >
              <div className="relative aspect-[525/1136]">
                <img
                  src={getAssetUrl(shot)}
                  alt={`${project.title} screenshot ${sIndex + 1}`}
                  width={240}
                  height={520}
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
};
