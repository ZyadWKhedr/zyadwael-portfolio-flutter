import {
  getTimeoutOrFallbackReply,
  matchInstantKnowledge,
} from '@/data/assistantKnowledge';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface QueryAssistantResult {
  reply: string;
  action?: 'open_contact' | null;
  isFallback?: boolean;
}

const STREAM_TIMEOUT_MS = 6000;

function sanitizeDashes(text: string): string {
  return text
    .split(/(https?:\/\/\S+)/g)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part
            .replace(/\s*[—–]\s*/g, ', ')
            .replace(/\s+-\s+/g, ', ')
            .replace(/(?<=\S)-(?=\S)/g, ' ')
    )
    .join('');
}

export async function queryAssistant(
  prompt: string,
  history: AssistantMessage[] = [],
  isArabic = false,
  onStreamUpdate?: (partialReply: string) => void
): Promise<QueryAssistantResult> {
  const trimmed = prompt.trim();

  // Instant grounded response for suggested chips & common portfolio topics (zero network wait)
  const instant = matchInstantKnowledge(trimmed, isArabic);
  if (instant) {
    return {
      reply: sanitizeDashes(instant.reply),
      action: instant.action ?? null,
      isFallback: false,
    };
  }

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
  if (!supabaseUrl || !supabaseKey) {
    const fallback = getTimeoutOrFallbackReply(trimmed, isArabic, false);
    return { reply: sanitizeDashes(fallback.reply), action: fallback.action ?? null, isFallback: true };
  }

  const messagesPayload: AssistantMessage[] = [
    ...history.slice(-6),
    { role: 'user', content: trimmed },
  ];

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), STREAM_TIMEOUT_MS);

  try {
    const response = await fetch(`${supabaseUrl}/functions/v1/portfolio-assistant`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({ messages: messagesPayload, stream: true }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/event-stream') || !response.body) {
      const data = await response.json();
      const raw = String(data?.reply || data?.response || data?.message || '');
      if (!raw) throw new Error('Empty response');
      return {
        reply: sanitizeDashes(raw),
        action: data?.action === 'open_contact' ? 'open_contact' : null,
        isFallback: false,
      };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let accumulated = '';
    let action: 'open_contact' | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        const clean = line.trim();
        if (!clean.startsWith('data:')) continue;
        const payloadStr = clean.slice(5).trim();
        if (!payloadStr || payloadStr === '[DONE]') continue;
        try {
          const payload = JSON.parse(payloadStr);
          if (typeof payload.delta === 'string' && payload.delta) {
            accumulated += payload.delta;
            onStreamUpdate?.(sanitizeDashes(accumulated.replace(/\[ACTION:OPEN_CONTACT\]/gi, '').trim()));
          }
          if (payload.action === 'open_contact') action = 'open_contact';
        } catch {
          // Ignore incomplete JSON line
        }
      }
    }

    const finalText = sanitizeDashes(
      accumulated.replace(/\[ACTION:OPEN_CONTACT\]/gi, '').trim()
    );
    if (!finalText) throw new Error('Empty stream');
    return { reply: finalText, action, isFallback: false };
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === 'AbortError';
    const fallback = getTimeoutOrFallbackReply(trimmed, isArabic, timedOut);
    return {
      reply: sanitizeDashes(fallback.reply),
      action: fallback.action ?? null,
      isFallback: true,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
