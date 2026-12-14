'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, select, summary, label, [role="button"], [role="tab"], input[type="checkbox"], input[type="radio"], input[type="range"]';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';

/**
 * A modern animated cursor for computers with a mouse: a small green dot that follows the pointer
 * exactly, and a soft ring that trails behind it and grows over links and buttons.
 * Off on touch phones and tablets and for people who prefer reduced motion (normal cursor there).
 * Over text boxes the normal text cursor comes back so typing feels the same as always.
 */
export default function FancyCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches || !dot.current || !ring.current) return;
    const d = dot.current;
    const r = ring.current;
    const root = document.documentElement;
    root.classList.add('zs-cursor-on');

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      if (!shown) { rx = x; ry = y; shown = true; root.classList.add('zs-cursor-visible'); }
      const t = e.target as Element | null;
      const onText = !!t?.closest?.(TEXT);
      root.classList.toggle('zs-cursor-text', onText);
      r.classList.toggle('is-hover', !onText && !!t?.closest?.(INTERACTIVE));
    };
    const down = () => r.classList.add('is-down');
    const up = () => r.classList.remove('is-down');
    const leave = () => { shown = false; root.classList.remove('zs-cursor-visible'); };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
      root.classList.remove('zs-cursor-on', 'zs-cursor-visible', 'zs-cursor-text');
    };
  }, []);

  return (
    <>
      <div ref={ring} className="zs-cursor-ring" aria-hidden="true" />
      <div ref={dot} className="zs-cursor-dot" aria-hidden="true" />
    </>
  );
}
