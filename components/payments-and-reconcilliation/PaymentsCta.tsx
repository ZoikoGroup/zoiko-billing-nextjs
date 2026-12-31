import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";

import { BOOK_DEMO_URL } from "@/components/header/navigation-data";

import styles from "./payments.module.css";

export default function PaymentsCta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.cta}>
          <div className={styles.ctaText}>
            <h2 className={styles.h2}>See your payment outcomes clearly.</h2>
            <p className={styles.lead}>
              Walk through matching, exceptions and history with our team — using your
              providers, markets and entities.
            </p>
            <div className={styles.actions}>
              <Link href={BOOK_DEMO_URL} className={`${styles.button} ${styles.light}`}>
                Book a Demo
              </Link>
              <Link href="/invoices" className={`${styles.button} ${styles.outline}`}>
                Return to Invoices
              </Link>
              <Link href="/pricing" className={`${styles.button} ${styles.outline}`}>
                View pricing
              </Link>
            </div>
            <p className={styles.infoNote}>
              <Info size={16} aria-hidden="true" />
              Payment methods, providers, banks and settlement timing vary by provider,
              market and configuration. No automatic matching rate is promised.
            </p>
          </div>
          <div className={styles.ctaImage}>
            <Image
              src="/images/payments-and-reconcilliation/billing-dashboard-screen.webp"
              alt="Laptop screen showing a dashboard of charts and summary figures"
              width={610}
              height={456}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
