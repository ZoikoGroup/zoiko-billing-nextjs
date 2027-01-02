import { Check, CreditCard, Landmark, Layers2, TriangleAlert } from "lucide-react";

import styles from "./payments.module.css";

function Label({ x, y, width, children }: { x: number; y: number; width: number; children: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="36" rx="18" className={styles.artCard} />
      <text x={width / 2} y="23" textAnchor="middle" className={styles.artTitle}>
        {children}
      </text>
    </g>
  );
}

export default function HandoffsIllustration() {
  return (
    <figure className={styles.handoffArt}>
      <svg
        viewBox="0 0 620 450"
        role="img"
        aria-label="Payment providers, banks, and accounting and ERP systems connect to one central billing record. Stale data is flagged and never shown as success."
      >
        <ellipse cx="300" cy="323" rx="270" ry="75" className={styles.artRing} />
        <ellipse cx="300" cy="250" rx="245" ry="104" className={styles.artDashed} />
        <path
          d="M300 124v116M112 236h376M300 240l102 108"
          className={styles.artDotted}
        />
        <g className={styles.artLayers}>
          <path d="m300 292 67-33 -67-33 -67 33z" transform="translate(0 38)" />
          <path d="m300 292 67-33 -67-33 -67 33z" transform="translate(0 19)" />
          <path d="m300 292 67-33 -67-33 -67 33z" />
        </g>
        <circle cx="300" cy="259" r="13" fill="#e8efff" />
        <Check x={292} y={251} width={16} height={16} color="#1f5eff" strokeWidth={3.4} />

        <Label x={192} y={18} width={216}>
          Payment providers
        </Label>
        <CreditCard x={284} y={76} width={32} height={32} color="#52607a" />
        <Landmark x={78} y={219} width={30} height={30} color="#1f5eff" />
        <Label x={10} y={302} width={166}>
          Banks
        </Label>
        <Layers2 x={492} y={219} width={32} height={32} color="#1f5eff" />
        <Label x={436} y={302} width={166}>
          {"Accounting & ERP"}
        </Label>
        <TriangleAlert x={401} y={347} width={26} height={26} color="#a16207" />

        <g transform="translate(430 384)">
          <rect width="176" height="54" rx="14" className={styles.artCard} />
          <text x="17" y="23" className={styles.artTitle} style={{ fill: "#8a5a00" }}>
            Stale data
          </text>
          <text x="17" y="41" className={styles.artNote}>
            never shown as success
          </text>
        </g>
      </svg>
      <figcaption className={styles.artCaption}>Illustrative · Availability varies</figcaption>
    </figure>
  );
}
