import React from 'react';
import { FileDown, Mail, MapPin, Smartphone, Layers, Rocket } from 'lucide-react';
import profileWebp from '@/assets/zyad-profile.webp';

const CV_URL =
  'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const EMAIL = 'ziad.w.khedr@gmail.com';

interface AboutAppDemoProps {
  isRtl: boolean;
}

export const AboutAppDemo: React.FC<AboutAppDemoProps> = ({ isRtl }) => {
  const rows = [
    {
      icon: Smartphone,
      labelEn: 'Specialization',
      labelAr: 'التخصص',
      valueEn: 'Mobile Development (Flutter & Dart)',
      valueAr: 'تطوير تطبيقات الموبايل (Flutter و Dart)',
    },
    {
      icon: Layers,
      labelEn: 'Tech Stack',
      labelAr: 'التقنيات',
      valueEn:
        'Flutter, Dart, Riverpod, GoRouter, Firebase, Supabase, ONNX Runtime, OpenStreetMap',
      valueAr:
        'Flutter و Dart و Riverpod و GoRouter و Firebase و Supabase و ONNX Runtime و OpenStreetMap',
    },
    {
      icon: Rocket,
      labelEn: 'Shipped Apps',
      labelAr: 'تطبيقات منشورة',
      valueEn:
        'Live on App Store & Google Play (Grandmaster Chess, Tashkeel, Ufuq, Alex Metro)',
      valueAr:
        'متاحة على App Store و Google Play (شطرنج الجراند ماستر، تشكيل، أُفُق، مترو الإسكندرية)',
    },
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between p-3.5 bg-[#F2F2F7] dark:bg-[#111316] text-[#111111] dark:text-[#F2F2EE] text-start">
      <div className="space-y-3 overflow-y-auto no-scrollbar pr-0.5">
        {/* iOS Settings-Style Profile Card */}
        <div className="rounded-2xl bg-white dark:bg-[#1C1E22] border border-black/[0.06] dark:border-white/[0.08] p-3 flex items-center gap-3">
          <img
            src={profileWebp}
            alt="Zyad Wael"
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover object-top shrink-0 border border-black/10 dark:border-white/15"
          />
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm leading-tight truncate">
              {isRtl ? 'زياد وائل' : 'Zyad Wael'}
            </h3>
            <p className="text-[11px] opacity-70 flex items-center gap-1 mt-0.5 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span>
                {isRtl ? 'مهندس برمجيات · الإسكندرية، مصر' : 'Software Engineer · Alexandria, EG'}
              </span>
            </p>
          </div>
        </div>

        {/* Grouped Info Rows */}
        <div className="rounded-2xl bg-white dark:bg-[#1C1E22] border border-black/[0.06] dark:border-white/[0.08] divide-y divide-black/[0.07] dark:divide-white/[0.08]">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.labelEn} className="p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider opacity-60">
                  <Icon className="w-3 h-3 shrink-0" />
                  <span>{isRtl ? row.labelAr : row.labelEn}</span>
                </div>
                <p className="text-xs leading-relaxed font-medium">
                  {isRtl ? row.valueAr : row.valueEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-2.5 flex items-center gap-2">
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-[#111111] dark:bg-[#F2F2EE] text-[#FAFAFA] dark:text-[#111111] px-3 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <FileDown className="w-3.5 h-3.5 shrink-0" />
          <span>{isRtl ? 'تحميل السيرة الذاتية' : 'Download CV'}</span>
        </a>

        <a
          href={`mailto:${EMAIL}?subject=Hello%20Zyad`}
          className="rounded-full bg-white dark:bg-[#1C1E22] border border-black/15 dark:border-white/15 px-3.5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span>{isRtl ? 'بريد' : 'Email'}</span>
        </a>
      </div>
    </div>
  );
};

export default AboutAppDemo;
