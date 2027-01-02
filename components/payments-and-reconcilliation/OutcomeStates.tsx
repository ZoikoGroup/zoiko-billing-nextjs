"use client";

import {
  Check,
  CircleQuestionMark,
  Eye,
  RefreshCcw,
  Split,
  Undo2,
  type LucideIcon,
} from "lucide-react";

import { DemoTag, SectionHeading, Status, type Tone } from "./shared";
import { useTabs } from "./useTabs";
import styles from "./payments.module.css";

const outcomes: {
  icon: LucideIcon;
  title: string;
  note: string;
  tone: Tone;
  means: string;
  notMeans: string;
  next: string;
  owner: string;
  example: {
    link: string;
    states: [label: string, tone: Tone, value: string][];
    amount: string;
  };
}[] = [
  {
    icon: Check,
    title: "Matched",
    note: "Confirmed link",
    tone: "green",
    means:
      "A receipt is linked to an invoice, and the link has been confirmed by a person or an approved rule.",
    notMeans: "That the funds have settled in your bank, or that the period is reconciled.",
    next: "None required. The match appears in the invoice history.",
    owner: "No owner needed",
    example: {
      link: "RCT-5520 → INV-2041",
      states: [
        ["Payment", "green", "Received"],
        ["Match", "green", "Matched · confirmed"],
        ["Invoice", "green", "Paid in full"],
      ],
      amount: "2,000.00 of 2,000.00",
    },
  },
  {
    icon: Split,
    title: "Partially paid",
    note: "Balance remains",
    tone: "amber",
    means: "A confirmed receipt covers part of the invoice, and a balance is still due.",
    notMeans: "That the customer is disputing the invoice, or that the balance is written off.",
    next: "Contact the customer about the balance, or route an adjustment for approval.",
    owner: "AR analyst",
    example: {
      link: "RCT-5531 → INV-2042",
      states: [
        ["Payment", "amber", "Received · short"],
        ["Match", "green", "Matched · confirmed"],
        ["Invoice", "amber", "Partially paid"],
      ],
      amount: "1,000.00 of 2,250.00",
    },
  },
  {
    icon: CircleQuestionMark,
    title: "Unmatched",
    note: "No invoice yet",
    tone: "red",
    means: "Money was received, but it is not linked to any invoice.",
    notMeans: "That the payment failed, or that it belongs to the closest-looking invoice.",
    next: "Identify the payer, then link the receipt to an invoice or keep it on hold.",
    owner: "AR analyst queue",
    example: {
      link: "RCT-5534 → —",
      states: [
        ["Payment", "green", "Received"],
        ["Match", "red", "Unmatched"],
        ["Invoice", "gray", "None linked"],
      ],
      amount: "640.00 unallocated",
    },
  },
  {
    icon: Eye,
    title: "Candidate match",
    note: "Not yet confirmed",
    tone: "blue",
    means: "A rule suggests that a receipt and an invoice belong together.",
    notMeans: "That the invoice is paid. Its balance does not change until the match is confirmed.",
    next: "Review the evidence, then confirm or reject the suggestion.",
    owner: "Payment operations",
    example: {
      link: "RCT-5536 → INV-2039",
      states: [
        ["Payment", "green", "Received"],
        ["Match", "blue", "Candidate"],
        ["Invoice", "gray", "Balance unchanged"],
      ],
      amount: "480.00 suggested",
    },
  },
  {
    icon: RefreshCcw,
    title: "Reversed",
    note: "Pulled back by provider or bank",
    tone: "red",
    means: "A payment that was received has been pulled back by the provider or bank.",
    notMeans: "That you chose to return the money, or that the original payment is erased.",
    next: "Check the reason given, then follow up on the reopened balance.",
    owner: "AR analyst",
    example: {
      link: "RCT-5512 → INV-2036",
      states: [
        ["Payment", "red", "Reversed"],
        ["Match", "gray", "Released"],
        ["Invoice", "amber", "Balance reopened"],
      ],
      amount: "0.00 of 900.00",
    },
  },
  {
    icon: Undo2,
    title: "Refunded",
    note: "Returned by you",
    tone: "gray",
    means: "You chose to return some or all of a payment to the customer.",
    notMeans: "That the bank reversed the payment, or that the invoice was cancelled.",
    next: "None required once recorded. The refund stays linked to the original payment.",
    owner: "Approver, where configured",
    example: {
      link: "RCT-5508 → INV-2033",
      states: [
        ["Payment", "green", "Received"],
        ["Refund", "gray", "Refund recorded"],
        ["History", "blue", "Linked to payment"],
      ],
      amount: "150.00 of 750.00 returned",
    },
  },
];

export default function OutcomeStates() {
  const { active, tabProps, panelProps } = useTabs(outcomes.length);
  const outcome = outcomes[active];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="Outcome states"
          title="Six outcomes, each with its own meaning."
          text="Select an outcome to see what it means, what it does not mean, and who acts next. Use the arrow keys to move between outcomes."
        />
        <div className={styles.outcomeGrid}>
          <div
            role="tablist"
            aria-label="Payment outcomes"
            aria-orientation="vertical"
            className={styles.outcomeTabs}
          >
            {outcomes.map(({ icon: Icon, title, note }, index) => (
              <button key={title} {...tabProps(index)} className={styles.outcomeTab}>
                <span className={styles.outcomeIcon}>
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span>
                  <b>{title}</b>
                  <small>{note}</small>
                </span>
              </button>
            ))}
          </div>

          <div {...panelProps} className={styles.outcomePanel}>
            <div className={styles.outcomeHead}>
              <h3>{outcome.title}</h3>
              <Status tone={outcome.tone}>Outcome state</Status>
            </div>
            <div className={styles.outcomeBody}>
              <dl className={styles.outcomeFacts}>
                <dt className={styles.label}>What it means</dt>
                <dd>{outcome.means}</dd>
                <dt className={styles.label}>What it does not mean</dt>
                <dd className={styles.notMeans}>{outcome.notMeans}</dd>
                <dt className={styles.label}>Next action</dt>
                <dd>{outcome.next}</dd>
                <dt className={styles.label}>Owner</dt>
                <dd>{outcome.owner}</dd>
              </dl>
              <div className={styles.outcomeExampleWrap}>
                <div className={styles.outcomeExample}>
                  <div className={styles.rowBetween}>
                    <b className={styles.record}>{outcome.example.link}</b>
                    <DemoTag />
                  </div>
                  {outcome.example.states.map(([label, tone, value]) => (
                    <div key={label} className={styles.field}>
                      <span>{label}</span>
                      <Status tone={tone}>{value}</Status>
                    </div>
                  ))}
                  <div className={styles.outcomeAmount}>{outcome.example.amount}</div>
                  <p className={styles.fine}>
                    Last updated: example time · Source: example provider event
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
