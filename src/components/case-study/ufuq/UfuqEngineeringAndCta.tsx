import React from 'react';
import { WifiOff, Shield } from 'lucide-react';
import ufuqIcon from '@/assets/ufuq-icon.png';
import { RevealSection } from '@/components/ui/RevealSection';
import { UFUQ_APP_STORE_URL, UFUQ_ENGINEERING_PILLARS, UFUQ_PLAY_STORE_URL } from '@/data/ufuqCaseStudy';

interface UfuqEngineeringAndCtaProps {
  isRtl: boolean;
  onOpenPrivacy: () => void;
}

export const UfuqEngineeringAndCta: React.FC<UfuqEngineeringAndCtaProps> = ({ isRtl, onOpenPrivacy }) => {
  return (
    <>
      {/* 04 · Engineering & Technical Challenges */}
      <section id="engineering" className="scroll-mt-20 py-16 md:py-24 bg-[#164A3A] text-white">
        <RevealSection className="max-w-6xl mx-auto px-5 sm:px-6 text-start space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-[#E7D8A3]">
              <WifiOff className="w-3.5 h-3.5" />
              <span>{isRtl ? 'الهندسة والقرارات التقنية' : '04 · Engineering & Offline Decisions'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {isRtl
                ? 'كيف بُني ليعمل بسلاسة وخصوصية دون اتصال'
                : 'Built around local SQLite speed and zero network dependence'}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {isRtl
                ? 'تمت معالجة البيانات الثقيلة محلياً — من فهرسة ٦٠٤ صفحات بالرسم العثماني إلى حسابات المواقيت الفلكية ومزامنة ودجات النظام — لضمان سرعة الاستجابة وحماية الخصوصية.'
                : 'Key architectural decisions kept heavy data local—indexing 604 Mushaf pages in SQLite, computing solar prayer schedules offline, syncing native widgets, and stabilizing background radio streams.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {UFUQ_ENGINEERING_PILLARS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.titleEn}
                  className="p-6 rounded-2xl bg-white/[0.06] border border-white/12 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-5 h-5 text-[#B5A36A] shrink-0" />
                    <h3 className="font-bold text-base text-white">
                      {isRtl ? pillar.titleAr : pillar.titleEn}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {isRtl ? pillar.descAr : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#B5A36A]" />
              <span>
                {isRtl
                  ? 'بيانات الموقع الجغرافي تُعالج محلياً بالكامل ولا تُرسل لأي خادم.'
                  : 'GPS coordinates are used strictly on-device and never transmitted externally.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-semibold text-[#E7D8A3] hover:underline"
            >
              {isRtl ? 'قراءة سياسة الخصوصية' : 'Read Privacy Policy'}
            </button>
          </div>
        </RevealSection>
      </section>

      {/* 05 · Conclusion & Store Links */}
      <section id="download" className="scroll-mt-20 py-16 md:py-24 bg-white">
        <RevealSection className="max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-[#E9E5D9] p-1.5 mx-auto">
            <img
              src={ufuqIcon}
              alt="Ufuq App Icon"
              width={64}
              height={64}
              className="w-full h-full object-contain rounded-xl"
            />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#164A3A] tracking-tight">
              {isRtl ? 'ابدأ يومك مع أُفُق' : 'Experience Ufuq on iOS and Android'}
            </h2>
            <p className="text-sm sm:text-base text-[#5E6158] leading-relaxed">
              {isRtl
                ? 'منشور بالكامل على Apple App Store و Google Play بدون إعلانات أو اشتراكات.'
                : 'Available free across both stores with zero advertisements and full offline Mushaf support.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={UFUQ_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#164A3A] text-white hover:bg-[#11382C] transition-colors font-semibold text-sm"
            >
              <span>App Store</span>
            </a>
            <a
              href={UFUQ_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F8F6EF] border border-[#E9E5D9] text-[#164A3A] hover:border-[#B5A36A] transition-colors font-semibold text-sm"
            >
              <span>Google Play</span>
            </a>
          </div>
        </RevealSection>
      </section>
    </>
  );
};
