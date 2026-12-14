'use client';

import { useEffect, useRef, ReactNode, ElementType } from 'react';

/** Fades its content in once it scrolls into view. Respects reduced motion via CSS. */
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }: { children: ReactNode; as?: ElementType; className?: string; delay?: number } & Record<string, unknown>) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-visible'); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    io.observe(el);
    // Never leave content hidden: show it after a short while regardless
    const t = setTimeout(() => el.classList.add('is-visible'), 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}
