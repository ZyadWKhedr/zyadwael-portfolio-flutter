import React from 'react';
import { Smartphone, Layers, Cpu, Database } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SKILL_GROUPS } from '@/data/skills';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'mobile-dev': Smartphone,
  'backend-db': Database,
  'software-eng': Layers,
  'machine-learning': Cpu,
};

export const SkillsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isArabic = i18n.language === 'ar';

  const getGroupTitle = (id: string, defaultTitle: string) => {
    if (isArabic) {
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
    }
    return defaultTitle;
  };

  const getSkillLabel = (skill: string) => {
    if (isArabic) {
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
    }
    return skill;
  };

  return (
    <section id="skills" className="scroll-mt-20 py-14 md:py-18 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {/* Section Header */}
          <div className="max-w-reading mb-10 md:mb-12 text-start">
            <div className="type-overline text-accent font-mono mb-2.5">
              {isArabic ? 'الأدوات والتقنيات' : t('skills.eyebrow', 'TECHNICAL STACK')}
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

          {/* 4 Skill Groups Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 text-start">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = ICON_MAP[group.id] || Layers;
              const title = getGroupTitle(group.id, group.title);

              return (
                <motion.div
                  key={group.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                  className="p-5 sm:p-6 rounded-lg bg-surface border border-border flex flex-col hover:border-border-strong transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-elevated text-accent flex items-center justify-center mb-3.5 border border-border-subtle">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="font-display font-semibold text-sm sm:text-base text-ink mb-3.5">
                    {title}
                  </h3>

                  <ul className="space-y-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-xs text-ink-secondary font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/80 shrink-0" />
                        <span>{getSkillLabel(skill)}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
