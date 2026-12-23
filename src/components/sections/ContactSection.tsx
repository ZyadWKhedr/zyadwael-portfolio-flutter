import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ContactForm } from './ContactForm';

const EMAIL = 'ziad.w.khedr@gmail.com';

export const ContactSection: React.FC = () => {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="scroll-mt-20 pt-14 pb-8 md:pt-20 md:pb-10">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl space-y-8 text-start"
        >
          <div className="space-y-3 max-w-reading">
            <div className="type-overline text-ink-muted font-mono">
              {t('contact.eyebrow', 'CONTACT')}
            </div>

            <h2 className="type-h2 font-display text-ink tracking-tight">
              {t('contact.title', 'Get in touch')}
            </h2>

            <p className="type-body text-ink-secondary leading-relaxed">
              {t(
                'contact.subtitle',
                'Open to Flutter product builds, contract roles, mobile architecture consulting, and on-device ML work.'
              )}
            </p>
          </div>

          <ContactForm recipientEmail={EMAIL} />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
