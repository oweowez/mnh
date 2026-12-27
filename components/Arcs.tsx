import type { CSSProperties } from "react";

const JAUNE = "#fec700";
const TURQUOISE = "#79c7c7";

/** layer : les deux calques tournent lentement en sens inverse (voir `.arcs-a` / `.arcs-b` dans globals.css). */
const ARCS = [
  { r: 285, start: 118, sweep: 34, color: TURQUOISE, width: 12, layer: "a" },
  { r: 215, start: 150, sweep: 78, color: JAUNE, width: 16, layer: "b" },
  { r: 145, start: 92, sweep: 62, color: TURQUOISE, width: 16, layer: "a" },
  { r: 145, start: 268, sweep: 46, color: JAUNE, width: 12, layer: "a" },
  { r: 75, start: 180, sweep: 110, color: TURQUOISE, width: 12, layer: "b" },
] as const;

function Layer({ name, children }: { name: string; children: React.ReactNode }) {
  return <svg className={name} viewBox="0 0 600 600" focusable="false">{children}</svg>;
}

/**
 * Motif décoratif repris des arcs du logo Fondation MNH.
 * `dark` : sur fond marine · `light` : sur fond pastel.
 * Les arcs se tracent à l'affichage, puis tournent très lentement.
 */
export default function Arcs({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const ring = tone === "dark" ? "rgba(255,255,255,.13)" : "rgba(8,50,100,.09)";
  const arcs = (layer: "a" | "b") =>
    ARCS.map((a, i) => {
      if (a.layer !== layer) return null;
      const c = 2 * Math.PI * a.r;
      const len = (a.sweep / 360) * c;
      return (
        <circle
          key={i} className="arc" cx={300} cy={300} r={a.r} fill="none"
          stroke={a.color} strokeWidth={a.width} strokeLinecap="round"
          strokeDasharray={`${len} ${c}`} transform={`rotate(${a.start} 300 300)`}
          style={{ "--len": len, "--i": i } as CSSProperties}
        />
      );
    });
  return (
    <div className="arcs" aria-hidden="true">
      <Layer name="arcs-rings">
        {[285, 215, 145].map((r) => (
          <circle key={r} cx={300} cy={300} r={r} fill="none" stroke={ring} strokeWidth={1.5} />
        ))}
      </Layer>
      <Layer name="arcs-a">{arcs("a")}</Layer>
      <Layer name="arcs-b">{arcs("b")}</Layer>
    </div>
  );
}
