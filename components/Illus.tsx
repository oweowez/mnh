import Image from "next/image";

/**
 * Illustration présentée comme un tirage papier (bord blanc, légèrement de travers).
 * Sans fichier, un aplat aux couleurs de la charte avec des anneaux de papier la remplace.
 * Format carré par défaut : les illustrations en papier découpé ont leur motif au centre.
 */
export default function Illus({
  src, mark, className = "", sizes = "(max-width: 960px) 70vw, 380px", priority = false,
}: {
  src: string | null;
  /** Repère affiché dans le motif de remplacement (un numéro, par exemple). */
  mark?: string;
  className?: string;
  sizes?: string;
  /** Visible dès l'arrivée sur la page : chargée en priorité. */
  priority?: boolean;
}) {
  return (
    <div className={`illus${src ? "" : " is-empty"}${className ? ` ${className}` : ""}`} aria-hidden="true">
      {src ? <Image src={src} alt="" fill sizes={sizes} priority={priority} /> : mark && <span className="illus-mark">{mark}</span>}
    </div>
  );
}
