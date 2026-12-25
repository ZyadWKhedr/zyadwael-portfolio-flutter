import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TEAM_PROJECTS_LIST } from '@/data/teamProjects';
import { TeamWorkCard } from './TeamWorkCard';

const INITIAL_VISIBLE_COUNT = 4;

interface TeamWorkSectionProps {
  isRtl?: boolean;
}

export const TeamWorkSection: React.FC<TeamWorkSectionProps> = ({ isRtl: isRtlProp }) => {
  const { i18n } = useTranslation();
  const isRtl = isRtlProp ?? i18n.language === 'ar';
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? TEAM_PROJECTS_LIST
    : TEAM_PROJECTS_LIST.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = TEAM_PROJECTS_LIST.length - INITIAL_VISIBLE_COUNT;

  return (
    <section id="client-work" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <div className="max-w-reading mb-10 md:mb-12 text-start">
          <div className="type-overline text-ink-muted font-mono mb-2.5">
            {isRtl ? 'مشاريع تجارية' : 'CLIENT WORK'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-2.5 tracking-tight">
            {isRtl ? 'أعمال العملاء' : 'Client Work'}
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {isRtl
              ? 'تطبيقات تجارية طوّرت ميزاتها ضمن مشاريع حقيقية للعملاء على نظامي iOS و Android.'
              : 'Commercial applications demonstrating experience delivering features on real products.'}
          </p>
        </div>

      {/* Compact 2-Column Editorial Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-12">
        {visibleProjects.map((project) => (
          <TeamWorkCard key={project.id} project={project} isRtl={isRtl} />
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="mt-10 pt-6 border-t border-border-subtle flex justify-start">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-strong bg-surface hover:bg-elevated text-xs font-semibold text-ink transition-colors"
          >
            {showAll ? (
              <>
                <span>{isRtl ? 'عرض أقل' : 'Show fewer'}</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>
                  {isRtl
                    ? `عرض ${hiddenCount} تطبيقات أخرى`
                    : `Show ${hiddenCount} more apps`}
                </span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      )}
      </div>
    </section>
  );
};
