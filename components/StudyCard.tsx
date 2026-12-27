import type { Study } from "@/lib/repo";
import { findImage } from "@/lib/images";
import PhotoCard from "./PhotoCard";

/**
 * Carte d'un travail de recherche, sur le modèle des « projets soutenus » de fondation-mnh.fr :
 * étiquette de statut ou de date sur la photo, titre, type de travail à côté du bouton.
 * Photo attendue : public/images/recherches/<slug>.jpg (voir docs/prompts-images.md).
 */
export default function StudyCard({
  study, compact = false, priority = false,
}: {
  study: Pick<Study, "slug" | "ref_num" | "name" | "full_title" | "type" | "date_label">;
  /** Sans le titre complet : pour les résultats de recherche. */
  compact?: boolean;
  priority?: boolean;
}) {
  const type = study.type ? study.type.charAt(0).toUpperCase() + study.type.slice(1) : "Voir le projet";
  return (
    <PhotoCard
      href={`/recherches/${study.slug}`}
      title={study.name}
      text={compact ? undefined : study.full_title}
      label={study.date_label || undefined}
      kicker={study.ref_num !== null ? `Référence ${study.ref_num}` : undefined}
      mark={study.ref_num !== null ? String(study.ref_num).padStart(2, "0") : undefined}
      foot={type}
      image={findImage("recherches", study.slug)}
      centered
      priority={priority}
    />
  );
}
