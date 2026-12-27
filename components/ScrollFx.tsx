"use client";

import { useEffect } from "react";

/**
 * Éléments qui apparaissent au défilement.
 * Doit rester aligné sur la liste `:is(...)` de la section « Apparitions au défilement » de globals.css :
 * la feuille de style masque ces éléments tant qu'ils n'ont pas reçu `data-in`, ce script le leur donne.
 */
const TARGETS = [
  ".section-head", ".fiches-intro", ".fiche", ".empty-state", ".results-summary", ".results-group > h2",
  ".duo > :first-child", ".duo > .round-photo", ".split > *", ".container > .prose",
  ".grid > *", ".chips > *", ".stack > *", ".chain > *", ".carousel-track > *", ".fx",
].join(", ");
const SELECTOR = `#contenu :is(${TARGETS}), .site-footer .foot-grid > *`;

/** Écart entre deux éléments qui entrent à l'écran en même temps (cartes d'une même rangée…). */
const STAGGER_MS = 70;

/**
 * Animations liées au défilement du site public : apparition progressive des blocs
 * et en-tête compact dès que la page a défilé (`html[data-scrolled]`). Ne rend rien.
 */
export default function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fx = "1";
    // Signale au script d'amorçage de SiteHeader que les apparitions sont bien prises en charge.
    (window as Window & { __mnhFx?: boolean }).__mnhFx = true;

    const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const show = (el: HTMLElement, rank = 0) => {
      el.style.setProperty("--d", `${Math.min(rank, 8) * STAGGER_MS}ms`);
      el.dataset.in = "1";
    };

    let observer: IntersectionObserver | null = null;
    let mutations: MutationObserver | null = null;
    let frame = 0;

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => show(el));
    } else {
      const seen = new WeakSet<Element>();
      const io = new IntersectionObserver(
        (entries) => {
          // Visible, ou déjà dépassé (page ouverte sur une ancre) : dans les deux cas on affiche.
          const entering = entries
            .filter((e) => e.isIntersecting || e.boundingClientRect.top < 0)
            .map((e) => e.target as HTMLElement)
            .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
          entering.forEach((el, rank) => {
            show(el, rank);
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -6% 0px" }
      );
      const scan = () => {
        frame = 0;
        document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
          if (seen.has(el) || el.dataset.in) return;
          seen.add(el);
          io.observe(el);
        });
      };
      scan();
      // Les changements de page (navigation côté client) ajoutent de nouveaux blocs à surveiller.
      mutations = new MutationObserver(() => {
        if (!frame) frame = requestAnimationFrame(scan);
      });
      mutations.observe(document.body, { childList: true, subtree: true });
      observer = io;
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      mutations?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.fx;
      root.removeAttribute("data-scrolled");
    };
  }, []);

  return null;
}
