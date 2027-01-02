"use client";

import { useState } from "react";
import styles from "./usage-based-billing.module.css";

interface StageItem {
  num: string;
  title: string;
  description: string;
  descriptionLines: React.ReactNode;
  statusLabel: string;
  statusTone: "gray" | "green" | "blue" | "amber";
  codeLines: { prefix: string; value: string }[];
  icon: React.ReactNode;
}

const STAGES: StageItem[] = [
  {
    num: "01",
    title: "Event capture",
    description:
      "A usage event arrives from a source system with its own ID and timestamps.",
    descriptionLines: (
      <>
        A usage event arrives from a <br className={styles.deskBr} />
        source system with its own ID <br className={styles.deskBr} />
        and timestamps.
      </>
    ),
    statusLabel: "Received — not yet checked",
    statusTone: "gray",
    codeLines: [
      { prefix: "id", value: "evt_0192" },
      { prefix: "·", value: "meter: api_calls" },
      { prefix: "·", value: "qty: 1,240" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M3.5 13.9997H8.16667L11.6667 5.83301L16.3333 22.1663L19.8333 13.9997H24.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Validation",
    description:
      "The event is checked for required fields, units and a unique idempotency key.",
    descriptionLines: (
      <>
        The event is checked for <br className={styles.deskBr} />
        required fields, units and a <br className={styles.deskBr} />
        unique idempotency key.
      </>
    ),
    statusLabel: "Valid — unique key confirmed",
    statusTone: "green",
    codeLines: [
      { prefix: "id", value: "evt_0192" },
      { prefix: "·", value: "key: 7f3a…c21 (unique)" },
      { prefix: "·", value: "schema: ok · unit: calls" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M5.83301 14.0003L11.6663 19.8337L22.1663 8.16699"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Aggregation",
    description:
      "Valid events are grouped by customer, meter and billing period.",
    descriptionLines: (
      <>
        Valid events are grouped by <br className={styles.deskBr} />
        customer, meter and billing <br className={styles.deskBr} />
        period.
      </>
    ),
    statusLabel: "Aggregated — period open",
    statusTone: "blue",
    codeLines: [
      { prefix: "agg", value: "agg_C-A_04" },
      { prefix: "·", value: "meter: api_calls · Cycle 04" },
      { prefix: "·", value: "total: 18,420 calls (312 events)" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M21 5.83301H7L14 13.9997L7 22.1663H21"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Rating",
    description:
      "The aggregate is priced using the rule version effective at the time the usage occurred.",
    descriptionLines: (
      <>
        The aggregate is priced using <br className={styles.deskBr} />
        the rule version effective at the <br className={styles.deskBr} />
        time the usage occurred.
      </>
    ),
    statusLabel: "Rated — illustrative rule",
    statusTone: "blue",
    codeLines: [
      { prefix: "chg", value: "chg_C-A_04_v2" },
      { prefix: "·", value: "source: agg_C-A_04" },
      { prefix: "·", value: "rule: v2 (effective Cycle 04)" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M3.5 14.0003V4.66699H12.8333L24.5 16.3337L15.1667 25.667L3.5 14.0003Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 9.91699C10.5 10.8835 9.7165 11.667 8.75 11.667C7.7835 11.667 7 10.8835 7 9.91699C7 8.95049 7.7835 8.16699 8.75 8.16699C9.7165 8.16699 10.5 8.95049 10.5 9.91699Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Review",
    description:
      "Rated usage can be reviewed before it becomes a charge, where review is configured.",
    descriptionLines: (
      <>
        Rated usage can be reviewed <br className={styles.deskBr} />
        before it becomes a charge, <br className={styles.deskBr} />
        where review is configured.
      </>
    ),
    statusLabel: "Held — awaiting approval",
    statusTone: "amber",
    codeLines: [
      { prefix: "chg", value: "chg_C-A_04_v2" },
      { prefix: "·", value: "flag: late event evt_0164" },
      { prefix: "·", value: "reviewer: finance lead" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M2.33301 13.9997C2.33301 13.9997 6.99967 5.83301 13.9997 5.83301C20.9997 5.83301 25.6663 13.9997 25.6663 13.9997C25.6663 13.9997 20.9997 22.1663 13.9997 22.1663C6.99967 22.1663 2.33301 13.9997 2.33301 13.9997Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 14C17.5 15.933 15.933 17.5 14 17.5C12.067 17.5 10.5 15.933 10.5 14C10.5 12.067 12.067 10.5 14 10.5C15.933 10.5 17.5 12.067 17.5 14Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Invoice handoff",
    description:
      "Approved charges hand off to recurring billing and invoices as charge lines.",
    descriptionLines: (
      <>
        Approved charges hand off to <br className={styles.deskBr} />
        recurring billing and invoices as <br className={styles.deskBr} />
        charge lines.
      </>
    ),
    statusLabel: "Ready for invoice line",
    statusTone: "green",
    codeLines: [
      { prefix: "inv", value: "INV-3201 · line 2" },
      { prefix: "·", value: "charge: chg_C-A_04_v2" },
      { prefix: "·", value: "lineage: preserved" },
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M7 3.5H16.3333L21 8.16667V24.5H7V3.5Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.3333 3.5V8.16667H21M10.5 14H17.5M10.5 18.6667H17.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const STATUS_PILL_MAP: Record<StageItem["statusTone"], string> = {
  gray: styles.pillGray,
  green: styles.pillGreen,
  blue: styles.pillBlue,
  amber: styles.pillAmber,
};

export default function WorkflowStages() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STAGES[activeIndex];

  return (
    <section id="workflow" className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>How usage billing works</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Six stages from{" "}
              <span className={styles.accentBlue}>
                event to invoice
                <br />
                line.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            Every stage is described below. Select one to see what a synthetic
            record <br className={styles.deskBr} />
            looks like at that point.
          </p>
        </div>

        <ol className={styles.stagesGrid}>
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={stage.num}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={styles.stageBtn}
                >
                  <span
                    className={`${styles.stageIconBox} ${
                      isActive ? styles.stageIconBoxActive : ""
                    }`}
                  >
                    {stage.icon}
                  </span>
                  <span className={styles.stageNum}>{stage.num}</span>
                  <span className={styles.stageName}>{stage.title}</span>
                  <span className={styles.stageDesc}>{stage.descriptionLines}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className={styles.stagePanel} role="region" aria-live="polite">
          <div className={styles.stagePanelLeft}>
            <span className={styles.stagePanelKicker}>Stage {active.num}</span>
            <h3 className={styles.stagePanelTitle}>{active.title}</h3>
            <p className={styles.stagePanelText}>{active.description}</p>
          </div>

          <div className={styles.stagePanelRight}>
            <div className={styles.stagePanelHeader}>
              <span className={styles.badgeIllustrative}>Synthetic record</span>
              <span className={`${styles.pill} ${STATUS_PILL_MAP[active.statusTone]}`}>
                <span className={styles.pillDot} aria-hidden="true" />
                {active.statusLabel}
              </span>
            </div>

            <div className={styles.stageCodeBox}>
              {active.codeLines.map((line, i) => (
                <div key={i}>
                  <span className={styles.codePrefix}>{line.prefix}</span>{" "}
                  <span>{line.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
