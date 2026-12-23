const ABACUS_BASE = 'https://abacus.jasoncameron.dev';
const ABACUS_NAMESPACE = 'zyadwkhedr.github.io';
const ABACUS_KEY = 'portfolio-visitors';

const COUNTAPI_BASE = 'https://countapi.mileshilliard.com/api/v1';
const COUNTAPI_KEY = 'zyadwael_portfolio_visitors';

const SESSION_COUNTED_KEY = 'portfolio_visitor_counted';
const SESSION_VALUE_KEY = 'portfolio_visitor_count';
const REQUEST_TIMEOUT_MS = 5000;

let inFlightRequest: Promise<number | null> | null = null;

async function fetchCountFromUrl(url: string): Promise<number | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return null;
    const data = (await response.json()) as { value?: unknown };
    if (typeof data?.value === 'number' && Number.isFinite(data.value) && data.value > 0) {
      return Math.floor(data.value);
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function resolveVisitorCount(): Promise<number | null> {
  if (typeof window === 'undefined') return null;

  let alreadyCounted = false;
  let cachedCount: number | null = null;

  try {
    alreadyCounted = window.sessionStorage.getItem(SESSION_COUNTED_KEY) === '1';
    const rawCached = window.sessionStorage.getItem(SESSION_VALUE_KEY);
    if (rawCached) {
      const parsed = Number(rawCached);
      if (Number.isFinite(parsed) && parsed > 0) {
        cachedCount = Math.floor(parsed);
      }
    }
  } catch {
    // Ignore storage access errors (e.g. restricted browsing mode)
  }

  const mode = alreadyCounted ? 'get' : 'hit';

  const count =
    (await fetchCountFromUrl(`${ABACUS_BASE}/${mode}/${ABACUS_NAMESPACE}/${ABACUS_KEY}`)) ??
    (await fetchCountFromUrl(`${COUNTAPI_BASE}/${mode}/${COUNTAPI_KEY}`));

  if (count !== null) {
    try {
      window.sessionStorage.setItem(SESSION_COUNTED_KEY, '1');
      window.sessionStorage.setItem(SESSION_VALUE_KEY, String(count));
    } catch {
      // Ignore storage write errors
    }
    return count;
  }

  return cachedCount;
}

export function getOrIncrementVisitorCount(): Promise<number | null> {
  if (!inFlightRequest) {
    inFlightRequest = resolveVisitorCount().finally(() => {
      inFlightRequest = null;
    });
  }
  return inFlightRequest;
}
