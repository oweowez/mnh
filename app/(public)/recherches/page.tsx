import PageHead from "@/components/PageHead";
import StudyCard from "@/components/StudyCard";
import { findImage } from "@/lib/images";
import { listStudies } from "@/lib/repo";

export const dynamic = "force-dynamic";
export const metadata = { title: "Recherches & projets" };

export default async function RecherchesPage() {
  const studies = await listStudies();
  return (
    <>
      <PageHead
        crumbs={[{ label: "Recherches & projets" }]}
        title="Recherches et projets soutenus"
        lead="La bibliothèque des travaux soutenus ou valorisés par la Fondation MNH. Ces projets n'ont pas tous le même objectif ni le même niveau de maturité, mais ils permettent progressivement de construire une vision plus large de la santé des professionnels."
        image={findImage("pages", "recherches")}
      >
        <div className="page-meta">
          <span className="tag tag--white">{studies.length} travaux référencés</span>
        </div>
      </PageHead>
      <section className="section">
        <div className="container">
          <div className="grid grid-3 grid--cards">
            {studies.map((s, i) => <StudyCard key={s.id} study={s} priority={i < 3} />)}
          </div>
        </div>
      </section>
    </>
  );
}
