"use client";

import { Fragment, useState } from "react";
import {
  ArrowRight,
  Eye,
  Hash,
  PenLine,
  Send,
  Undo2,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import { Note, SectionHeading, Status, type Tone } from "./shared";
import styles from "./invoices.module.css";

const steps: { icon: LucideIcon; title: string; note: string; text: string }[] = [
  {
    icon: PenLine,
    title: "Draft",
    note: "Editable · not sent",
    text: "The invoice is prepared and can still be edited. It has no issued number yet and has not been sent.",
  },
  {
    icon: Eye,
    title: "Review",
    note: "Where approval is configured",
    text: "The draft is routed to the roles your organization configures. A reviewer can approve it or return it for rework.",
  },
  {
    icon: UserRoundCheck,
    title: "Approved",
    note: "Recorded with approver and time",
    text: "The approval is recorded with who approved the invoice and when. The invoice is ready to be issued.",
  },
  {
    icon: Hash,
    title: "Issued",
    note: "Number and version fixed",
    text: "The invoice receives its number and version. From here it is not edited; changes are made through linked documents.",
  },
  {
    icon: Send,
    title: "Delivery outcome",
    note: "Separate delivery state",
    text: "Delivery is tracked on its own, for example as pending, delivered or failed. Delivered does not mean paid.",
  },
  {
    icon: Undo2,
    title: "Related correction",
    note: "Original preserved",
    text: "A correction is made with a linked credit note that references the invoice. The original stays unchanged.",
  },
];

const tracks: { title: string; states: [Tone, string][]; text: string }[] = [
  {
    title: "Invoice state",
    states: [
      ["gray", "Draft"],
      ["blue", "Issued"],
      ["blue", "Corrected"],
    ],
    text: "The document itself.",
  },
  {
    title: "Payment state",
    states: [
      ["gray", "Unallocated"],
      ["amber", "Partially allocated"],
      ["green", "Paid in full"],
    ],
    text: "Covered under Payments & reconciliation.",
  },
  {
    title: "Receivable state",
    states: [
      ["amber", "Outstanding"],
      ["red", "Overdue"],
      ["green", "Settled"],
    ],
    text: "Covered under Accounts receivable.",
  },
];

export default function InvoiceLifecycle() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const ActiveIcon = step.icon;

  return (
    <section
      id="invoice-lifecycle"
      className={`${styles.section} ${styles.soft} ${styles.anchor}`}
    >
      <div className={styles.container}>
        <SectionHeading
          centered
          eyebrow="Invoice lifecycle"
          title="From draft to correction, one step at a time."
          text="Select a step to see what it means. Payment and receivable states run alongside — they are never the same thing as the invoice state."
        />

        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, note }, index) => (
            <li key={title}>
              <button
                type="button"
                className={styles.step}
                aria-pressed={index === active}
                aria-controls="invoice-step-detail"
                onClick={() => setActive(index)}
              >
                <span className={styles.stepIcon}>
                  <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                  <span className={styles.stepNumber}>{index + 1}</span>
                </span>
                <span className={styles.stepTitle}>{title}</span>
                <span className={styles.stepNote}>{note}</span>
              </button>
            </li>
          ))}
        </ol>

        <div
          id="invoice-step-detail"
          className={styles.stepDetail}
          aria-live="polite"
        >
          <span className={styles.stepDetailIcon}>
            <ActiveIcon size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <h3 className={styles.h3}>
              {active + 1} · {step.title}
            </h3>
            <p className={styles.body}>{step.text}</p>
            <Note tone="amber">{step.note}</Note>
          </div>
        </div>

        <div className={styles.tracks}>
          {tracks.map((track) => (
            <div key={track.title} className={styles.track}>
              <h3 className={styles.label}>{track.title}</h3>
              <div className={styles.trackStates}>
                {track.states.map(([tone, label], index) => (
                  <Fragment key={label}>
                    {index > 0 && <ArrowRight size={15} aria-hidden="true" />}
                    <Status tone={tone}>{label}</Status>
                  </Fragment>
                ))}
              </div>
              <p className={styles.small}>{track.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
