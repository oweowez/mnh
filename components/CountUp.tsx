"use client";

import { useEffect, useRef } from "react";

/**
 * Chiffre qui se compte de 0 à sa valeur quand il entre à l'écran.
 * Le rendu serveur contient la valeur finale : sans JavaScript ou avec
 * « réduire les animations », le chiffre s'affiche simplement.
 */
export default function CountUp({ value, duration = 1400, delay = 0 }: { value: number; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      el.textContent = "0";
      timer = setTimeout(run, delay);
    });
    io.observe(el);

    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value, duration, delay]);

  // Largeur réservée : le chiffre ne pousse pas ses voisins pendant le décompte.
  return <span ref={ref} className="count-up" style={{ minWidth: `${String(value).length}ch` }}>{value}</span>;
}
