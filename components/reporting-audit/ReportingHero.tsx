"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./reporting-audit.module.css";

type QuarterKey = "Q1" | "Q2" | "Q3";

interface QuarterData {
  kpis: { label: string; value: string; sub: string }[];
  months: { name: string; invoiced: number; collected: number }[];
}

const QUARTER_DATA: Record<QuarterKey, QuarterData> = {
  Q1: {
    kpis: [
      { label: "Invoiced amount", value: "268k", sub: "issued invoices" },
      { label: "Cash collected", value: "252k", sub: "matched payments" },
      { label: "Open receivables", value: "38.2k", sub: "at period end" },
      { label: "Recurring revenue", value: "198k", sub: "recurring charges" },
    ],
    months: [
      { name: "Jan", invoiced: 86, collected: 81 },
      { name: "Feb", invoiced: 89, collected: 83 },
      { name: "Mar", invoiced: 93, collected: 88 },
    ],
  },
  Q2: {
    kpis: [
      { label: "Invoiced amount", value: "294k", sub: "issued invoices" },
      { label: "Cash collected", value: "279k", sub: "matched payments" },
      { label: "Open receivables", value: "44.9k", sub: "at period end" },
      { label: "Recurring revenue", value: "214k", sub: "recurring charges" },
    ],
    months: [
      { name: "Apr", invoiced: 95, collected: 88 },
      { name: "May", invoiced: 97, collected: 92 },
      { name: "Jun", invoiced: 102, collected: 99 },
    ],
  },
  Q3: {
    kpis: [
      { label: "Invoiced amount", value: "312k", sub: "issued invoices" },
      { label: "Cash collected", value: "296k", sub: "matched payments" },
      { label: "Open receivables", value: "49.1k", sub: "at period end" },
      { label: "Recurring revenue", value: "229k", sub: "recurring charges" },
    ],
    months: [
      { name: "Jul", invoiced: 101, collected: 95 },
      { name: "Aug", invoiced: 104, collected: 99 },
      { name: "Sep", invoiced: 107, collected: 102 },
    ],
  },
};

const SCOPE_COLS = [
  {
    title: "Described here",
    color: "#16A34A",
    items: [
      "Report categories by decision job",
      "Audit concepts: actor, time, context",
      "Metric definitions with scope",
    ],
  },
  {
    title: "Needs confirmation",
    color: "#F59E0B",
    items: [
      "Available reports and filters",
      "Export formats and limits",
      "Refresh timing and roles",
    ],
  },
  {
    title: "Not claimed",
    color: "#DC2626",
    items: [
      "SOC 2, ISO or GAAP/IFRS readiness",
      "Tamper-proof logs or retention periods",
      "Real-time reports or named integrations",
    ],
  },
];

export default function ReportingHero() {
  const [quarter, setQuarter] = useState<QuarterKey>("Q2");
  const [showTable, setShowTable] = useState(false);
  const data = QUARTER_DATA[quarter];

  const barMax = 120;
  const chartBottom = 154;
  const chartTop = 19;
  const plotHeight = chartBottom - chartTop;
  const barXGroups = [63, 222, 381];

  return (
    <section className={styles.hero}>
      <Image
        src="/images/reporting-audit/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.heroBgImg}
      />
      <div className={styles.heroGlows} aria-hidden="true" />

      <div className={`${styles.container} ${styles.heroInner}`}>
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.heroEyebrow}>
              <span className={styles.numBadge}>08</span>
              <span>Finance Controls</span>
            </div>

            <h1 className={styles.heroTitle}>
              Reporting and <br className={styles.deskBr} />
              audit visibility{" "}
              <span className={styles.accentBlue}>
                for <br className={styles.deskBr} />
                billing operations
              </span>
            </h1>

            <p className={styles.heroLead}>
              Explore how billing, collections, recurring revenue and review{" "}
              <br className={styles.deskBr} />
              activity can be organized for finance teams. Confirm available{" "}
              <br className={styles.deskBr} />
              reports, audit details and export options with Zoiko Billing.
            </p>

            <div className={styles.heroActions}>
              <Link href="#reporting-categories" className={styles.btnPrimary}>
                <span>Explore reporting</span>
                <Image
                  src="/images/reporting-audit/icon-arrow-right.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </Link>
              <Link href="/contact" className={styles.btnWhite}>
                Discuss your reporting needs
              </Link>
            </div>

            <p className={styles.heroNote}>
              <Image
                src="/images/reporting-audit/icon-hero-info.svg"
                alt=""
                width={17}
                height={17}
                className={styles.heroNoteIcon}
                aria-hidden="true"
              />
              <span>
                Illustrations are conceptual. Features and availability require{" "}
                <br className={styles.deskBr} />
                product confirmation.
              </span>
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPhotoFrame} aria-hidden="true">
              <Image
                src="/images/reporting-audit/hero-photo.webp"
                alt=""
                fill
                priority
                sizes="(max-width: 1080px) 0px, 437px"
                className={styles.heroPhotoImg}
              />
            </div>

            <div className={styles.heroFloatBadge}>
              <div className={styles.heroFloatIcon}>
                <Image
                  src="/images/reporting-audit/icon-hero-badge.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className={styles.heroFloatTitle}>Reviewed by finance</div>
                <div className={styles.heroFloatSub}>illustrative</div>
              </div>
            </div>

            <div
              className={styles.dashCard}
              role="region"
              aria-label="Example reporting dashboard — synthetic data"
            >
              <div className={styles.dashHeader}>
                <span className={styles.dashHeaderTitle}>Billing overview</span>
                <span className={styles.dashMetaPill}>Entity: Example US</span>
                <span className={styles.dashMetaPill}>USD</span>
                <span className={styles.dashMetaPill}>UTC (assumed)</span>
              </div>

              <div className={styles.dashBody}>
                <div className={styles.dashTopRow}>
                  <span className={styles.badgeIllustrative}>
                    Example only — synthetic data
                  </span>
                  <div
                    className={styles.quarterToggle}
                    role="group"
                    aria-label="Sample period"
                  >
                    {(["Q1", "Q2", "Q3"] as QuarterKey[]).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQuarter(q)}
                        aria-pressed={quarter === q}
                        className={`${styles.quarterBtn} ${
                          quarter === q ? styles.quarterBtnActive : ""
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.kpiGrid}>
                  {data.kpis.map((kpi) => (
                    <div key={kpi.label} className={styles.kpiCard}>
                      <div className={styles.kpiLabel}>{kpi.label}</div>
                      <div className={styles.kpiValue}>{kpi.value}</div>
                      <div className={styles.kpiSub}>{kpi.sub}</div>
                    </div>
                  ))}
                </div>

                <div className={styles.chartBox}>
                  <div className={styles.chartLegend}>
                    <span className={styles.legendItem}>
                      <span
                        className={styles.legendSwatchBlue}
                        aria-hidden="true"
                      />
                      Invoiced
                    </span>
                    <span className={styles.legendItem}>
                      <span
                        className={styles.legendSwatchCyan}
                        aria-hidden="true"
                      />
                      Collected
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 540 183"
                    className={styles.chartSvg}
                    role="img"
                    aria-label={`${quarter} invoiced vs collected chart`}
                  >
                    {[0, 40, 80, 120].map((val) => {
                      const y = chartBottom - (val / barMax) * plotHeight;
                      return (
                        <g key={val}>
                          <line
                            x1="39"
                            y1={y}
                            x2="530"
                            y2={y}
                            stroke="#E5E7EB"
                            strokeWidth="1"
                          />
                          <text
                            x="31"
                            y={y + 4}
                            textAnchor="end"
                            fontSize="10.5"
                            fill="#9CA3AF"
                          >
                            {val}k
                          </text>
                        </g>
                      );
                    })}

                    {data.months.map((m, i) => {
                      const x = barXGroups[i];
                      const invH = (m.invoiced / barMax) * plotHeight;
                      const colH = (m.collected / barMax) * plotHeight;
                      return (
                        <g key={m.name}>
                          <rect
                            x={x}
                            y={chartBottom - invH}
                            width="29"
                            height={invH}
                            rx="5"
                            fill="#1F5EFF"
                          />
                          <rect
                            x={x + 37}
                            y={chartBottom - colH}
                            width="29"
                            height={colH}
                            rx="5"
                            fill="#08BFE1"
                          />
                          <text
                            x={x + 33}
                            y={173}
                            textAnchor="middle"
                            fontSize="11.5"
                            fontWeight="500"
                            fill="#374151"
                          >
                            {m.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className={styles.dashFooter}>
                  <span className={styles.dashFootnote}>
                    Invoiced, collected and open amounts are separate measures —
                    never one total.
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowTable((v) => !v)}
                    aria-expanded={showTable}
                    className={styles.tableToggleBtn}
                  >
                    {showTable ? "▾ Hide table" : "▸ View as table"}
                  </button>
                </div>

                {showTable && (
                  <div className={styles.miniTableWrap}>
                    <table className={styles.miniTable}>
                      <thead>
                        <tr>
                          <th>Month</th>
                          <th>Invoiced</th>
                          <th>Collected</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.months.map((m) => (
                          <tr key={m.name}>
                            <td>{m.name}</td>
                            <td>{m.invoiced}k</td>
                            <td>{m.collected}k</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.scopeCard} aria-label="Scope of this page">
          {SCOPE_COLS.map((col) => (
            <div key={col.title} className={styles.scopeCol}>
              <div className={styles.scopeHead}>
                <span
                  className={styles.scopeDot}
                  style={{ background: col.color }}
                  aria-hidden="true"
                />
                <span>{col.title}</span>
              </div>
              <ul className={styles.scopeList}>
                {col.items.map((item) => (
                  <li key={item}>
                    <span className={styles.scopeDash} aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
