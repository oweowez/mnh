import type { Profession } from "@/lib/repo";
import { findImage } from "@/lib/images";
import PhotoCard from "./PhotoCard";

/** Photo attendue : public/images/professions/<slug>.jpg (voir docs/prompts-images.md). */
export default function ProfessionCard({
  profession, count, compact = false, priority = false,
}: {
  profession: Profession;
  count?: number;
  /** Sans description : pour les grilles serrées (accueil). */
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <PhotoCard
      href={`/professions/${profession.slug}`}
      title={profession.name}
      text={compact ? undefined : profession.short_desc}
      label={count ? `${count} thématique${count > 1 ? "s" : ""}` : undefined}
      foot="Voir la fiche"
      image={findImage("professions", profession.slug)}
      priority={priority}
    />
  );
}
