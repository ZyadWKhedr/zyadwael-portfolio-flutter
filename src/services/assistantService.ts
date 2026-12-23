import { matchPortfolioKnowledge } from '@/data/assistantKnowledge';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface QueryAssistantResult {
  reply: string;
  action?: 'open_contact' | null;
  isFallback?: boolean;
}

export async function queryAssistant(
  prompt: string,
  history: AssistantMessage[] = [],
  isArabic = false
): Promise<QueryAssistantResult> {
  const trimmed = prompt.trim();
  const messagesPayload: AssistantMessage[] = [
    ...history.slice(-6),
    { role: 'user', content: trimmed },
  ];

  try {
    const { supabase } = await import('@/integrations/supabase/client');
    const { data, error } = await supabase.functions.invoke('portfolio-assistant', {
      body: { messages: messagesPayload },
    });

    if (error) {
      throw error;
    }

    const reply = data?.reply || data?.response || data?.message;
    if (!reply) {
      throw new Error('Empty response from AI assistant service');
    }

    return {
      reply,
      action: data?.action === 'open_contact' ? 'open_contact' : null,
      isFallback: false,
    };
  } catch {
    const fallback = matchPortfolioKnowledge(trimmed, isArabic);
    return {
      reply: fallback.reply,
      action: fallback.action ?? null,
      isFallback: true,
    };
  }
}
