import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info, Radio, RotateCcw } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';
import { MiniAppBackButton } from './MiniAppBackButton';

interface UfuqDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const APP_STORE_URL = 'https://apps.apple.com/id/app/ufuq/id6821979552';
const DHIKR = ['سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'اللَّهُ أَكْبَرُ'];

export const UfuqDemo: React.FC<UfuqDemoProps> = ({ isRtl, onBack }) => {
  const [tab, setTab] = useState<'home' | 'tasbeeh'>('home');
  const [count, setCount] = useState(0);
  const [dhikrIdx, setDhikrIdx] = useState(0);

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3 pt-1.5 pb-6 bg-[#F8F6EF] text-[#164A3A] overflow-y-auto no-scrollbar gap-2">
      {/* Header */}
      <div dir="ltr" className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="light" />
          <Link
            to="/ufuq/"
            aria-label={isRtl ? 'دراسة حالة أفق' : 'Ufuq case study'}
            title={isRtl ? 'دراسة حالة أفق' : 'Case study'}
            className="w-7 h-7 rounded-full bg-black/[0.05] hover:bg-black/10 flex items-center justify-center text-[#164A3A] transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="inline-flex p-0.5 rounded-lg bg-[#EAE6D8] text-[10px] font-semibold">
          <button
            type="button"
            onClick={() => setTab('home')}
            className={`px-2.5 py-1 rounded-md transition-colors ${tab === 'home' ? 'bg-white text-[#164A3A] shadow-2xs' : 'text-[#5E6158]'}`}
          >
            {isRtl ? 'الرئيسية' : 'Home'}
          </button>
          <button
            type="button"
            onClick={() => setTab('tasbeeh')}
            className={`px-2.5 py-1 rounded-md transition-colors ${tab === 'tasbeeh' ? 'bg-white text-[#164A3A] shadow-2xs' : 'text-[#5E6158]'}`}
          >
            {isRtl ? 'المسبحة' : 'Tasbeeh'}
          </button>
        </div>

        <span className="font-arabic font-bold text-sm text-[#164A3A]">أُفُق</span>
      </div>

      {/* Viewport */}
      {tab === 'home' ? (
        <div className="flex-1 min-h-0 flex flex-col gap-2">
          <div className="relative flex-1 min-h-0 rounded-2xl overflow-hidden border border-[#E6E1D3] bg-white">
            <img
              src={getAssetUrl('assets/images/projects/ufuq/ufuq-screen-home.webp')}
              alt={isRtl ? 'واجهة تطبيق أفق' : 'Ufuq home interface'}
              className="w-full h-full object-cover object-top"
              draggable={false}
            />
          </div>
          <div className="rounded-xl bg-white border border-[#E6E1D3] px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] shrink-0">
            <span className="inline-flex items-center gap-1.5 font-medium truncate">
              <Radio className="w-3.5 h-3.5 text-[#B5A36A] shrink-0" />
              <span className="truncate">{isRtl ? 'المصحف · المواقيت · إذاعة القاهرة' : 'Offline Quran · Prayer Times · Cairo Radio'}</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col justify-between rounded-2xl bg-white border border-[#E6E1D3] p-3.5 text-center">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCount(0)}
              className="inline-flex items-center gap-1 text-[10.5px] text-[#77796F] hover:text-[#164A3A]"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isRtl ? 'تصفير' : 'Reset'}</span>
            </button>
            <div className="flex gap-1">
              {DHIKR.map((d, idx) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDhikrIdx(idx)}
                  className={`px-2 py-0.5 rounded-md font-arabic text-[10px] border transition-colors ${
                    dhikrIdx === idx
                      ? 'bg-[#164A3A] border-[#164A3A] text-white'
                      : 'bg-[#F8F6EF] border-[#E6E1D3] text-[#164A3A]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="mx-auto w-36 h-36 rounded-full bg-[#164A3A] hover:bg-[#123B2E] active:scale-[0.96] transition-transform text-white flex flex-col items-center justify-center shadow-lg border-4 border-[#B5A36A]/70 cursor-pointer"
          >
            <span className="font-mono text-3xl font-bold tabular-nums">{count}</span>
            <span className="font-arabic text-xs text-[#E8DAA8] mt-1">{DHIKR[dhikrIdx]}</span>
          </button>

          <p className="text-[10.5px] text-[#77796F]">
            {isRtl ? 'اضغط للتسبيح · الهدف ٣٣' : 'Tap circle to count · Target 33'}
          </p>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="grid grid-cols-2 gap-1.5 shrink-0 text-[10.5px] font-semibold">
        <Link
          to="/ufuq/"
          className="rounded-xl bg-white border border-[#E6E1D3] hover:border-[#B5A36A] px-2.5 py-2 text-center text-[#164A3A] transition-colors"
        >
          {isRtl ? 'دراسة الحالة' : 'Case Study'}
        </Link>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-[#164A3A] hover:bg-[#11382C] text-white px-2.5 py-2 inline-flex items-center justify-center gap-1 transition-colors"
        >
          <span>{isRtl ? 'App Store' : 'Download'}</span>
          <ArrowUpRight className="w-3 h-3 shrink-0" />
        </a>
      </div>
    </div>
  );
};

export default UfuqDemo;
