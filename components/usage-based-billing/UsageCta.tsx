import Image from "next/image";
import Link from "next/link";
import styles from "./usage-based-billing.module.css";

export default function UsageCta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaLeft}>
            <h2 className={styles.ctaTitle}>
              Discuss your usage
              <br />
              model.
            </h2>
            <p className={styles.ctaLead}>
              Tell us what you meter, how you price it and where corrections{" "}
              <br className={styles.deskBr} />
              happen. We will walk through what fits — and what is still being{" "}
              <br className={styles.deskBr} />
              confirmed.
            </p>

            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.btnPrimary}>
                <span>Talk to our team</span>
                <Image
                  src="/images/usage-based-billing/icon-cta-arrow.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </Link>
              <Link href="#related-products" className={styles.btnOutlineDark}>
                View related billing products
              </Link>
            </div>

            <p className={styles.ctaNote}>
              <Image
                src="/images/usage-based-billing/icon-cta-note.svg"
                alt=""
                width={16}
                height={16}
                className={styles.footnoteIcon}
                style={{ marginTop: 2 }}
                aria-hidden="true"
              />
              <span>
                No rates, accuracy guarantees, integrations or response{" "}
                <br className={styles.deskBr} />
                times are promised on this page.
              </span>
            </p>
          </div>

          <div className={styles.ctaRight}>
            <div className={styles.ctaImageCard}>
              <Image
                src="/images/usage-based-billing/cta-visual.webp"
                alt="Usage analytics dashboard illustration"
                fill
                sizes="(max-width: 1080px) 100vw, 543px"
                className={styles.ctaImg}
              />
              <div className={styles.ctaOverlayBadge}>
                <span className={styles.ctaCheckCircle} aria-hidden="true">
                  <svg
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <div className={styles.ctaOverlayTitle}>
                    Usage → charge line
                  </div>
                  <div className={styles.ctaOverlaySub}>
                    traceable · illustrative
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
