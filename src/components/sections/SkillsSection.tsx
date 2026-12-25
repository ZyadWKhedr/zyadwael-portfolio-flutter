import React from 'react';
import { Smartphone, Layers, Cpu, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SKILL_GROUPS } from '@/data/skills';
import { RevealSection } from '@/components/ui/RevealSection';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'mobile-dev': Smartphone,
  'backend-db': Database,
  'software-eng': Layers,
  'machine-learning': Cpu,
};

export const SkillsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const getGroupTitle = (id: string, defaultTitle: string) => {
    if (!isArabic) return defaultTitle;
    switch (id) {
      case 'mobile-dev':
        return 'تطوير تطبيقات الموبايل';
      case 'backend-db':
        return 'الربط الخلفي وقواعد البيانات';
      case 'software-eng':
        return 'المعمارية وإدارة الحالة';
      case 'machine-learning':
        return 'الذكاء الاصطناعي والأدوات';
      default:
        return defaultTitle;
    }
  };

  const getSkillLabel = (skill: string) => {
    if (!isArabic) return skill;
    switch (skill) {
      case 'Offline Caching':
        return 'التخزين المحلي والعمل دون إنترنت';
      case 'App Store & Play Release':
        return 'النشر على App Store وGoogle Play';
      case 'Testing':
        return 'اختبارات البرمجيات';
      default:
        return skill;
    }
  };

  return (
    <section id="skills" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <RevealSection>
          <div className="max-w-reading mb-10 md:mb-12 text-start">
            <div className="type-overline text-ink-muted font-mono mb-2.5">
              {isArabic ? 'الأدوات والتقنيات' : t('skills.eyebrow', 'STACK')}
            </div>
            <h2 className="type-h2 font-display text-ink mb-3 tracking-tight">
              {isArabic ? 'التقنيات التي أعمل بها' : t('skills.title', 'What I work with')}
            </h2>
            <p className="type-body text-ink-secondary leading-relaxed">
              {isArabic
                ? 'التقنيات الأساسية التي أستخدمها في بناء التطبيقات، وربط الخوادم، والتشغيل المحلي على الأجهزة.'
                : 'Core technologies I use for shipping Flutter apps, integrating backends, and running models on-device.'}
            </p>
          </div>

          {/* 4-column editorial grid — borderless with 1px top hairline dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-start">
            {SKILL_GROUPS.map((group) => {
              const Icon = ICON_MAP[group.id] || Layers;
              const title = getGroupTitle(group.id, group.title);
              const isCore = group.id === 'mobile-dev';

              return (
                <div
                  key={group.id}
                  className={`pt-5 flex flex-col ${
                    isCore ? 'border-t-2 border-ink' : 'border-t border-border-subtle'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 shrink-0 ${isCore ? 'text-ink' : 'text-ink-muted'}`} />
                      <h3 className="font-display font-semibold text-sm sm:text-base text-ink">
                        {title}
                      </h3>
                    </div>
                    {isCore && (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                        {isArabic ? 'أساسي' : 'Core'}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-xs text-ink-secondary font-mono">
                        <span className="w-1 h-1 rounded-full bg-ink-muted shrink-0" />
                        <span>{getSkillLabel(skill)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default SkillsSection;
