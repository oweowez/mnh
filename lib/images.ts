import fs from "fs";
import path from "path";

/**
 * Images du site public, déposées à la main dans `public/images/<dossier>/<nom>.<ext>`.
 * Rien n'est obligatoire : tant qu'un fichier manque, le composant affiche un motif de remplacement.
 * La liste des fichiers attendus et les prompts pour les générer sont dans `docs/prompts-images.md`.
 */
export type ImageFolder = "professions" | "thematiques" | "recherches" | "pages";

const ROOT = path.join(process.cwd(), "public", "images");
const EXTENSIONS = ["webp", "jpg", "jpeg", "png", "avif"];

/**
 * Chemin public de l'image si elle existe, sinon null. `name` : le slug de la fiche, ou un nom de page.
 * Le suffixe `?v=` change dès que le fichier est remplacé : sans lui, le site (qui garde en mémoire ses
 * versions redimensionnées) et les navigateurs continueraient d'afficher l'ancienne image du même nom.
 * Ce suffixe est autorisé par `images.localPatterns` dans next.config.mjs.
 */
export function findImage(folder: ImageFolder, name: string): string | null {
  if (!/^[a-z0-9-]+$/.test(name)) return null;
  for (const ext of EXTENSIONS) {
    try {
      const { mtimeMs } = fs.statSync(path.join(ROOT, folder, `${name}.${ext}`));
      return `/images/${folder}/${name}.${ext}?v=${Math.floor(mtimeMs / 1000).toString(36)}`;
    } catch {
      // pas de fichier avec cette extension : on essaie la suivante
    }
  }
  return null;
}
