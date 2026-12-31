import Link from "next/link";
import {
  FileText,
  History,
  ReceiptText,
  Shuffle,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading, Tag } from "./shared";
import styles from "./payments.module.css";

const steps: {
  icon: LucideIcon;
  title: string;
  text: string;
  tag: string;
  color?: "amber" | "green";
}[] = [
  {
    icon: FileText,
    title: "Invoice",
    text: "An issued invoice sets the amount, currency and reference to look for.",
    tag: "Starts on Invoices",
  },
  {
    icon: ReceiptText,
    title: "Payment outcome",
    text: "A provider or bank reports what happened — with payment reference, value date and provider response.",
    tag: "Received · failed · reversed",
  },
  {
    icon: Shuffle,
    title: "Matching",
    text: "Receipts are compared with open invoices on reference, amount, payer and date. Suggestions stay candidates until confirmed.",
    tag: "Candidate ≠ matched",
  },
  {
    icon: TriangleAlert,
    title: "Exception",
    text: "Anything that does not fit becomes a reviewable exception with an owner and a next action — never a dead end.",
    tag: "Owner assigned",
    color: "amber",
  },
  {
    icon: History,
    title: "Record",
    text: "The outcome attaches to the invoice, and refunds and reversals stay in sequence with the original payment.",
    tag: "History kept in order",
    color: "green",
  },
];

const nodeColors = { amber: styles.nodeAmber, green: styles.nodeGreen };

export default function ReconciliationSteps() {
  return (
    <section className={`${styles.section} ${styles.stepsSection}`}>
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="How reconciliation works"
          title="From invoice to record, in five steps."
          text="Every payment follows the same path. Where it stops — and who picks it up — is always visible."
        />
        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, text, tag, color }, index) => (
            <li key={title} className={styles.step}>
              <span className={`${styles.node} ${color ? nodeColors[color] : ""}`}>
                <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                <span className={styles.nodeNumber} aria-hidden="true">
                  {index + 1}
                </span>
              </span>
              <div className={styles.stepCard}>
                <h3 className={styles.h3}>{title}</h3>
                <p className={styles.small}>{text}</p>
                <Tag>{tag}</Tag>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.stepsNote}>
          <FileText size={17} aria-hidden="true" />
          <span>
            Step 1 starts on the <Link href="/invoices">Invoices page</Link>.
          </span>
        </p>
      </div>
    </section>
  );
}
