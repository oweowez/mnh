import Image from "next/image";

const R = 96;
const C = 2 * Math.PI * R;

/**
 * Photo ronde entourée de deux arcs (jaune en haut à gauche, turquoise en bas à droite),
 * comme le bloc « En bref » de fondation-mnh.fr. Les arcs pivotent au survol.
 */
export default function RoundPhoto({ src, sizes = "(max-width: 960px) 70vw, 420px", priority = false }: { src: string; sizes?: string; priority?: boolean }) {
  const arc = (start: number, sweep: number, color: string) => (
    <circle
      cx={100} cy={100} r={R} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round"
      strokeDasharray={`${(sweep / 360) * C} ${C}`} transform={`rotate(${start} 100 100)`}
    />
  );
  return (
    <div className="round-photo">
      <svg className="round-photo-ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        {arc(204, 26, "#fec700")}
        {arc(18, 68, "#79c7c7")}
      </svg>
      <div className="round-photo-img">
        <Image src={src} alt="" fill sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}
