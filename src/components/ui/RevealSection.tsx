import React, { useEffect, useRef } from 'react';

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight, trigger-once section entrance wrapper using native IntersectionObserver.
 * Keeps initial SSR / above-the-fold content visible immediately without scroll-jacking.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    if (!('IntersectionObserver' in window)) return;

    el.classList.add('reveal-pending');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.classList.remove('reveal-pending');
          el.classList.add('reveal-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
