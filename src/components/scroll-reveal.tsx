'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Apparition progressive des éléments marqués data-reveal lorsqu’ils arrivent à l’écran.
// Tout élément déjà dépassé est aussi révélé, même après un défilement rapide.
// Sans JavaScript, ou si l’utilisateur préfère réduire les animations, tout reste visible normalement.
export function ScrollReveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pending = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
    let frame = 0;
    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.88;
      pending = pending.filter(node => {
        if (node.getBoundingClientRect().top < limit) { node.classList.add('is-visible'); return false; }
        return true;
      });
      if (!pending.length) stop();
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(check); };
    const stop = () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
    check();
    document.documentElement.classList.add('reveal-ready');
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { stop(); if (frame) window.cancelAnimationFrame(frame); };
  }, [path]);
  return null;
}
