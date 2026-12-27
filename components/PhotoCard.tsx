import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";

/**
 * Carte sur le modèle de fondation-mnh.fr : une photo, chevauchée en bas à droite par un bloc de couleur
 * (titre, barre jaune, texte) qui se termine par un bouton rond jaune.
 * Sans photo, la zone image affiche un aplat de couleur avec les cercles de la charte.
 */
export default function PhotoCard({
  href, title, text, label, kicker, mark, foot, image, tone = "yellow", centered = false, priority = false,
}: {
  href: string;
  title: string;
  text?: string;
  /** Étiquette jaune posée sur le coin de la photo. */
  label?: string;
  /** Petite mention au-dessus du titre (numéro de référence d'un travail de recherche). */
  kicker?: string;
  /** Grand repère affiché dans le motif de remplacement, tant qu'il n'y a pas de photo. */
  mark?: string;
  /** Texte à gauche du bouton rond. */
  foot?: string;
  image: string | null;
  /** Couleur du bloc : jaune pâle (professions) ou marine (thématiques). */
  tone?: "yellow" | "marine";
  /** Illustration au motif centré (travaux de recherche) : le bloc de texte recouvre moins l'image. */
  centered?: boolean;
  /** Photo visible dès l'arrivée sur la page (première rangée) : chargée en priorité. */
  priority?: boolean;
}) {
  return (
    <Link href={href} className={`pcard pcard--${tone}${centered ? " pcard--centered" : ""}`}>
      <div className={`pcard-media${image ? "" : " is-empty"}`}>
        <div className="pcard-img">
          {image && <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1080px) 45vw, 360px" priority={priority} />}
          {!image && mark && <span className="pcard-mark" aria-hidden="true">{mark}</span>}
        </div>
        {label && <span className="pcard-label">{label}</span>}
      </div>
      <div className="pcard-box">
        {kicker && <span className="pcard-kicker">{kicker}</span>}
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        <div className="pcard-foot">
          <span>{foot}</span>
          <span className="pcard-go"><Icon name="eye" /></span>
        </div>
      </div>
    </Link>
  );
}
