import PageHead from "@/components/PageHead";
import ThemeCard from "@/components/ThemeCard";
import { findImage } from "@/lib/images";
import { listThemes, publishedCounts } from "@/lib/repo";

export const dynamic = "force-dynamic";
export const metadata = { title: "Explorer par thématique" };

export default async function ThemesPage() {
  const [themes, counts] = await Promise.all([listThemes(), publishedCounts()]);
  return (
    <>
      <PageHead
        crumbs={[{ label: "Thématiques" }]}
        title="Explorer par thématique"
        lead="Une lecture croisée des travaux : pour chaque sujet, ce que la recherche apprend d'une profession à l'autre."
        image={findImage("pages", "thematiques")}
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-3 grid--cards">
            {themes.map((t, i) => (
              <ThemeCard key={t.id} theme={t} count={counts.byTheme[t.id] ?? 0} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
