import React, { useEffect } from 'react';
import { ArrowUp, X, Loader2, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AssistantMessage } from '@/services/assistantService';

interface AiChatPanelProps {
  isArabic: boolean;
  messages: AssistantMessage[];
  input: string;
  isLoading: boolean;
  starterPrompts: string[];
  messagesEndRef: React.RefObject<HTMLDivElement>;
  inputRef: React.RefObject<HTMLTextAreaElement>;
  onInputChange: (value: string) => void;
  onSend: (queryText?: string) => void;
  onClose: () => void;
}

const MAX_TEXTAREA_HEIGHT = 132;

export const AiChatPanel: React.FC<AiChatPanelProps> = ({
  isArabic,
  messages,
  input,
  isLoading,
  starterPrompts,
  messagesEndRef,
  inputRef,
  onInputChange,
  onSend,
  onClose,
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    if (el.scrollHeight > MAX_TEXTAREA_HEIGHT) {
      el.style.height = `${MAX_TEXTAREA_HEIGHT}px`;
      el.style.overflowY = 'auto';
    } else {
      el.style.height = `${el.scrollHeight}px`;
      el.style.overflowY = 'hidden';
    }
  }, [input, inputRef]);

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div
      role="dialog"
      dir={isArabic ? 'rtl' : 'ltr'}
      aria-label={t('aiAssistant.title', 'Zyad Wael AI')}
      aria-modal="true"
      className="fixed bottom-20 end-4 sm:end-5 w-[calc(100vw-2rem)] sm:w-[390px] h-[480px] max-h-[calc(100dvh-6.5rem)] rounded-2xl bg-surface border border-border-strong shadow-card flex flex-col z-50 overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-subtle bg-canvas flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-start">
          <Terminal className="w-4 h-4 text-ink-muted shrink-0" />
          <div>
            <h3 className="font-display text-xs font-bold text-ink">
              {t('aiAssistant.title', isArabic ? 'مساعد زياد وائل' : 'Portfolio Assistant')}
            </h3>
            <span className="text-[11px] font-mono text-ink-muted block">
              {t('aiAssistant.status', isArabic ? 'معلومات موثقة من المعرض' : 'Grounded in portfolio facts')}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="touch-target p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-elevated transition-colors"
          aria-label={t('aiAssistant.closeAria', 'Close assistant')}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3 text-xs font-sans text-start">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed text-start ${
                msg.role === 'user'
                  ? 'bg-accent text-accent-fg'
                  : 'bg-elevated border border-border-subtle text-ink'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-ink-muted text-xs font-mono">
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            <span>{isArabic ? 'جاري التحقق...' : 'Thinking...'}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Starter Prompts */}
      {messages.length <= 2 && (
        <div className="px-4 py-2.5 border-t border-border-subtle bg-canvas/60 flex flex-wrap gap-1.5 text-start">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onSend(prompt)}
              className="text-start px-2.5 py-1 rounded-full bg-surface border border-border-subtle text-[11px] font-mono text-ink-secondary hover:border-border-strong hover:text-ink transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Claude / ChatGPT-Style Unified Auto-Growing Composer */}
      <div className="p-3 border-t border-border-subtle bg-surface">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
          className="flex items-end gap-2 rounded-[24px] border border-border-strong bg-canvas ps-4 pe-1.5 py-1.5 transition-all focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15"
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDownInput}
            placeholder={
              isArabic
                ? 'اسأل عن تطبيقات زياد أو جاهزيته...'
                : t('aiAssistant.placeholder', "Ask about Zyad's apps or availability...")
            }
            disabled={isLoading}
            className="flex-1 min-w-0 py-1.5 bg-transparent border-0 text-ink placeholder:text-ink-muted text-xs leading-5 font-sans resize-none overflow-hidden no-scrollbar focus:outline-none focus-visible:outline-none disabled:opacity-50 text-start"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-8 h-8 rounded-full bg-accent text-accent-fg hover:bg-accent-hover flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed shrink-0"
            aria-label={isArabic ? 'إرسال' : 'Send message'}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
