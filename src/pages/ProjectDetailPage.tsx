import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Apple, ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FEATURED_PROJECTS_LIST } from '@/data/soloProjects';
import { getAssetUrl } from '@/lib/utils';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = FEATURED_PROJECTS_LIST.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-canvas text-ink flex flex-col">
        <Navigation />
        <main className="flex-1 container max-w-site mx-auto px-5 sm:px-7 lg:px-10 py-20 text-start space-y-6">
          <h1 className="text-3xl font-bold font-display">
            {isRtl ? 'المشروع غير موجود' : 'Project not found'}
          </h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{isRtl ? 'العودة إلى الرئيسية' : 'Back to portfolio'}</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navigation />

      <main className="flex-1 container max-w-site mx-auto px-5 sm:px-7 lg:px-10 py-12 md:py-16 text-start space-y-12">
        {/* Back link */}
        <div>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{isRtl ? 'العودة إلى المشاريع' : 'Back to Featured Projects'}</span>
          </Link>
        </div>

        {/* Header */}
        <header className="max-w-reading space-y-5">
          <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
            <span className="font-semibold text-ink">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{isRtl ? project.categoryAr : project.categoryEn}</span>
          </div>

          <div className="flex items-center gap-4">
            {project.icon && (
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface border border-border-strong p-1.5 shrink-0 flex items-center justify-center">
                <img
                  src={getAssetUrl(project.icon)}
                  alt={`${project.title} icon`}
                  width={56}
                  height={56}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-ink tracking-tight">
              {isRtl ? project.arabicTitle : project.title}
            </h1>
          </div>

          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {isRtl ? project.descAr : project.descEn}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-xs font-mono bg-elevated text-ink-secondary"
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
                className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-all"
              >
                <Apple className="w-4 h-4 fill-current" />
                <span>App Store</span>
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Google Play</span>
              </a>
            )}
            {project.links.productPage && (
              <Link
                to={project.links.productPage}
                className="btn-tactile touch-target inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
              >
                <span>{isRtl ? 'صفحة المنتج' : 'Official Product Page'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </header>

        {/* Engineering Case Study Breakdown */}
        <section className="pt-8 border-t border-border-subtle grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              {isRtl ? 'المشكلة' : '01 · Problem'}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {isRtl ? project.caseStudy.problemAr : project.caseStudy.problemEn}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              {isRtl ? 'ما بنيته' : '02 · Implementation'}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {isRtl ? project.caseStudy.builtAr : project.caseStudy.builtEn}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              {isRtl ? 'التحديات والقرارات التقنية' : '03 · Technical Challenges & Decisions'}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {isRtl ? project.caseStudy.challengesAr : project.caseStudy.challengesEn}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              {isRtl ? 'النتيجة' : '04 · Outcome'}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {isRtl ? project.caseStudy.outcomeAr : project.caseStudy.outcomeEn}
            </p>
          </div>
        </section>

        {/* Full Screenshot Gallery */}
        <section className="pt-8 border-t border-border-subtle space-y-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'لقطات الشاشة' : 'Screenshots'}
          </h2>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3">
            {project.screenshots.map((shot, i) => (
              <div
                key={shot}
                className="shrink-0 w-[210px] sm:w-[235px] snap-start rounded-[28px] p-2 bg-surface border border-border-strong overflow-hidden"
              >
                <div className="aspect-[525/1136] rounded-[22px] overflow-hidden bg-black/90">
                  <img
                    src={getAssetUrl(shot)}
                    alt={`${project.title} screenshot ${i + 1}`}
                    width={240}
                    height={520}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
