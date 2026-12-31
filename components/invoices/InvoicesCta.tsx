import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";

import { BOOK_DEMO_URL, CREATE_ACCOUNT_URL } from "@/components/header/navigation-data";

import styles from "./invoices.module.css";

export default function InvoicesCta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.cta}>
          <div>
            <h2 className={styles.h2}>Bring invoicing under one governed record.</h2>
            <p className={styles.lead}>
              Draft, approve, issue, deliver and correct — with every state kept
              separate and every change traceable.
            </p>
            <div className={styles.actions}>
              <a href={CREATE_ACCOUNT_URL} className={`${styles.button} ${styles.light}`}>
                Create account
              </a>
              <Link href={BOOK_DEMO_URL} className={`${styles.button} ${styles.outline}`}>
                Book a demo
              </Link>
              <Link href="/pricing" className={`${styles.button} ${styles.outline}`}>
                View pricing
              </Link>
            </div>
            <p className={styles.infoNote}>
              <Info size={16} aria-hidden="true" />
              Features depend on plan, entity, currency, provider, jurisdiction and
              configuration. No tax or e-invoicing outcome is guaranteed.
            </p>
          </div>
          <Image
            src="/images/invoices/billing-dashboard-laptop.webp"
            alt="Laptop screen showing a dashboard with charts and summary figures"
            width={539}
            height={299}
            className={styles.ctaImage}
          />
        </div>
      </div>
    </section>
  );
}
