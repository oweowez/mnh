import Link from "next/link";
import Arcs from "./Arcs";
import RoundPhoto from "./RoundPhoto";

export interface Crumb { href?: string; label: string }

/**
 * En-tête commun des pages intérieures : fil d'Ariane, titre, chapô, zone libre (méta, recherche…).
 * `image` : photo ronde à droite (chemin renvoyé par findImage) ; sans elle, les arcs décoratifs.
 */
export default function PageHead({
  crumbs, title, lead, image, children,
}: {
  crumbs: Crumb[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: string | null;
  children?: React.ReactNode;
}) {
  return (
    <div className={`page-head${image ? " page-head--photo" : ""}`}>
      {!image && <Arcs tone="light" />}
      <div className="container">
        {image && <RoundPhoto src={image} sizes="300px" priority />}
        <nav aria-label="Fil d'Ariane">
          <ol className="breadcrumb">
            <li><Link href="/">Accueil</Link></li>
            {crumbs.map((c, i) => (
              <li key={i}>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {/* Le <span> porte le bloc marine du titre (signature fondation-mnh.fr). */}
        <h1><span>{title}</span></h1>
        {lead && <p className="page-lead">{lead}</p>}
        {children}
      </div>
    </div>
  );
}
