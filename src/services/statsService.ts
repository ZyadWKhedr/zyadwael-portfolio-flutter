export type StatKey =
  | 'xo_user_wins'
  | 'xo_user_losses'
  | 'chess_user_wins'
  | 'chess_user_losses'
  | 'coin_heads'
  | 'coin_tails'
  | 'connect4_user_wins'
  | 'connect4_user_losses'
  | 'memory_match_clears'
  | 'airhockey_user_wins'
  | 'airhockey_user_losses';

export interface PortfolioStats {
  xo_user_wins: number;
  xo_user_losses: number;
  chess_user_wins: number;
  chess_user_losses: number;
  coin_heads: number;
  coin_tails: number;
  connect4_user_wins: number;
  connect4_user_losses: number;
  memory_match_clears: number;
  airhockey_user_wins: number;
  airhockey_user_losses: number;
  reaction_fastest_ms: number | null;
}

export type AnyStatKey = StatKey | 'reaction_fastest_ms';
type StatsListener = (key: AnyStatKey, serverValue: number | null) => void;

const REQUEST_TIMEOUT_MS = 4000;
const ABACUS_BASE = 'https://abacus.jasoncameron.dev';
const ABACUS_NAMESPACE = 'zyadwkhedr.github.io';

const SUPABASE_BASE_KEYS: StatKey[] = [
  'xo_user_wins',
  'xo_user_losses',
  'chess_user_wins',
  'chess_user_losses',
  'coin_heads',
  'coin_tails',
  'connect4_user_wins',
  'connect4_user_losses',
  'memory_match_clears',
];

const STAT_KEYS: StatKey[] = [
  ...SUPABASE_BASE_KEYS,
  'airhockey_user_wins',
  'airhockey_user_losses',
];

const listeners = new Set<StatsListener>();

export function subscribeStats(listener: StatsListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners(key: AnyStatKey, serverValue: number | null) {
  listeners.forEach((fn) => fn(key, serverValue));
}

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
  const rawFastest = row.reaction_fastest_ms;
  const fastest =
    typeof rawFastest === 'number' && Number.isFinite(rawFastest) && rawFastest >= 100
      ? Math.floor(rawFastest)
      : null;

  return {
    xo_user_wins: toInt(row.xo_user_wins),
    xo_user_losses: toInt(row.xo_user_losses),
    chess_user_wins: toInt(row.chess_user_wins),
    chess_user_losses: toInt(row.chess_user_losses),
    coin_heads: toInt(row.coin_heads),
    coin_tails: toInt(row.coin_tails),
    connect4_user_wins: toInt(row.connect4_user_wins),
    connect4_user_losses: toInt(row.connect4_user_losses),
    memory_match_clears: toInt(row.memory_match_clears),
    airhockey_user_wins: toInt(row.airhockey_user_wins),
    airhockey_user_losses: toInt(row.airhockey_user_losses),
    reaction_fastest_ms: fastest,
  };
}

async function fetchAbacusValue(mode: 'get' | 'hit', key: StatKey): Promise<number | null> {
  if (typeof window === 'undefined') return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${ABACUS_BASE}/${mode}/${ABACUS_NAMESPACE}/${key}`, { signal: controller.signal });
    if (mode === 'get' && res.status === 404) return 0;
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    return typeof data?.value === 'number' && Number.isFinite(data.value) && data.value >= 0
      ? Math.floor(data.value)
      : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function getGlobalStats(): Promise<PortfolioStats | null> {
  const sb = getSupabaseConfig();
  if (sb) {
    const selectFull = [...STAT_KEYS, 'reaction_fastest_ms'].join(',');
    const rows = await fetchJsonWithTimeout<Partial<PortfolioStats>[]>(
      `${sb.url}/rest/v1/portfolio_stats?id=eq.1&select=${selectFull}`,
      { headers: { apikey: sb.key, Authorization: `Bearer ${sb.key}` } }
    );
    const fullNormalized = normalizeStatsRow(rows?.[0]);
    if (fullNormalized) return fullNormalized;

    const baseRows = await fetchJsonWithTimeout<Partial<PortfolioStats>[]>(
      `${sb.url}/rest/v1/portfolio_stats?id=eq.1&select=${SUPABASE_BASE_KEYS.join(',')}`,
      { headers: { apikey: sb.key, Authorization: `Bearer ${sb.key}` } }
    );
    const baseNormalized = normalizeStatsRow(baseRows?.[0]);
    if (baseNormalized) {
      const [ahWins, ahLosses] = await Promise.all([
        fetchAbacusValue('get', 'airhockey_user_wins'),
        fetchAbacusValue('get', 'airhockey_user_losses'),
      ]);
      return {
        ...baseNormalized,
        airhockey_user_wins: ahWins ?? 0,
        airhockey_user_losses: ahLosses ?? 0,
      };
    }
  }

  const values = await Promise.all(STAT_KEYS.map((k) => fetchAbacusValue('get', k)));
  if (values.every((v) => v === null)) return null;
  return {
    xo_user_wins: values[0] ?? 0,
    xo_user_losses: values[1] ?? 0,
    chess_user_wins: values[2] ?? 0,
    chess_user_losses: values[3] ?? 0,
    coin_heads: values[4] ?? 0,
    coin_tails: values[5] ?? 0,
    connect4_user_wins: values[6] ?? 0,
    connect4_user_losses: values[7] ?? 0,
    memory_match_clears: values[8] ?? 0,
    airhockey_user_wins: values[9] ?? 0,
    airhockey_user_losses: values[10] ?? 0,
    reaction_fastest_ms: null,
  };
}

export async function incrementStat(statKey: StatKey): Promise<number | null> {
  notifyListeners(statKey, null);
  let resolved: number | null = null;
  const sb = getSupabaseConfig();
  if (sb) {
    const row = await fetchJsonWithTimeout<Partial<PortfolioStats>>(
      `${sb.url}/rest/v1/rpc/increment_stat`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: sb.key, Authorization: `Bearer ${sb.key}` },
        body: JSON.stringify({ stat_key: statKey }),
      }
    );
    const normalized = normalizeStatsRow(row);
    if (normalized && typeof row?.[statKey] === 'number') resolved = normalized[statKey];
  }
  if (resolved === null) resolved = await fetchAbacusValue('hit', statKey);
  if (resolved !== null) notifyListeners(statKey, resolved);
  return resolved;
}

export async function submitReactionRecord(ms: number): Promise<number | null> {
  if (!Number.isFinite(ms) || ms < 100 || ms > 60000) return null;
  const cleanMs = Math.round(ms);
  const sb = getSupabaseConfig();
  if (!sb) return null;

  const updated = await fetchJsonWithTimeout<number | null>(
    `${sb.url}/rest/v1/rpc/update_reaction_fastest_ms`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: sb.key, Authorization: `Bearer ${sb.key}` },
      body: JSON.stringify({ new_ms: cleanMs }),
    }
  );
  if (typeof updated === 'number' && Number.isFinite(updated) && updated >= 100) {
    notifyListeners('reaction_fastest_ms', updated);
    return updated;
  }
  return null;
}

export const incrementGlobalStat = incrementStat;
