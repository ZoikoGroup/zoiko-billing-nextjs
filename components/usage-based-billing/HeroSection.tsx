import Image from "next/image";
import Link from "next/link";
import styles from "./usage-based-billing.module.css";

const RECENT_EVENTS = [
  {
    id: "evt_0192 · 7f3a…c21",
    outcome: "Counted",
    dotClass: styles.eventDotBlue,
    outcomeClass: styles.eventOutcomeBlue,
  },
  {
    id: "evt_0192 · 7f3a…c21",
    outcome: "Duplicate — ignored",
    dotClass: styles.eventDotSlate,
    outcomeClass: styles.eventOutcomeSlate,
  },
  {
    id: "evt_0197 · b81e…04d",
    outcome: "Counted",
    dotClass: styles.eventDotBlue,
    outcomeClass: styles.eventOutcomeBlue,
  },
  {
    id: "evt_0164 · 2c9d…7aa",
    outcome: "Late — held for review",
    dotClass: styles.eventDotAmber,
    outcomeClass: styles.eventOutcomeAmber,
  },
];

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBgBase} aria-hidden="true">
        <Image
          src="/images/usage-based-billing/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroBgImg}
        />
        <div className={styles.heroOverlay} />
      </div>
      <div className={styles.heroOrb} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroLeft}>
          <div className={`${styles.eyebrow} ${styles.eyebrowLight} ${styles.heroEyebrow}`}>
            <span className={styles.eyebrowBar} aria-hidden="true" />
            <span>Recurring Revenue · 07</span>
          </div>

          <h1 className={styles.heroTitle}>
            Turn measured usage
            <br />
            into{" "}
            <span className={styles.heroGradientText}>
              explainable
              <br />
              billing.
            </span>
          </h1>

          <p className={styles.heroLead}>
            Explore a proposed workflow for capturing, validating, rating and{" "}
            <br className={styles.deskBr} />
            reconciling usage — with every charge traceable back to the events{" "}
            <br className={styles.deskBr} />
            behind it.
          </p>

          <div className={styles.heroActions}>
            <Link href="#workflow" className={styles.btnPrimary}>
              <span>Explore workflow</span>
              <Image
                src="/images/usage-based-billing/icon-arrow-right.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </Link>
            <Link href="/contact" className={styles.btnOutlineDark}>
              Talk to our team
            </Link>
          </div>
        </div>

        <aside
          className={styles.meterCard}
          aria-label="Illustrative usage meter and event stream, synthetic data"
        >
          <div className={styles.meterHeader}>
            <div>
              <div className={styles.meterTitle}>Usage meter · api_calls</div>
              <div className={styles.meterSub}>
                Customer A (synthetic) · Cycle 04 · event time UTC (assumed)
              </div>
            </div>
            <span className={styles.badgeIllustrative}>Illustrative</span>
          </div>

          <div className={styles.meterBox}>
            <div className={styles.meterBoxTop}>
              <div>
                <div className={styles.meterLabel}>Validated usage this period</div>
                <div className={styles.meterValueRow}>
                  <span className={styles.meterValue}>18,420</span>
                  <span className={styles.meterUnit}>calls</span>
                </div>
              </div>
              <span className={`${styles.pill} ${styles.pillGreen}`}>
                <span className={styles.pillDot} aria-hidden="true" />
                Period open
              </span>
            </div>

            <div className={styles.meterTrack} aria-hidden="true">
              <div className={styles.meterFill} />
              <div className={styles.meterThreshold} />
            </div>

            <div className={styles.meterScale}>
              <span>0</span>
              <span>Included allowance (example)</span>
              <span>Overage</span>
            </div>
          </div>

          <ul className={styles.eventStream} aria-label="Recent synthetic events">
            {RECENT_EVENTS.map((evt, idx) => (
              <li key={idx} className={styles.eventRow}>
                <span className={`${styles.eventDot} ${evt.dotClass}`} aria-hidden="true" />
                <span className={styles.eventId}>{evt.id}</span>
                <span className={`${styles.eventOutcome} ${evt.outcomeClass}`}>
                  {evt.outcome}
                </span>
              </li>
            ))}
          </ul>

          <p className={styles.meterNote}>
            Synthetic events. A usage event is a measurement — not yet a charge.
          </p>
        </aside>
      </div>
    </section>
  );
}
