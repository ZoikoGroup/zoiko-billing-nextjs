import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const CHAIN_STEPS = [
  {
    title: "Source events",
    code: "evt_0192 … evt_0310",
    meta: "312 events",
    icon: "/images/usage-based-billing/icon-handoff-events.svg",
  },
  {
    title: "Usage aggregate",
    code: "agg_C-A_04",
    meta: "Cycle 04",
    icon: "/images/usage-based-billing/icon-handoff-aggregate.svg",
  },
  {
    title: "Rated charge",
    code: "chg_C-A_04_v2",
    meta: "Rule v2",
    icon: "/images/usage-based-billing/icon-handoff-charge.svg",
  },
  {
    title: "Invoice line",
    code: "INV-3201 · line 2",
    meta: "Invoices · 01",
    icon: "/images/usage-based-billing/icon-handoff-invoice.svg",
  },
  {
    title: "Payment & reconciliation",
    code: "Matched separately",
    meta: "Payments · 02",
    icon: "/images/usage-based-billing/icon-handoff-payment.svg",
    isLast: true,
  },
];

export default function ReconciliationHandoff() {
  return (
    <section className={styles.handoffSection}>
      <div className={styles.handoffGlow} aria-hidden="true" />

      <div className={`${styles.container} ${styles.handoffInner}`}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Invoice &amp; reconciliation handoff</span>
            </div>
            <h2 className={`${styles.sectionTitle} ${styles.sectionTitleDark}`}>
              From one event{" "}
              <span className={styles.accentSky}>
                to one invoice
                <br />
                line.
              </span>
            </h2>
          </div>

          <p className={`${styles.sectionLead} ${styles.sectionLeadDark}`}>
            Each step keeps a reference to the one before it — so a disputed
            charge can <br className={styles.deskBr} />
            be traced back to the usage that produced it.
          </p>
        </div>

        <ol className={styles.handoffChain}>
          {CHAIN_STEPS.map((step) => (
            <li key={step.title} className={styles.handoffItem}>
              <div
                className={`${styles.handoffCard} ${
                  step.isLast ? styles.handoffCardLast : ""
                }`}
              >
                <div
                  className={`${styles.handoffIconBox} ${
                    step.isLast ? styles.handoffIconBoxLast : ""
                  }`}
                >
                  <Image
                    src={step.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
                <div className={styles.handoffTitle}>{step.title}</div>
                <code className={styles.handoffCode}>{step.code}</code>
                <span className={styles.handoffMeta}>{step.meta}</span>
              </div>
            </li>
          ))}
        </ol>

        <p className={`${styles.footnoteRow} ${styles.footnoteRowLeft}`}>
          <Image
            src="/images/usage-based-billing/icon-handoff-note.svg"
            alt=""
            width={17}
            height={17}
            className={styles.footnoteIcon}
            aria-hidden="true"
          />
          <span>
            Synthetic references. Usage, charge and payment records are never
            shown as the same thing, and no live sync is implied.
          </span>
        </p>
      </div>
    </section>
  );
}
