export type StatKey =
  | 'xo_user_wins'
  | 'chess_user_wins'
  | 'coin_heads'
  | 'coin_tails'
  | 'connect4_user_wins'
  | 'memory_match_clears';

export interface PortfolioStats {
  xo_user_wins: number;
  chess_user_wins: number;
  coin_heads: number;
  coin_tails: number;
  connect4_user_wins: number;
  memory_match_clears: number;
}

const REQUEST_TIMEOUT_MS = 4000;
const ABACUS_BASE = 'https://abacus.jasoncameron.dev';
const ABACUS_NAMESPACE = 'zyadwkhedr.github.io';
const STAT_KEYS: StatKey[] = [
  'xo_user_wins',
  'chess_user_wins',
  'coin_heads',
  'coin_tails',
  'connect4_user_wins',
  'memory_match_clears',
];

function getSupabaseConfig() {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
  return url && key ? { url, key } : null;
}

async function fetchJsonWithTimeout<T>(url: string, init?: RequestInit): Promise<T | null> {
  if (typeof window === 'undefined') return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function normalizeStatsRow(row: Partial<PortfolioStats> | null | undefined): PortfolioStats | null {
  if (!row) return null;
  const toInt = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  return {
    xo_user_wins: toInt(row.xo_user_wins),
    chess_user_wins: toInt(row.chess_user_wins),
    coin_heads: toInt(row.coin_heads),
    coin_tails: toInt(row.coin_tails),
    connect4_user_wins: toInt(row.connect4_user_wins),
    memory_match_clears: toInt(row.memory_match_clears),
  };
}

async function fetchAbacusValue(mode: 'get' | 'hit', key: StatKey): Promise<number | null> {
  const data = await fetchJsonWithTimeout<{ value?: unknown }>(`${ABACUS_BASE}/${mode}/${ABACUS_NAMESPACE}/${key}`);
  return typeof data?.value === 'number' && Number.isFinite(data.value) && data.value >= 0
    ? Math.floor(data.value)
    : null;
}

export async function getGlobalStats(): Promise<PortfolioStats | null> {
  const sb = getSupabaseConfig();
  if (sb) {
    const rows = await fetchJsonWithTimeout<Partial<PortfolioStats>[]>(
      `${sb.url}/rest/v1/portfolio_stats?id=eq.1&select=${STAT_KEYS.join(',')}`,
      { headers: { apikey: sb.key, Authorization: `Bearer ${sb.key}` } }
    );
    const normalized = normalizeStatsRow(rows?.[0]);
    if (normalized) return normalized;
  }

  const values = await Promise.all(STAT_KEYS.map((k) => fetchAbacusValue('get', k)));
  if (values.every((v) => v === null)) return null;
  return {
    xo_user_wins: values[0] ?? 0,
    chess_user_wins: values[1] ?? 0,
    coin_heads: values[2] ?? 0,
    coin_tails: values[3] ?? 0,
    connect4_user_wins: values[4] ?? 0,
    memory_match_clears: values[5] ?? 0,
  };
}

export async function incrementStat(statKey: StatKey): Promise<number | null> {
  const sb = getSupabaseConfig();
  if (sb) {
    const row = await fetchJsonWithTimeout<Partial<PortfolioStats>>(
      `${sb.url}/rest/v1/rpc/increment_stat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
        },
        body: JSON.stringify({ stat_key: statKey }),
      }
    );
    const normalized = normalizeStatsRow(row);
    if (normalized) return normalized[statKey];
  }

  return fetchAbacusValue('hit', statKey);
}

export const incrementGlobalStat = incrementStat;
