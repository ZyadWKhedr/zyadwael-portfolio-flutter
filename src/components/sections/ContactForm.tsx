import React, { useState } from 'react';
import { Send, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { sendContactMessage } from '@/services/contactService';

interface ContactFormProps {
  recipientEmail: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ recipientEmail }) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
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

    const result = await sendContactMessage({ name, email, subject, message });
    setIsSubmitting(false);

    if (!result.success) {
      setSubmitStatus('error');
      setErrorMessage(result.error || t('contact.failed', 'Could not connect to the mail dispatch service.'));
      toast.error(t('contact.failed', 'Message delivery failed. You can use direct email below.'));
      return;
    }

    setSubmitStatus('success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    toast.success(t('contact.successText', 'Message sent! Zyad will respond within 24–48 hours.'));
  };

  const handleMailtoFallback = () => {
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      subject.trim() || 'Software Engineering Inquiry'
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoUrl;
  };

  if (submitStatus === 'success') {
    return (
      <div className="pt-6 border-t border-border-subtle py-8 text-center space-y-4">
        <div className="w-11 h-11 rounded-full bg-elevated text-ink flex items-center justify-center mx-auto border border-border-strong">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-ink">
            {t('contact.successTitle', 'Message sent successfully')}
          </h3>
          <p className="text-xs text-ink-secondary mt-1.5 max-w-sm mx-auto leading-relaxed">
            {t('contact.successText', "Thank you for reaching out. Your message has been delivered to Zyad's inbox, and he will respond within 24–48 hours.")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSubmitStatus('idle')}
          className="btn-tactile px-4 py-2 text-xs font-semibold rounded-md border border-border-strong bg-surface hover:bg-elevated text-ink transition-colors"
        >
          {t('contact.sendAnother', 'Send another message')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pt-6 border-t border-border-subtle space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-trap">Website</label>
        <input id="website-trap" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5 text-start">
            {t('contact.nameLabel', 'Your Name')} <span className="text-ink">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('contact.namePlaceholder', 'Your name')}
            disabled={isSubmitting}
            className="w-full px-3.5 py-2.5 rounded-md border border-border-strong bg-surface text-ink text-xs font-sans focus:outline-none focus:border-ink disabled:opacity-50 text-start"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5 text-start">
            {t('contact.emailLabel', 'Your Email')} <span className="text-ink">*</span>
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
            className="w-full px-3.5 py-2.5 rounded-md border border-border-strong bg-surface text-ink text-xs font-sans focus:outline-none focus:border-ink disabled:opacity-50 text-start"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5 text-start">
          {t('contact.subjectLabel', 'Subject / Topic')}
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t('contact.subjectPlaceholder', 'Flutter app, contract role, or architecture question')}
          disabled={isSubmitting}
          className="w-full px-3.5 py-2.5 rounded-md border border-border-strong bg-surface text-ink text-xs font-sans focus:outline-none focus:border-ink disabled:opacity-50 text-start"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5 text-start">
          {t('contact.messageLabel', 'Message')} <span className="text-ink">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('contact.messagePlaceholder', 'Project scope, timeline, or question...')}
          disabled={isSubmitting}
          className="w-full px-3.5 py-2.5 rounded-md border border-border-strong bg-surface text-ink text-xs font-sans focus:outline-none focus:border-ink resize-none disabled:opacity-50 text-start"
        />
      </div>

      {submitStatus === 'error' && (
        <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-xs text-red-500 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1 text-start">
            <div>{errorMessage || t('contact.failed', 'Failed to send message.')}</div>
            <button type="button" onClick={handleMailtoFallback} className="font-semibold underline hover:text-red-400 block">
              {t('contact.mailtoFallback', 'Send via default email app instead →')}
            </button>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-tactile touch-target w-full flex items-center justify-center gap-2 py-3 px-6 rounded-md bg-accent text-accent-fg font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
    </form>
  );
};
