import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TEAM_PROJECTS_LIST } from '@/data/teamProjects';
import { TeamWorkCard } from './TeamWorkCard';

const INITIAL_VISIBLE_COUNT = 4;

interface TeamWorkSectionProps {
  isRtl: boolean;
}

export const TeamWorkSection: React.FC<TeamWorkSectionProps> = ({ isRtl }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? TEAM_PROJECTS_LIST
    : TEAM_PROJECTS_LIST.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = TEAM_PROJECTS_LIST.length - INITIAL_VISIBLE_COUNT;

  return (
    <div className="mt-20 md:mt-28 pt-14 md:pt-16 border-t border-border-subtle">
      <div className="max-w-reading mb-10 md:mb-12 text-start">
        <div className="type-overline text-ink-muted font-mono mb-2.5">
          {isRtl ? 'العمل الجماعي · ZEROONEZ' : 'TEAM WORK · ZEROONEZ'}
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold font-display text-ink mb-2.5 tracking-tight">
          {isRtl ? 'أعمال العملاء والفريق — zeroOneZ' : 'Client & Team Work — zeroOneZ'}
        </h3>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          {isRtl
            ? 'تطبيقات موبايل إنتاجية ساهمت في تطويرها ضمن الفريق الهندسي في شركة zeroOneZ.'
            : 'Production mobile apps I contributed to as part of the engineering team at zeroOneZ.'}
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
                    : `Show ${hiddenCount} more zeroOneZ apps`}
                </span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
