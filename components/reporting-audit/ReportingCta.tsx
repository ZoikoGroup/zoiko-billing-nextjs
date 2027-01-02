import Image from "next/image";
import Link from "next/link";
import styles from "./reporting-audit.module.css";

const RELATED = [
  {
    num: "01",
    title: "Invoices",
    badge: "Published",
    href: "/invoices",
  },
  {
    num: "02",
    title: "Payments & reconciliation",
    badge: "Approved · address pending",
  },
  {
    num: "03",
    title: "Accounts receivable",
    badge: "Approved · address pending",
  },
  {
    num: "06",
    title: "Recurring billing",
    badge: "Approved · address pending",
  },
];

export default function ReportingCta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaLeft}>
            <div className={styles.ctaEyebrow}>
              <span className={styles.numBadge}>08</span>
              <span>Next step</span>
            </div>

            <h2 className={styles.ctaTitle}>
              See how reporting fits <br className={styles.deskBr} />
              your period-end.
            </h2>

            <p className={styles.ctaLead}>
              Walk through categories, definitions and audit concepts with our
              team <br className={styles.deskBr} />— using your entities and
              currencies.
            </p>

            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.btnPrimary}>
                <span>Discuss your reporting needs</span>
                <Image
                  src="/images/reporting-audit/icon-cta-arrow.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </Link>
              <Link href="#reporting-categories" className={styles.btnWhite}>
                Explore reporting
              </Link>
            </div>

            <p className={styles.ctaNote}>
              <Image
                src="/images/reporting-audit/icon-cta-note.svg"
                alt=""
                width={16}
                height={16}
                style={{ flexShrink: 0, marginTop: 2 }}
                aria-hidden="true"
              />
              <span>
                No certification, retention period, real-time refresh or
                integration is claimed on this{" "}
                <br className={styles.deskBr} />
                page.
              </span>
            </p>
          </div>

          <div className={styles.ctaRight}>
            <h3 className={styles.relatedHeading}>Related in Product</h3>
            <div className={styles.relatedGrid}>
              {RELATED.map((item) => {
                const content = (
                  <>
                    <span className={styles.relatedNum}>{item.num}</span>
                    <div className={styles.relatedTitle}>{item.title}</div>
                    <span className={styles.pillGreen}>{item.badge}</span>
                  </>
                );
                return item.href ? (
                  <Link
                    key={item.num}
                    href={item.href}
                    className={styles.relatedCard}
                  >
                    {content}
                  </Link>
                ) : (
                  <div key={item.num} className={styles.relatedCard}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
