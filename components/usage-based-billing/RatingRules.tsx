import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const OWNERS = [
  {
    title: "Rates and tiers",
    description: <>Set and approved by Finance</>,
    pill: "Finance",
    pillClass: styles.pillBlue,
  },
  {
    title: "Currency",
    description: (
      <>
        Per contract and <br className={styles.deskBr} />
        entity
      </>
    ),
    pill: "Finance",
    pillClass: styles.pillBlue,
  },
  {
    title: "Precision and rounding",
    description: <>Not assumed on this page</>,
    pill: "Finance",
    pillClass: styles.pillBlue,
  },
  {
    title: "Tax",
    description: (
      <>
        Handled outside <br className={styles.deskBr} />
        rating
      </>
    ),
    pill: "Separate",
    pillClass: styles.pillGray,
  },
];

export default function RatingRules() {
  return (
    <section className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Rating &amp; pricing rules</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Price usage with the rule{" "}
              <span className={styles.accentBlue}>
                that
                <br />
                applied at the time.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            Pricing rules are versioned with effective dates, so re-running old
            usage with <br className={styles.deskBr} />
            today’s rule cannot silently change a past bill.
          </p>
        </div>

        <div className={styles.ratingLayout}>
          <div className={styles.ratingCard}>
            <div className={styles.ratingHeader}>
              <h3 className={styles.ratingCardTitle}>
                Effective-dated rule versions
              </h3>
              <span className={styles.badgeIllustrative}>Illustrative</span>
            </div>

            <div className={styles.ruleTimeline}>
              <div className={styles.ruleBlockV1}>
                <span className={styles.ruleName}>Rule v1</span>
                <span className={styles.ruleRange}>
                  Effective Cycle 01 – Cycle 03
                </span>
              </div>
              <div className={styles.ruleBlockV2}>
                <span className={styles.ruleName}>Rule v2</span>
                <span className={styles.ruleRange}>Effective from Cycle 04</span>
              </div>
            </div>

            <p className={styles.ruleCallout}>
              <Image
                src="/images/usage-based-billing/icon-rule-arrow.svg"
                alt=""
                width={20}
                height={20}
                className={styles.footnoteIcon}
                aria-hidden="true"
              />
              <span>
                <strong>evt_0164</strong> occurred in Cycle 03 → rated with{" "}
                <strong>v1</strong>, even if processed during Cycle 04.
              </span>
            </p>

            <p className={styles.ruleCallout}>
              <Image
                src="/images/usage-based-billing/icon-rule-arrow.svg"
                alt=""
                width={20}
                height={20}
                className={styles.footnoteIcon}
                aria-hidden="true"
              />
              <span>
                <strong>evt_0197</strong> occurred in Cycle 04 → rated with{" "}
                <strong>v2</strong>.
              </span>
            </p>

            <div className={styles.ruleInfoBox}>
              <Image
                src="/images/usage-based-billing/icon-rule-info.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <p>
                Rerating after a correction also uses the version that was
                effective when the usage occurred —{" "}
                <br className={styles.deskBr} />
                never simply today’s rule.
              </p>
            </div>
          </div>

          <div className={styles.ratingCard}>
            <h3 className={styles.ratingCardTitle}>Who owns the numbers</h3>

            <div className={styles.ownersList}>
              {OWNERS.map((item) => (
                <div key={item.title} className={styles.ownerRow}>
                  <div>
                    <div className={styles.ownerTitle}>{item.title}</div>
                    <div className={styles.ownerDesc}>{item.description}</div>
                  </div>
                  <span className={`${styles.pill} ${item.pillClass}`}>
                    <span className={styles.pillDot} aria-hidden="true" />
                    {item.pill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
