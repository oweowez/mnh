"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/**
 * Rangée de cartes à faire défiler horizontalement (au doigt, au pavé tactile ou avec les flèches),
 * comme le carrousel des publications de fondation-mnh.fr.
 */
export default function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  return (
    <div className="carousel" role="group" aria-label={label}>
      <div className="carousel-track" ref={track} onScroll={update}>
        {children}
      </div>
      <div className="carousel-nav">
        <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label="Cartes précédentes">
          <Icon name="back" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label="Cartes suivantes">
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
