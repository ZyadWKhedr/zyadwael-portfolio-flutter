import { getAssetUrl } from '@/lib/utils';

export interface MatchAppCard {
  pairId: string;
  label: string;
  src: string;
  bg: string;
  cover?: boolean;
}

export interface ShuffledCard extends MatchAppCard {
  uid: number;
}

export const MATCH_PAIR_COUNT = 8;

const APP_PAIRS: MatchAppCard[] = [
  { pairId: 'chess', label: 'Grandmaster Chess', src: getAssetUrl('assets/images/projects/chess/chess-play-icon.webp'), bg: 'bg-[#F5F4EE]' },
  { pairId: 'call-it', label: 'Call It', src: getAssetUrl('assets/images/projects/call-it/call-it-icon.jpg'), bg: 'bg-[#111214]', cover: true },
  { pairId: 'tashkeel', label: 'Tashkeel', src: getAssetUrl('assets/images/projects/tashkeel/tashkeel-icon.webp'), bg: 'bg-[#0D6E64]', cover: true },
  { pairId: 'ufuq', label: 'Ufuq', src: getAssetUrl('assets/images/projects/ufuq/ufuq-icon.png'), bg: 'bg-[#0E3F31]', cover: true },
  { pairId: 'alex-metro', label: 'Alex Metro', src: getAssetUrl('assets/images/projects/alex-metro/alex-metro-icon.jpg'), bg: 'bg-[#081B29]', cover: true },
  { pairId: 'amoomy', label: 'Amoomy', src: getAssetUrl('assets/images/projects/amoomy/amoomy-icon.png'), bg: 'bg-[#241B4B]', cover: true },
  { pairId: 'raval', label: 'Raval', src: getAssetUrl('assets/images/projects/raval/raval-icon.png'), bg: 'bg-[#2C2520]', cover: true },
  { pairId: 'waqoudi', label: 'Waqoudi', src: getAssetUrl('assets/images/projects/wofoodi/wofoodi-icon.png'), bg: 'bg-[#093832]', cover: true },
];

export function buildShuffledDeck(): ShuffledCard[] {
  const deck = [...APP_PAIRS, ...APP_PAIRS].map((item, idx) => ({ ...item, uid: idx }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function formatMatchClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}
