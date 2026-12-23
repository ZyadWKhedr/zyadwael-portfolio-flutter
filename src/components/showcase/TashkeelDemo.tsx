import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';

interface TashkeelDemoProps {
  isRtl: boolean;
}

const PRESETS = [
  {
    raw: 'العلم نور والجهل ظلام',
    vocalized: 'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ',
  },
  {
    raw: 'من جد وجد ومن زرع حصد',
    vocalized: 'مَنْ جَدَّ وَجَدَ وَمَنْ زَرَعَ حَصَدَ',
  },
  {
    raw: 'اللغة العربية بحر واسع من البيان',
    vocalized: 'اللُّغَةُ الْعَرَبِيَّةُ بَحْرٌ وَاسِعٌ مِنَ الْبَيَانِ',
  },
];

const TASHKEEL_APP_STORE =
  'https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466';

export const TashkeelDemo: React.FC<TashkeelDemoProps> = ({ isRtl }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [applied, setApplied] = useState(true);
  const [copied, setCopied] = useState(false);

  const current = PRESETS[selectedIdx];
  const outputText = applied ? current.vocalized : current.raw;

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setApplied(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 bg-canvas">
      <div className="space-y-3" dir="rtl">
        <div className="flex items-center justify-between">
          <span className="font-arabic font-bold text-sm text-ink">تَشْكِيل · التشكيل الآلي</span>
          <span className="text-[10px] font-mono text-ink-muted" dir="ltr">
            ONNX Offline
          </span>
        </div>

        {/* Preset Sentence Chips */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-arabic text-ink-muted">
            اختر جملة للتجربة:
          </div>
          <div className="flex flex-col gap-1.5">
            {PRESETS.map((preset, idx) => (
              <button
                key={preset.raw}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`w-full text-right px-3 py-2 rounded-xl border text-xs font-arabic transition-colors ${
                  selectedIdx === idx
                    ? 'bg-accent text-accent-fg border-accent font-semibold'
                    : 'bg-surface border-border-strong text-ink hover:bg-elevated'
                }`}
              >
                {preset.raw}
              </button>
            ))}
          </div>
        </div>

        {/* Output Box */}
        <div className="rounded-xl bg-surface border border-border-strong p-3 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-arabic text-ink-muted">
            <span>النص المشكول:</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink transition-colors"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
            </button>
          </div>

          <p className="font-arabic text-base sm:text-lg leading-loose text-ink font-semibold min-h-[56px]">
            {outputText}
          </p>

          <button
            type="button"
            onClick={() => setApplied((prev) => !prev)}
            className="w-full py-1.5 rounded-lg border border-border-strong bg-elevated hover:bg-surface-hover text-[11px] font-arabic font-medium text-ink transition-colors"
          >
            {applied ? 'عرض بدون تشكيل' : 'تطبيق التشكيل'}
          </button>
        </div>
      </div>

      {/* App Store CTA */}
      <a
        href={TASHKEEL_APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 rounded-xl bg-surface border border-border-strong px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-ink hover:bg-elevated transition-colors"
      >
        <span>
          {isRtl ? 'احصل على التطبيق الكامل للنصوص الطويلة' : 'Get the full app for custom text'}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default TashkeelDemo;
