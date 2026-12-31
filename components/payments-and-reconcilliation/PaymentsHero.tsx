import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

import { BOOK_DEMO_URL } from "@/components/header/navigation-data";

import ReceiptsIllustration from "./ReceiptsIllustration";
import { DemoTag, Status, type Tone } from "./shared";
import styles from "./payments.module.css";

const receipts: {
  id: string;
  payer: string;
  amount: string;
  payment: [Tone, string];
  match: [Tone, string];
}[] = [
  {
    id: "RCT-5520",
    payer: "Customer A (example)",
    amount: "2,000.00",
    payment: ["green", "Received"],
    match: ["green", "Matched"],
  },
  {
    id: "RCT-5531",
    payer: "Customer B (example)",
    amount: "1,000.00",
    payment: ["amber", "Received · short"],
    match: ["green", "Matched"],
  },
  {
    id: "RCT-5536",
    payer: "Customer C (example)",
    amount: "480.00",
    payment: ["green", "Received"],
    match: ["blue", "Candidate"],
  },
  {
    id: "RCT-5534",
    payer: "Payer unknown",
    amount: "640.00",
    payment: ["green", "Received"],
    match: ["red", "Unmatched"],
  },
];

export default function PaymentsHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroIntro}>
          <div className={styles.eyebrow}>Payments &amp; Reconciliation</div>
          <h1 className={styles.h1}>
            Know what was paid, what matched,{" "}
            <span className={styles.accent}>and what needs review.</span>
          </h1>
          <p className={styles.heroText}>
            Track payment outcomes against invoices, identify unmatched receipts, and
            keep exceptions visible in one controlled billing workflow.
          </p>
          <div className={styles.actions}>
            <Link href={BOOK_DEMO_URL} className={`${styles.button} ${styles.primary}`}>
              Book a Demo
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="#reconciliation-workflow"
              className={`${styles.button} ${styles.outline}`}
            >
              Explore the workflow
            </Link>
          </div>
          <p className={styles.infoNote}>
            <Info size={16} aria-hidden="true" />
            Payment methods and integration availability vary by provider, market and
            configuration.
          </p>
        </div>

        <div className={styles.heroPanel}>
          <ReceiptsIllustration />

          <div className={styles.receipts}>
            <div className={styles.receiptsHead}>
              <div>
                <h2 className={styles.h3}>Today’s receipts</h2>
                <p className={styles.small}>
                  Last updated 09:42 (example) · Source: example provider
                </p>
              </div>
              <DemoTag>Synthetic data</DemoTag>
            </div>
            <ul>
              {receipts.map(({ id, payer, amount, payment, match }) => (
                <li key={id}>
                  <div className={styles.receiptTop}>
                    <b>{id}</b>
                    <b className={styles.receiptAmount}>{amount}</b>
                  </div>
                  <div className={styles.receiptPayer}>{payer}</div>
                  <div className={styles.receiptStates}>
                    <span>
                      Payment <Status tone={payment[0]}>{payment[1]}</Status>
                    </span>
                    <span>
                      Match <Status tone={match[0]}>{match[1]}</Status>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.small}>
              Payment status and match status are shown separately on every receipt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
