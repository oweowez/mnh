import Link from "next/link";
import ScrollFx from "./ScrollFx";
import SiteNav from "./SiteNav";

const FX_BOOT =
  "document.documentElement.dataset.fx='1';" +
  "setTimeout(function(){if(!window.__mnhFx)delete document.documentElement.dataset.fx},5000)";

/**
 * En-tête du site public, sur le modèle de fondation-mnh.fr : bandeau marine, grand logo blanc,
 * rubriques dans une pilule blanche à cheval sur le bas du bandeau.
 * Porte aussi les animations au défilement (ScrollFx).
 */
export default function SiteHeader() {
  return (
    <header className="site-header">
      {/* Posé avant le premier affichage : les blocs animés ne clignotent pas au chargement.
          Filet de sécurité : si ScrollFx ne démarre pas, tout redevient visible au bout de 5 s. */}
      <script dangerouslySetInnerHTML={{ __html: FX_BOOT }} />
      <ScrollFx />
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      {/* Le bandeau se resserre quand la page défile ; <header> garde sa hauteur pour ne pas décaler le contenu. */}
      <div className="header-band">
        <div className="container inner">
          <Link href="/" className="brand" aria-label="Fondation MNH — Accueil">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo/logo-mnh.svg" alt="Fondation MNH" width={195} height={46} />
          </Link>
          <SiteNav />
        </div>
      </div>
    </header>
  );
}
