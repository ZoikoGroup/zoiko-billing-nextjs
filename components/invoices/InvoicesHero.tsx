import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";

import { DemoTag, Status } from "./shared";
import styles from "./invoices.module.css";

export default function InvoicesHero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div>
          <div className={styles.eyebrow}>Invoices</div>
          <h1 className={styles.h1}>
            Create and correct invoices{" "}
            <span className={styles.accent}>without losing the record.</span>
          </h1>
          <p className={styles.heroText}>
            Manage invoice preparation, approval, issue, delivery and governed
            corrections with traceable history.
          </p>
          <div className={styles.actions}>
            <Link
              href="#invoice-lifecycle"
              className={`${styles.button} ${styles.primary}`}
            >
              Explore invoice lifecycle
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/pricing" className={`${styles.button} ${styles.secondary}`}>
              View pricing
            </Link>
          </div>
          <p className={styles.infoNote}>
            <Info size={17} aria-hidden="true" />
            Approval, numbering, tax and delivery options depend on your plan,
            entity, currency and jurisdiction.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <Image
            src="/images/invoices/finance-professional-invoices.webp"
            alt="Finance professional reviewing printed invoice and tax documents beside a phone calculator"
            width={512}
            height={457}
            preload
            className={styles.heroImage}
          />

          <div className={styles.heroCard}>
            <div className={styles.heroCardHead}>
              <div>
                <div className={styles.heroCardTitle}>INV-2042</div>
                <div className={styles.heroCardSub}>Customer B (example)</div>
              </div>
              <DemoTag />
            </div>
            <dl className={styles.heroStates}>
              <div>
                <dt>Document</dt>
                <dd>
                  <Status tone="green">Issued · v1</Status>
                </dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>
                  <Status tone="green">Delivered</Status>
                </dd>
              </div>
              <div>
                <dt>Payment</dt>
                <dd>
                  <Status tone="amber">Partially allocated</Status>
                </dd>
              </div>
              <div className={styles.heroBalance}>
                <dt>Remaining balance</dt>
                <dd>1,250.00</dd>
              </div>
            </dl>
          </div>

          <div className={styles.heroChip}>
            <Check size={17} aria-hidden="true" />
            Four states, tracked separately
          </div>
        </div>
      </div>
    </section>
  );
}
