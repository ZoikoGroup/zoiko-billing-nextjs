import { Check, CircleAlert, Eye, type LucideIcon } from "lucide-react";

import styles from "./payments.module.css";

function Callout({
  x,
  y,
  width,
  color,
  icon: Icon,
  title,
  note,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  icon: LucideIcon;
  title: string;
  note: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="50" rx="14" className={styles.artCard} />
      <circle cx="24" cy="25" r="12" fill={color} />
      <Icon x={17} y={18} width={14} height={14} color="#fff" strokeWidth={2.6} />
      <text x="44" y="22" className={styles.artTitle}>
        {title}
      </text>
      <text x="44" y="38" className={styles.artNote}>
        {note}
      </text>
    </g>
  );
}

/** A small document; `accent` colours its heading line. */
function Sheet({ x, y, accent }: { x: number; y: number; accent: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="76" height="96" rx="10" className={styles.artCard} />
      <rect x="12" y="14" width="30" height="6" rx="3" fill={accent} />
      <rect x="12" y="31" width="50" height="7" rx="3.5" fill="#e2e7f0" />
      <rect x="12" y="45" width="38" height="7" rx="3.5" fill="#e2e7f0" />
      <rect x="12" y="68" width="50" height="14" rx="7" fill="#e8efff" />
      <rect x="38" y="72" width="18" height="6" rx="3" fill="#1f5eff" />
    </g>
  );
}

export default function ReceiptsIllustration() {
  return (
    <figure className={styles.heroArt}>
      <svg
        viewBox="0 0 640 420"
        role="img"
        aria-label="Receipts on the left are compared with open invoices on the right. Each receipt ends up matched, a candidate that needs review, or unmatched with an owner."
      >
        <ellipse cx="320" cy="286" rx="222" ry="56" className={styles.artDashed} />
        <path
          d="M178 74 256 122M320 58v52M476 78 384 122"
          className={styles.artDashed}
        />
        <path d="M184 178q42-28 84 14M372 192q42-42 84-14" className={styles.artLine} />

        <Callout
          x={6}
          y={40}
          width={174}
          color="#dc2626"
          icon={CircleAlert}
          title="Unmatched"
          note="owner: AR analyst"
        />
        <Callout
          x={228}
          y={4}
          width={184}
          color="#16a34a"
          icon={Check}
          title="Matched"
          note="confirmed by reviewer"
        />
        <Callout
          x={474}
          y={40}
          width={160}
          color="#f59e0b"
          icon={Eye}
          title="Candidate"
          note="needs review"
        />

        <Sheet x={66} y={180} accent="#1f5eff" />
        <Sheet x={88} y={164} accent="#1f5eff" />
        <Sheet x={110} y={148} accent="#1f5eff" />
        <Sheet x={498} y={180} accent="#0a294f" />
        <Sheet x={476} y={164} accent="#0a294f" />
        <Sheet x={454} y={148} accent="#0a294f" />

        <rect x="272" y="156" width="96" height="96" rx="26" className={styles.artCard} />
        <circle cx="320" cy="204" r="25" fill="#e8efff" />
        <Check x={307} y={191} width={26} height={26} color="#1f5eff" strokeWidth={3} />

        <rect x="66" y="310" width="120" height="34" rx="17" className={styles.artCard} />
        <text x="126" y="332" textAnchor="middle" className={styles.artTitle}>
          Receipts
        </text>
        <rect x="454" y="310" width="120" height="34" rx="17" className={styles.artCard} />
        <text x="514" y="332" textAnchor="middle" className={styles.artTitle}>
          Open invoices
        </text>
      </svg>
      <figcaption className={styles.artCaption}>
        Conceptual illustration · Not a product screenshot
      </figcaption>
    </figure>
  );
}
