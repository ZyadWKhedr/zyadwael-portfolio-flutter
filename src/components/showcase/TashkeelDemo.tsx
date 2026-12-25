import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Copy, Check, ClipboardPaste, Trash2, Info, Clock, SlidersHorizontal } from 'lucide-react';
import { MiniAppBackButton } from './MiniAppBackButton';

interface TashkeelDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const PRESETS: Record<string, string> = {
  'العلم نور والجهل ظلام': 'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ',
  'من جد وجد ومن زرع حصد': 'مَنْ جَدَّ وَجَدَ وَمَنْ زَرَعَ حَصَدَ',
  'اللغة العربية بحر واسع من البيان': 'اللُّغَةُ الْعَرَبِيَّةُ بَحْرٌ وَاسِعٌ مِنَ الْبَيَانِ',
};

const PRESET_KEYS = Object.keys(PRESETS);
const TASHKEEL_APP_STORE =
  'https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466';

export const TashkeelDemo: React.FC<TashkeelDemoProps> = ({ isRtl, onBack }) => {
  const [inputText, setInputText] = useState(PRESET_KEYS[0]);
  const [outputText, setOutputText] = useState(PRESETS[PRESET_KEYS[0]]);
  const [presetIdx, setPresetIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const trimmed = inputText.trim();
  const charCount = inputText.length;
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const wordLabel = wordCount >= 3 && wordCount <= 10 ? 'كلمات' : 'كلمة';

  const vocalize = (text: string) => {
    const clean = text.trim();
    setOutputText(clean ? (PRESETS[clean] ?? clean) : '');
  };

  const handleCyclePreset = () => {
    const nextIdx = (presetIdx + 1) % PRESET_KEYS.length;
    handleSelectPreset(PRESET_KEYS[nextIdx], nextIdx);
  };

  const handleSelectPreset = (key: string, idx: number) => {
    setPresetIdx(idx);
    setInputText(key);
    setOutputText(PRESETS[key]);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div dir="rtl" className="flex-1 min-h-0 flex flex-col justify-between px-3 pt-1.5 pb-6 bg-[#F7F6F2] text-[#1C1E1C] overflow-y-auto no-scrollbar gap-2">
      {/* Top Bar (forced LTR so circular Back button always sits top-left) */}
      <div dir="ltr" className="flex items-center justify-between px-0.5 shrink-0">
        <div className="flex items-center gap-2 text-[#4B504E]">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="light" />
          <Link to="/tashkeel/" aria-label={isRtl ? 'دراسة حالة تشكيل' : 'Tashkeel case study'} title={isRtl ? 'دراسة الحالة' : 'Case study'} className="hover:text-[#106D60] transition-colors">
            <Info className="w-3.5 h-3.5" />
          </Link>
          <a href={TASHKEEL_APP_STORE} target="_blank" rel="noopener noreferrer" aria-label="History" className="hover:text-[#106D60] transition-colors">
            <Clock className="w-3.5 h-3.5" />
          </a>
          <a href={TASHKEEL_APP_STORE} target="_blank" rel="noopener noreferrer" aria-label="Settings" className="hover:text-[#106D60] transition-colors">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </a>
        </div>
        <span className="font-arabic font-bold text-base text-[#1C1E1C]">شكّل</span>
      </div>

      {/* Input Card */}
      <div className="rounded-2xl bg-white border border-[#E5E3DC] p-2.5 space-y-2 shrink-0">
        <div className="flex items-center justify-between text-[11px] font-arabic">
          <button type="button" onClick={handleCyclePreset} className="inline-flex items-center gap-1 text-[#4B504E] hover:text-[#106D60] font-medium transition-colors">
            <ClipboardPaste className="w-3.5 h-3.5" />
            <span>لصق</span>
          </button>
          <button type="button" onClick={handleClear} className="inline-flex items-center gap-1 text-[#C93B3B] hover:opacity-80 font-medium transition-opacity">
            <Trash2 className="w-3.5 h-3.5" />
            <span>مسح</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1">
          {PRESET_KEYS.map((key, idx) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectPreset(key, idx)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-arabic border transition-colors ${
                inputText === key
                  ? 'bg-[#106D60]/10 border-[#106D60]/40 text-[#106D60] font-semibold'
                  : 'bg-[#F7F6F2] border-[#E5E3DC] text-[#5C615F] hover:border-[#C8C5BC]'
              }`}
            >
              {key.split(' ').slice(0, 2).join(' ')}...
            </button>
          ))}
        </div>

        <textarea
          rows={2}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="اكتب أو اختر جملة للتشكيل..."
          className="w-full rounded-xl bg-[#FAF9F6] border border-[#ECEAE3] p-2 text-xs font-arabic leading-relaxed text-[#1C1E1C] focus:outline-none focus:border-[#106D60] resize-none"
        />

        <div className="text-[10px] font-arabic text-[#7A7E7C] text-start" dir="rtl">
          {charCount} حرف · {wordCount} {wordLabel}
        </div>
      </div>

      {/* Output Card */}
      <div className="rounded-2xl bg-white border border-[#E5E3DC] p-2.5 space-y-1.5 shrink-0">
        <div className="flex items-center justify-between text-[11px] font-arabic">
          <div className="flex items-center gap-1.5 font-semibold text-[#1C1E1C]">
            <span className="w-2 h-2 rounded-full bg-[#D99B38] shrink-0" />
            <span>النص بعد التشكيل</span>
          </div>
          <button type="button" onClick={handleCopy} disabled={!outputText} className="inline-flex items-center gap-1 text-[#4B504E] hover:text-[#106D60] disabled:opacity-40 transition-colors">
            {copied ? <Check className="w-3.5 h-3.5 text-[#106D60]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </button>
        </div>

        <div className="rounded-xl bg-[#FAF9F6] border border-[#ECEAE3] p-2.5 min-h-[54px] flex items-center">
          <p className={`font-arabic text-sm leading-loose ${outputText ? 'text-[#1C1E1C] font-semibold' : 'text-[#9A9E9C] text-xs'}`}>
            {outputText || 'ستظهر النتائج المشكولة هنا...'}
          </p>
        </div>
      </div>

      {/* Bottom Action Bar + Primary Teal Button */}
      <div className="flex items-center justify-between gap-2 px-1 shrink-0">
        <button type="button" onClick={() => vocalize(inputText)} className="w-11 h-11 rounded-full bg-[#106D60] hover:bg-[#0C574D] text-white font-arabic font-bold text-xs flex items-center justify-center shrink-0 transition-colors">
          شكّل
        </button>
        <div className="flex items-center gap-4 text-[10px] font-arabic text-[#5C615F]">
          <button type="button" onClick={handleCyclePreset} className="flex flex-col items-center gap-0.5 hover:text-[#106D60]">
            <ClipboardPaste className="w-3.5 h-3.5" /><span>لصق</span>
          </button>
          <button type="button" onClick={handleCopy} disabled={!outputText} className="flex flex-col items-center gap-0.5 hover:text-[#106D60] disabled:opacity-40">
            <Copy className="w-3.5 h-3.5" /><span>نسخ</span>
          </button>
          <button type="button" onClick={handleClear} className="flex flex-col items-center gap-0.5 hover:text-[#C93B3B]">
            <Trash2 className="w-3.5 h-3.5" /><span>مسح</span>
          </button>
        </div>
      </div>

      {/* Compact App Store CTA */}
      <a
        href={TASHKEEL_APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 rounded-full bg-white border border-[#E5E3DC] px-3.5 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#1C1E1C] hover:bg-[#EFECE4] transition-colors whitespace-nowrap"
      >
        <span>{isRtl ? 'حمّل تطبيق تشكيل' : 'Download Tashkeel'}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default TashkeelDemo;
