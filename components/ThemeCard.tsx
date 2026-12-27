import type { Theme } from "@/lib/repo";
import { findImage } from "@/lib/images";
import PhotoCard from "./PhotoCard";

/** Photo attendue : public/images/thematiques/<slug>.jpg (voir docs/prompts-images.md). */
export default function ThemeCard({
  theme, count, compact = false, priority = false,
}: {
  theme: Theme;
  /** Nombre de professions documentées sur cette thématique. */
  count?: number;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <PhotoCard
      href={`/thematiques/${theme.slug}`}
      title={theme.name}
      text={compact ? undefined : theme.description}
      label={count ? `${count} profession${count > 1 ? "s" : ""}` : undefined}
      foot={count === 0 ? "À venir" : "Lire la synthèse"}
      image={findImage("thematiques", theme.slug)}
      tone="marine"
      priority={priority}
    />
  );
}
