import React from 'react';
import { Send, X, Loader2, Terminal } from 'lucide-react';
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

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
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
      className="fixed bottom-20 end-4 sm:end-5 w-[calc(100vw-2rem)] sm:w-[390px] h-[480px] max-h-[calc(100dvh-6.5rem)] rounded-xl bg-surface border border-border-strong shadow-card flex flex-col z-50 overflow-hidden"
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
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs font-sans text-start">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3.5 py-2.5 leading-relaxed text-start ${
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
              className="text-start px-2.5 py-1 rounded-md bg-surface border border-border-subtle text-[11px] font-mono text-ink-secondary hover:border-border-strong hover:text-ink transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-border-subtle bg-surface">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
          className="flex items-center gap-2"
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDownInput}
            placeholder={t(
              'aiAssistant.placeholder',
              isArabic
                ? 'اسأل عن تطبيقات زياد، أو أسلوبه المعماري، أو توفره للعمل...'
                : "Ask about Zyad's apps, architecture, or availability..."
            )}
            disabled={isLoading}
            className="flex-1 px-3 py-2 rounded-md border border-border-strong bg-canvas text-ink text-xs font-sans focus:outline-none focus:border-ink resize-none disabled:opacity-50 text-start"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="touch-target px-3 py-2 rounded-md bg-accent text-accent-fg hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            aria-label={isArabic ? 'إرسال' : 'Send message'}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
