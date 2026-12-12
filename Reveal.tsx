'use client';

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

/**
 * Scroll reveal. Content renders visible (SSR / no-JS safe). After mount,
 * only elements that start BELOW the viewport are hidden, then revealed once
 * on entry — so nothing already on screen ever flashes.
 * `index` staggers siblings.
 */
export function Reveal({
  as: Tag = 'div', index = 0, className, children,
}: { as?: ElementType; index?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return; // stay visible
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) return; // already in view

    setState('hidden');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('shown');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={state === 'idle' ? undefined : state}
      style={{ '--i': index } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
