import Link from "next/link";
import Carousel from "@/components/Carousel";
import Chain from "@/components/Chain";
import Icon from "@/components/Icon";
import Illus from "@/components/Illus";
import PageHead from "@/components/PageHead";
import RichText, { normalizeText, renderInline } from "@/components/RichText";
import ThemeCard from "@/components/ThemeCard";
import { findImage } from "@/lib/images";
import { contentCountByTheme, getPage, listThemes, studyRefIndex } from "@/lib/repo";

export const dynamic = "force-dynamic";
export const metadata = { title: "Comprendre les enjeux" };

/**
 * Illustration d'un bloc de la page : `public/images/pages/<nom>.jpg` si elle existe (prompts dans
 * docs/prompts-images.md), sinon l'illustration d'un travail de recherche proche du sujet.
 */
function illus(name: string, fallback: string): string | null {
  return findImage("pages", name) ?? findImage("recherches", fallback);
}
/** Illustration de repli de chaque enjeu (par identifiant de page) et de chaque dimension (par rang). */
const ENJEU_FALLBACK: Record<string, string> = {
  "enjeu-humain": "sante-femmes", "enjeu-organisationnel": "valoris", "enjeu-systeme": "vieillissement",
};
const EXPOSITION_FALLBACK = ["tms-evrest", "trailss", "sansas", "addictions-ps", "sops", "wocapreg"];

/** Découpe le corps « expositions multiples » : intro + dimensions « **Titre.** texte ». */
function splitDimensions(body: string): { intro: string[]; dimensions: Array<{ title: string; text: string }> } {
  const intro: string[] = [];
  const dimensions: Array<{ title: string; text: string }> = [];
  for (const para of normalizeText(body).split(/\n\n+/)) {
    const m = para.match(/^\*\*(.+?)\.?\*\*\s*(.*)$/s);
    if (m) dimensions.push({ title: m[1], text: m[2] });
    else intro.push(para);
  }
  return { intro, dimensions };
}

export default async function ComprendrePage() {
  const [intro, humain, organisationnel, systeme, expositions, prudence, themes, refIndex, byTheme] = await Promise.all([
    getPage("comprendre-intro"), getPage("enjeu-humain"), getPage("enjeu-organisationnel"), getPage("enjeu-systeme"),
    getPage("expositions-multiples"), getPage("prudence"), listThemes(), studyRefIndex(), contentCountByTheme(),
  ]);
  const enjeux = [humain, organisationnel, systeme].filter((e) => e !== undefined);
  const dims = expositions ? splitDimensions(expositions.body) : null;
  return (
    <>
      <PageHead
        crumbs={[{ label: "Comprendre les enjeux" }]}
        title="Comprendre les grands enjeux"
        lead={intro?.title ?? "Prendre soin des soignants : un enjeu de santé publique et de fonctionnement du système de soins."}
        image={findImage("pages", "comprendre")}
      />

      {intro && (
        <section className="section">
          <div className="container duo duo--illus">
            <RichText text={intro.body} refs={refIndex} className="prose--lg" />
            <Illus src={illus("comprendre-intro", "soignances")} className="illus--tall fx" priority />
          </div>
        </section>
      )}

      {enjeux.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Ce que montrent les travaux</p>
              <h2 className="section-title">Trois niveaux d&apos;enjeu</h2>
            </div>
            {/* Un enjeu par rangée, illustration et texte en alternance. */}
            <div className="enjeux">
              {enjeux.map((e, i) => (
                <article key={e.slug} className="enjeu fx">
                  <Illus src={illus(e.slug, ENJEU_FALLBACK[e.slug] ?? "")} mark={String(i + 1).padStart(2, "0")} />
                  <div className="enjeu-body">
                    <span className="enjeu-num" aria-hidden="true">{i + 1}</span>
                    <h3>{e.title}</h3>
                    <RichText text={e.body} refs={refIndex} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--teal">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Pourquoi c&apos;est un enjeu collectif</p>
            <h2 className="section-title">Une chaîne d&apos;effets</h2>
            <p className="section-sub">
              Des expositions professionnelles jusqu&apos;à la qualité et la continuité des soins.
            </p>
          </div>
          <Chain />
        </div>
      </section>

      {dims && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">L&apos;exposome professionnel</p>
              <h2 className="section-title">{expositions!.title}</h2>
              {dims.intro.map((p, i) => (
                <p key={i} className="section-sub">{renderInline(p, refIndex)}</p>
              ))}
            </div>
            <div className="grid grid-2 expos">
              {dims.dimensions.map((d, i) => (
                <article key={d.title} className="expo">
                  <Illus
                    src={illus(`exposition-${i + 1}`, EXPOSITION_FALLBACK[i] ?? "")}
                    mark={String(i + 1)} className="illus--sm" sizes="160px"
                  />
                  <div>
                    <h3>{d.title}</h3>
                    <p>{renderInline(d.text, refIndex)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {prudence && (
        <section className="section section--yellow">
          <div className="container split">
            <div>
              <p className="eyebrow">À garder en tête</p>
              <h2 className="section-title">{prudence.title}</h2>
              <Illus src={illus("prudence", "capessa")} className="illus--aside" sizes="300px" />
            </div>
            <RichText text={prudence.body} refs={refIndex} />
          </div>
        </section>
      )}

      <section className="section section--alt">
        <div className="container">
          <div className="section-head row">
            <div>
              <p className="eyebrow">Approfondir</p>
              <h2 className="section-title">Explorer par thématique</h2>
            </div>
            <Link href="/thematiques" className="link-arrow">Toutes les thématiques<Icon name="arrow" /></Link>
          </div>
          <Carousel label="Thématiques">
            {themes.map((t) => (
              <ThemeCard key={t.id} theme={t} count={byTheme[t.id] ?? 0} compact />
            ))}
          </Carousel>
        </div>
      </section>
    </>
  );
}
