import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const INTEGRITY_CARDS = [
  {
    title: "Event identity",
    description: (
      <>
        Every event carries a source reference <br className={styles.deskBr} />
        and an idempotency key.
      </>
    ),
    icon: "/images/usage-based-billing/icon-integrity-identity.svg",
  },
  {
    title: "Deduplication",
    description: (
      <>
        A repeated event with the same key is <br className={styles.deskBr} />
        counted once.
      </>
    ),
    icon: "/images/usage-based-billing/icon-integrity-dedup.svg",
  },
  {
    title: "Time windows",
    description: (
      <>
        Event time and received time are kept <br className={styles.deskBr} />
        separately, with a period cutoff.
      </>
    ),
    icon: "/images/usage-based-billing/icon-integrity-time.svg",
  },
  {
    title: "Source references",
    description: (
      <>
        Each aggregate can be traced back to <br className={styles.deskBr} />
        the events behind it.
      </>
    ),
    icon: "/images/usage-based-billing/icon-integrity-source.svg",
  },
];

const LOG_ROWS = [
  {
    event: "evt_0192",
    occurred: "09:14:02",
    received: "09:14:03",
    key: "7f3a…c21",
    outcome: "Counted",
    pillClass: styles.pillGreen,
  },
  {
    event: "evt_0192",
    occurred: "09:14:02",
    received: "09:14:09",
    key: "7f3a…c21",
    outcome: "Duplicate — ignored",
    pillClass: styles.pillGray,
  },
  {
    event: "evt_0197",
    occurred: "09:20:41",
    received: "09:20:42",
    key: "b81e…04d",
    outcome: "Counted",
    pillClass: styles.pillGreen,
  },
  {
    event: "evt_0164",
    occurred: "Cycle 03 · 23:58",
    received: "Cycle 04 · 00:07",
    key: "2c9d…7aa",
    outcome: "Late — held for review",
    pillClass: styles.pillAmber,
  },
  {
    event: "evt_0201",
    occurred: "09:31:10",
    received: "09:31:11",
    key: "—",
    outcome: "Invalid — missing key",
    pillClass: styles.pillRed,
  },
];

export default function EventIntegrity() {
  return (
    <section className={styles.sectionWrapGradient}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Metering &amp; event integrity</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Count every event once —{" "}
              <span className={styles.accentBlue}>
                and
                <br />
                know where it came from.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            Duplicates, late arrivals and malformed events are normal. The
            workflow is <br className={styles.deskBr} />
            designed so none of them quietly changes a bill.
          </p>
        </div>

        <div className={styles.integrityLayout}>
          <div className={styles.integrityCards}>
            {INTEGRITY_CARDS.map((card) => (
              <div key={card.title} className={styles.integrityCard}>
                <div className={styles.integrityIconBox}>
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
                <h3 className={styles.integrityTitle}>{card.title}</h3>
                <p className={styles.integrityDesc}>{card.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.logCard}>
            <div className={styles.logHeader}>
              <h3 className={styles.logTitle}>Event log · api_calls</h3>
              <span className={styles.badgeIllustrative}>Synthetic</span>
            </div>

            <div className={styles.tableScroll}>
              <table className={styles.logTable}>
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Occurred</th>
                    <th>Received</th>
                    <th>Key</th>
                    <th>Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {LOG_ROWS.map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.event}</td>
                      <td>{row.occurred}</td>
                      <td>{row.received}</td>
                      <td>{row.key}</td>
                      <td>
                        <span className={`${styles.pill} ${row.pillClass}`}>
                          <span className={styles.pillDot} aria-hidden="true" />
                          {row.outcome}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className={styles.logFooter}>
              Illustrative only. Exact deduplication and cutoff behavior is
              confirmed with Engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
