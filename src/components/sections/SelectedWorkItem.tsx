import React from 'react';
import { Apple, Play, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '@/lib/utils';
import { RevealSection } from '@/components/ui/RevealSection';
import type { FeaturedProjectItem } from '@/data/soloProjects';
import { ScreenshotCarousel } from './ScreenshotCarousel';

interface SelectedWorkItemProps {
  project: FeaturedProjectItem;
  isReversed: boolean;
  isRtl: boolean;
}

export const SelectedWorkItem: React.FC<SelectedWorkItemProps> = ({
  project,
  isReversed,
  isRtl,
}) => {
  return (
    <RevealSection>
      <article className="pt-10 border-t border-border-subtle grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className={`lg:col-span-6 space-y-5 text-start ${isReversed ? 'order-1 lg:order-2' : 'order-1'}`}>
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
          <span className="font-semibold text-ink">{project.number}</span>
          <span aria-hidden="true">/</span>
          <span>{isRtl ? project.categoryAr : project.categoryEn}</span>
        </div>

        <div className="flex items-center gap-3.5">
          {project.icon && (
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
          )}
          <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink">
            {isRtl ? project.arabicTitle : project.title}
          </h3>
        </div>

        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          {isRtl ? project.descAr : project.descEn}
        </p>

        <div className="pt-4 border-t border-border-subtle space-y-2 text-xs">
          <p className="text-ink-secondary leading-relaxed">
            <strong className="text-ink">{isRtl ? 'المشكلة: ' : 'Problem: '}</strong>
            {isRtl ? project.caseStudy.problemAr : project.caseStudy.problemEn}
          </p>
          <p className="text-ink-secondary leading-relaxed">
            <strong className="text-ink">{isRtl ? 'ما بنيته: ' : 'Built: '}</strong>
            {isRtl ? project.caseStudy.builtAr : project.caseStudy.builtEn}
          </p>
          <p className="text-ink-secondary leading-relaxed">
            <strong className="text-ink">{isRtl ? 'التحديات والقرارات التقنية: ' : 'Technical challenges & decisions: '}</strong>
            {isRtl ? project.caseStudy.challengesAr : project.caseStudy.challengesEn}
          </p>
          <p className="text-ink-secondary leading-relaxed">
            <strong className="text-ink">{isRtl ? 'النتيجة: ' : 'Outcome: '}</strong>
            {isRtl ? project.caseStudy.outcomeAr : project.caseStudy.outcomeEn}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded text-[11px] font-mono bg-elevated text-ink-secondary">
              {tech}
            </span>
          ))}
        </div>

        {(project.links.appStore || project.links.playStore || project.links.playStoreComingSoon || project.links.productPage) && (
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
            {!project.links.playStore && project.links.playStoreComingSoon && (
              <span
                aria-disabled="true"
                className="touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-elevated border border-border-subtle text-ink-muted opacity-70 cursor-not-allowed select-none"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isRtl ? 'Google Play · قريباً' : 'Google Play · Coming soon'}</span>
              </span>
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
            <Link
              to={`/work/${project.id}`}
              className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-border-subtle bg-elevated text-ink-secondary hover:text-ink hover:border-border-strong transition-all"
            >
              <span>{isRtl ? 'دراسة الحالة' : 'Case Study'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      <div className={`lg:col-span-6 min-w-0 w-full ${isReversed ? 'order-2 lg:order-1' : 'order-2'}`}>
        <ScreenshotCarousel
          screenshots={project.screenshots}
          title={project.title}
          variant="featured"
        />
      </div>
      </article>
    </RevealSection>
  );
};
