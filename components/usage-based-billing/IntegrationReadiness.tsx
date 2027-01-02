import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const ITEMS = [
  {
    title: "Data contract",
    description: (
      <>
        Proposed event fields and units, <br className={styles.deskBr} />
        published once approved.
      </>
    ),
    icon: "/images/usage-based-billing/icon-int-contract.svg",
  },
  {
    title: "Errors",
    description: (
      <>
        Clear reasons for rejected events, so <br className={styles.deskBr} />
        sources can fix and resend.
      </>
    ),
    icon: "/images/usage-based-billing/icon-int-errors.svg",
  },
  {
    title: "Retry",
    description: (
      <>
        Safe resending with the same <br className={styles.deskBr} />
        idempotency key.
      </>
    ),
    icon: "/images/usage-based-billing/icon-int-retry.svg",
  },
  {
    title: "Backfill",
    description: (
      <>
        Loading historical usage for a period, with{" "}
        <br className={styles.deskBr} />
        review.
      </>
    ),
    icon: "/images/usage-based-billing/icon-int-backfill.svg",
  },
];

export default function IntegrationReadiness() {
  return (
    <section className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Integration &amp; API readiness</span>
            </div>
            <h2 className={styles.sectionTitle}>
              How usage gets in —{" "}
              <span className={styles.accentBlue}>
                as a design
                <br />
                proposal.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            These describe what a usage integration needs to handle. No
            endpoint, SDK <br className={styles.deskBr} />
            or integration list is published here.
          </p>
        </div>

        <div className={styles.integrationGrid}>
          {ITEMS.map((item) => (
            <article key={item.title} className={styles.integrationCard}>
              <div className={styles.navyIconBox}>
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </div>
              <h3 className={styles.cardTitle17}>{item.title}</h3>
              <p className={styles.integrationDesc}>{item.description}</p>
              <span className={styles.proposalBadge}>Design proposal</span>
            </article>
          ))}
        </div>

        <p className={styles.footnoteRow}>
          <Image
            src="/images/usage-based-billing/icon-int-note.svg"
            alt=""
            width={20}
            height={20}
            className={styles.footnoteIcon}
            aria-hidden="true"
          />
          <span>No example on this page is a production endpoint.</span>
        </p>
      </div>
    </section>
  );
}
