import React from 'react';
import { Apple, Play, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';
import type { TeamProjectItem } from '@/data/teamProjects';

interface TeamWorkCardProps {
  project: TeamProjectItem;
  isRtl: boolean;
}

export const TeamWorkCard: React.FC<TeamWorkCardProps> = ({ project, isRtl }) => {
  const displayTitle = isRtl ? project.arabicTitle : project.title;

  return (
    <article className="pt-6 border-t border-border-subtle flex flex-col justify-between space-y-5 text-start">
      <div className="space-y-4">
        {/* Visual Mockup: Multi-phone strip OR zeroOneZ visual showcase */}
        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 scrollbar-thin">
            {project.screenshots.map((shot, i) => (
              <div
                key={i}
                className="shrink-0 w-[124px] sm:w-[138px] snap-start rounded-[18px] overflow-hidden bg-black/90 border border-border-strong"
              >
                <div className="aspect-[525/1136]">
                  <img
                    src={getAssetUrl(shot)}
                    alt={`${displayTitle} screenshot ${i + 1}`}
                    width={140}
                    height={300}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : project.posterImage ? (
          <div className="rounded-xl overflow-hidden border border-border-strong bg-elevated aspect-[16/10]">
            <img
              src={getAssetUrl(project.posterImage)}
              alt={`${displayTitle} app showcase`}
              width={640}
              height={400}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
        ) : null}

        {/* Header: Icon (if present) + Title + Category + Role */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            {project.icon && (
              <div className="w-9 h-9 rounded-lg overflow-hidden bg-surface border border-border-strong p-0.5 shrink-0 flex items-center justify-center">
                <img
                  src={getAssetUrl(project.icon)}
                  alt={`${displayTitle} icon`}
                  width={36}
                  height={36}
                  className="w-full h-full object-contain rounded-md"
                  loading="lazy"
                />
              </div>
            )}
            <div>
              <h4 className="font-display font-bold text-xl text-ink leading-tight">
                {displayTitle}
              </h4>
              <div className="text-xs font-mono text-ink-muted">
                {isRtl ? project.categoryAr : project.categoryEn}
              </div>
            </div>
          </div>

          <div className="text-xs font-mono text-ink-secondary pt-1">
            {isRtl ? 'مهندس تطبيقات موبايل · فريق zeroOneZ' : 'Mobile Engineer · Team at zeroOneZ'}
          </div>
        </div>

        {/* Concise Description */}
        <p className="text-sm text-ink-secondary leading-relaxed">
          {isRtl ? project.descAr : project.descEn}
        </p>

        {/* Key Contributions */}
        <ul className="space-y-1.5 text-xs text-ink-secondary">
          {(isRtl ? project.contributionsAr : project.contributionsEn).map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-ink-muted shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-elevated text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Store Links + Secondary Case Study Link */}
      <div className="pt-1 flex flex-wrap items-center gap-2.5">
        {project.links.appStore && (
          <a
            href={project.links.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-colors"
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
            className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Google Play</span>
          </a>
        )}
        {project.links.caseStudy && (
          <a
            href={project.links.caseStudy}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink underline underline-offset-4 transition-colors"
          >
            <span>{isRtl ? 'عرض دراسة الحالة' : 'View case study'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
};
