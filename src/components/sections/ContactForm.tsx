import React, { useState } from 'react';
import { Send, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { sendContactMessage } from '@/services/contactService';

interface ContactFormProps {
  recipientEmail: string;
}

const INPUT_CLASS =
  'w-full rounded-[10px] px-[14px] py-[12px] border text-sm font-sans transition-colors focus:outline-none disabled:opacity-50 text-start bg-white/[0.06] border-white/[0.14] text-[#F7F7F5] placeholder:text-white/[0.45] focus:border-white/75 focus-visible:outline-white dark:bg-white dark:border-black/[0.14] dark:text-[#111111] dark:placeholder:text-black/[0.45] dark:focus:border-[#111111] dark:focus-visible:outline-[#111111]';

const LABEL_CLASS =
  'block text-[11px] font-mono uppercase tracking-wider text-[#F7F7F5]/75 dark:text-[#111111]/75 mb-1.5 text-start';

export const ContactForm: React.FC<ContactFormProps> = ({ recipientEmail }) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setSubmitStatus('success');
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage(t('contact.fillRequired', 'Please fill in your name, email, and message.'));
      setSubmitStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage(t('contact.validEmail', 'Please enter a valid email address.'));
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const result = await sendContactMessage({ name, email, subject: '', message });
    setIsSubmitting(false);

    if (!result.success) {
      setSubmitStatus('error');
      setErrorMessage(result.error || t('contact.failed', 'Could not connect to the mail dispatch service.'));
      toast.error(t('contact.failed', 'Message delivery failed. You can use direct email.'));
      return;
    }

    setSubmitStatus('success');
    setName('');
    setEmail('');
    setMessage('');
    toast.success(t('contact.successText', 'Message sent! Zyad will respond within 24–48 hours.'));
  };

  const handleMailtoFallback = () => {
    const url = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      'Software Engineering Inquiry'
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = url;
  };

  if (submitStatus === 'success') {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="w-11 h-11 rounded-full bg-[#F7F7F5] text-[#141414] dark:bg-[#111111] dark:text-[#FAFAFA] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-[#F7F7F5] dark:text-[#111111]">
            {t('contact.successTitle', 'Message sent successfully')}
          </h3>
          <p className="text-xs text-[#F7F7F5]/75 dark:text-[#111111]/80 mt-1.5 max-w-sm mx-auto leading-relaxed">
            {t(
              'contact.successText',
              "Thank you for reaching out. Your message has been delivered to Zyad's inbox, and he will respond within 24–48 hours."
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitStatus('idle')}
          className="px-5 py-2.5 text-xs font-semibold rounded-full border border-white/25 text-[#F7F7F5] hover:bg-white/10 dark:border-black/25 dark:text-[#111111] dark:hover:bg-black/5 transition-colors"
        >
          {t('contact.sendAnother', 'Send another message')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-trap">Website</label>
        <input id="website-trap" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={LABEL_CLASS}>
            {t('contact.nameLabel', 'Your Name')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('contact.namePlaceholder', 'Your name')}
            disabled={isSubmitting}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            {t('contact.emailLabel', 'Your Email')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('contact.emailPlaceholder', 'you@example.com')}
            disabled={isSubmitting}
            dir="ltr"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          {t('contact.messageLabel', 'Message')} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('contact.messagePlaceholder', 'Project scope, timeline, or question...')}
          disabled={isSubmitting}
          className={`${INPUT_CLASS} resize-none`}
        />
      </div>

      {submitStatus === 'error' && (
        <div className="p-3 rounded-[10px] bg-red-500/15 border border-red-400/30 text-xs text-[#FCA5A5] dark:bg-red-500/10 dark:border-red-600/25 dark:text-[#991B1B] flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1 text-start">
            <div>{errorMessage || t('contact.failed', 'Failed to send message.')}</div>
            <button type="button" onClick={handleMailtoFallback} className="font-semibold underline hover:opacity-80 block">
              {t('contact.mailtoFallback', 'Send via default email app instead →')}
            </button>
          </div>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-tactile touch-target inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-full bg-[#F7F7F5] text-[#141414] hover:bg-white dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#27272A] text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t('contact.sending', 'Sending message...')}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{t('contact.submit', 'Send message')}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
