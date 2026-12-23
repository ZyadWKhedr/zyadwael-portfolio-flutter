import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { queryAssistant, type AssistantMessage } from '@/services/assistantService';
import { AiChatPanel } from './AiChatPanel';

export const AiAssistant: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const greeting = isArabic
      ? 'أهلاً بك! يمكنك سؤالي عن تطبيقات زياد المنشورة (شطرنج الجراند ماستر، وقرعة، وتشكيل، وأُفُق)، أو معمارية فلاتر، أو التوفر للعمل.'
      : "Hi! Ask me about Zyad's shipped apps (Grandmaster Chess, Call It, Tashkeel, Ufuq), Flutter architecture, or availability.";

    setMessages((prev) => {
      if (prev.length <= 1) {
        return [{ role: 'assistant', content: greeting }];
      }
      return prev;
    });
  }, [isArabic]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const starterPrompts = [
    t('aiAssistant.starter1', 'What does Zyad specialize in?'),
    t('aiAssistant.starter2', 'Tell me about his Flutter Clean Architecture'),
    t('aiAssistant.starter3', 'How does he integrate AI into mobile apps?'),
    t('aiAssistant.starter4', 'Is Zyad available for freelance or contract roles?'),
  ];

  const handleSend = async (queryText?: string) => {
    const query = (queryText || input).trim();
    if (!query || isLoading) return;

    const historySnapshot = messages;
    const userMessage: AssistantMessage = { role: 'user', content: query };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    let streamedIntoBubble = false;

    const result = await queryAssistant(query, historySnapshot, isArabic, (partial) => {
      if (!partial) return;
      setIsLoading(false);
      setMessages((prev) => {
        if (!streamedIntoBubble) {
          streamedIntoBubble = true;
          return [...prev, { role: 'assistant', content: partial }];
        }
        const next = [...prev];
        next[next.length - 1] = { role: 'assistant', content: partial };
        return next;
      });
    });

    setMessages((prev) => {
      if (streamedIntoBubble) {
        const next = [...prev];
        next[next.length - 1] = { role: 'assistant', content: result.reply };
        return next;
      }
      return [...prev, { role: 'assistant', content: result.reply }];
    });
    setIsLoading(false);

    if (result.action === 'open_contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <aside
        aria-label={t('aiAssistant.title', 'Portfolio Assistant')}
        className="fixed bottom-4 end-4 sm:bottom-5 sm:end-5 z-40"
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="btn-tactile touch-target flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-surface border border-border-strong text-ink shadow-card hover:bg-elevated transition-colors"
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? t('aiAssistant.closeAria', 'Close assistant')
              : t('aiAssistant.triggerAria', 'Open AI Portfolio Assistant')
          }
        >
          {isOpen ? (
            <X className="w-4 h-4 shrink-0" />
          ) : (
            <MessageSquare className="w-4 h-4 shrink-0" />
          )}
          <span className="font-mono text-xs font-semibold">
            {isOpen
              ? isArabic ? 'إغلاق' : 'Close'
              : isArabic ? 'اسأل المساعد' : 'Ask AI'}
          </span>
        </button>
      </aside>

      {isOpen && (
        <AiChatPanel
          isArabic={isArabic}
          messages={messages}
          input={input}
          isLoading={isLoading}
          starterPrompts={starterPrompts}
          messagesEndRef={messagesEndRef}
          inputRef={inputRef}
          onInputChange={setInput}
          onSend={handleSend}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default AiAssistant;
