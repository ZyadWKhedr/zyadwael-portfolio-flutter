import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ArrowUpDown, MapPin, Clock, TrainFront } from 'lucide-react';
import { MiniAppBackButton } from './MiniAppBackButton';

const APP_STORE_URL = 'https://apps.apple.com/eg/app/alex-metro/id6842909421';

interface Station {
  id: string;
  en: string;
  ar: string;
  km: number;
}

const STATIONS: Station[] = [
  { id: 'abu-qir', en: 'Abu Qir', ar: 'أبو قير', km: 0 },
  { id: 'touson', en: 'Touson', ar: 'طوسون', km: 1.8 },
  { id: 'maamoura', en: 'Al-Maamoura', ar: 'المعمورة', km: 3.4 },
  { id: 'montazah', en: 'Montazah', ar: 'المنتزه', km: 5.5 },
  { id: 'mandara', en: 'El-Mandara', ar: 'المندرة', km: 6.9 },
  { id: 'miami', en: 'Miami', ar: 'ميامي', km: 9.2 },
  { id: 'sidi-bishr', en: 'Sidi Bishr', ar: 'سيدي بشر', km: 10.6 },
  { id: 'victoria', en: 'Victoria', ar: 'فيكتوريا', km: 12.9 },
  { id: 'sidi-gaber', en: 'Sidi Gaber', ar: 'سيدي جابر', km: 17.4 },
  { id: 'sporting', en: 'Sporting', ar: 'سبورتنج', km: 18.6 },
  { id: 'cleopatra', en: 'Cleopatra', ar: 'كليوباترا', km: 19.6 },
  { id: 'hadra', en: 'El-Hadra', ar: 'الحضرة', km: 20.5 },
  { id: 'misr', en: 'Misr Station', ar: 'محطة مصر', km: 21.7 },
];

interface AlexMetroDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

export const AlexMetroDemo: React.FC<AlexMetroDemoProps> = ({ isRtl, onBack }) => {
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(8);

  const handleSwap = () => {
    setFromIdx(toIdx);
    setToIdx(fromIdx);
  };

  const trip = useMemo(() => {
    const start = Math.min(fromIdx, toIdx);
    const end = Math.max(fromIdx, toIdx);
    const slice = STATIONS.slice(start, end + 1);
    const ordered = fromIdx <= toIdx ? slice : [...slice].reverse();
    const stops = Math.abs(toIdx - fromIdx);
    const distance = Math.abs(STATIONS[toIdx].km - STATIONS[fromIdx].km).toFixed(1);
    const minutes = stops === 0 ? 0 : Math.max(2, Math.round(stops * 2.1));
    return { ordered, stops, distance, minutes };
  }, [fromIdx, toIdx]);

  const selectClass =
    'w-full rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#0F2436] px-2.5 py-1.5 text-xs font-medium text-[#0B1B29] dark:text-[#F4F6F8] focus:outline-none focus:border-[#D99B00]';

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-3.5 pt-2 pb-6 bg-[#F4F6F8] dark:bg-[#081724] text-[#0B1B29] dark:text-[#F4F6F8] text-start">
      <div className="space-y-2.5 min-h-0 flex flex-col flex-1">
        {/* Compact Header (top-left universal back button) */}
        <div dir="ltr" className="flex items-center justify-between gap-2 pb-2 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="auto" />
            <span className="w-6 h-6 rounded-md bg-[#0B1B29] text-[#F5B700] flex items-center justify-center shrink-0">
              <TrainFront className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 text-start">
              <div className="font-display font-bold text-xs leading-tight truncate">
                {isRtl ? 'مترو الإسكندرية · المرحلة ١' : 'Alexandria Metro · Phase 1'}
              </div>
              <div className="text-[10px] font-mono opacity-65">
                {isRtl ? '٢٠ محطة · ٢١.٧ كم' : '20 stations · 21.7 km'}
              </div>
            </div>
          </div>
        </div>

        {/* Station Selectors */}
        <div className="rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#0D2132] p-2.5 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase opacity-60 w-9 shrink-0">
              {isRtl ? 'من' : 'From'}
            </span>
            <select
              value={fromIdx}
              onChange={(e) => setFromIdx(Number(e.target.value))}
              aria-label={isRtl ? 'محطة الانطلاق' : 'From station'}
              className={selectClass}
            >
              {STATIONS.map((s, idx) => (
                <option key={s.id} value={idx}>
                  {isRtl ? s.ar : s.en}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase opacity-60 w-9 shrink-0">
              {isRtl ? 'إلى' : 'To'}
            </span>
            <select
              value={toIdx}
              onChange={(e) => setToIdx(Number(e.target.value))}
              aria-label={isRtl ? 'محطة الوصول' : 'To station'}
              className={selectClass}
            >
              {STATIONS.map((s, idx) => (
                <option key={s.id} value={idx}>
                  {isRtl ? s.ar : s.en}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleSwap}
              aria-label={isRtl ? 'تبديل المحطتين' : 'Swap stations'}
              className="p-1.5 rounded-lg border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 shrink-0 transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#D99B00]" />
            </button>
          </div>
        </div>

        {/* Trip Stats */}
        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="rounded-lg bg-white/80 dark:bg-[#0D2132] border border-black/10 dark:border-white/10 py-1.5 px-1">
            <div className="text-xs font-bold font-mono text-[#D99B00]">{trip.stops}</div>
            <div className="text-[9px] opacity-65">{isRtl ? 'محطات' : 'Stops'}</div>
          </div>
          <div className="rounded-lg bg-white/80 dark:bg-[#0D2132] border border-black/10 dark:border-white/10 py-1.5 px-1">
            <div className="text-xs font-bold font-mono flex items-center justify-center gap-0.5">
              <Clock className="w-3 h-3 text-[#D99B00]" />
              <span>{trip.minutes}m</span>
            </div>
            <div className="text-[9px] opacity-65">{isRtl ? 'الوقت التقديري' : 'Est. time'}</div>
          </div>
          <div className="rounded-lg bg-white/80 dark:bg-[#0D2132] border border-black/10 dark:border-white/10 py-1.5 px-1">
            <div className="text-xs font-bold font-mono flex items-center justify-center gap-0.5">
              <MapPin className="w-3 h-3 text-[#D99B00]" />
              <span>{trip.distance}</span>
            </div>
            <div className="text-[9px] opacity-65">{isRtl ? 'كم' : 'km'}</div>
          </div>
        </div>

        {/* Vertical Schematic Line */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar rounded-xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-[#0D2132] p-3">
          {trip.ordered.length <= 1 ? (
            <div className="text-xs opacity-65 text-center py-4">
              {isRtl ? 'اختر محطة وصول مختلفة لعرض المسار.' : 'Select a different destination station.'}
            </div>
          ) : (
            <div className="relative ps-5 space-y-2.5">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 start-[7px] w-[2px] bg-[#D99B00]/75 rounded-full"
              />
              {trip.ordered.map((station, i) => {
                const isEndpoint = i === 0 || i === trip.ordered.length - 1;
                return (
                  <div key={station.id} className="relative flex items-center justify-between text-xs">
                    <span
                      aria-hidden="true"
                      className={`absolute -start-[17px] rounded-full border-2 border-[#D99B00] ${
                        isEndpoint
                          ? 'w-3 h-3 bg-[#F5B700]'
                          : 'w-2 h-2 -start-[15px] bg-white dark:bg-[#0D2132]'
                      }`}
                    />
                    <span className={isEndpoint ? 'font-bold' : 'opacity-80'}>
                      {isRtl ? station.ar : station.en}
                    </span>
                    <span className="text-[10px] font-mono opacity-55">
                      {station.km.toFixed(1)} km
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 rounded-full bg-[#0B1B29] dark:bg-[#F5B700] text-[#F5B700] dark:text-[#0B1B29] px-3.5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
      >
        <span>{isRtl ? 'حمّل Alex Metro' : 'Download Alex Metro'}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default AlexMetroDemo;
