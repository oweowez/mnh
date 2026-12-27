"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const LINKS = [
  { href: "/professions", label: "Professions" },
  { href: "/thematiques", label: "Thématiques" },
  { href: "/comprendre", label: "Comprendre les enjeux" },
  { href: "/recherches", label: "Recherches & projets" },
];

/**
 * Zone droite de l'en-tête, sur le modèle de fondation-mnh.fr :
 * une rangée de liens secondaires sur le bandeau, puis les rubriques dans une pilule blanche.
 */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Le menu mobile se referme à chaque changement de page.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div id="site-nav" className={`header-zone${open ? " is-open" : ""}`}>
        <div className="header-top">
          <a href="https://fondation-mnh.fr" target="_blank" rel="noopener noreferrer" className="header-link">
            Le site de la Fondation<Icon name="external" />
          </a>
          <span className="header-sep" aria-hidden="true" />
          <form className="nav-search" action="/recherche" method="get" role="search">
            <Icon name="search" />
            <input type="search" name="q" placeholder="Rechercher" aria-label="Rechercher dans la base de connaissances" />
          </form>
        </div>
        <nav className="site-nav" aria-label="Navigation principale">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          {/* Visible seulement en-tête compact (page défilée), quand la rangée du haut est repliée. */}
          <Link href="/recherche" className="nav-search-link" aria-label="Rechercher">
            <Icon name="search" />
          </Link>
        </nav>
      </div>
    </>
  );
}
