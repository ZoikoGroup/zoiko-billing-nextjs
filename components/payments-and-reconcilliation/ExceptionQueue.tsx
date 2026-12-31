"use client";

import { useState } from "react";
import { Info } from "lucide-react";

import { DemoTag, SectionHeading, Status, type Tone } from "./shared";
import styles from "./payments.module.css";

type Kind =
  | "Short payment"
  | "Unidentified receipt"
  | "Duplicate candidate"
  | "Failed provider event";

const kinds: Record<Kind, { tone: Tone; why: string; not: string; actions: string[] }> = {
  "Short payment": {
    tone: "amber",
    why: "The receipt is smaller than the amount due on the invoice it matches.",
    not: "It is not an overpayment error or a dispute by default.",
    actions: [
      "Contact the customer about the remaining balance",
      "Or route a write-off / adjustment for approval",
      "Keep the invoice partially paid until resolved",
    ],
  },
  "Unidentified receipt": {
    tone: "red",
    why: "Money was received without a payer or reference that points to an open invoice.",
    not: "It is not a failed payment, and it is not assigned to a best guess.",
    actions: [
      "Assign an owner to the receipt",
      "Check the payer details with the bank or provider",
      "Link it to an invoice, or keep it unallocated",
    ],
  },
  "Duplicate candidate": {
    tone: "blue",
    why: "The receipt looks like another receipt suggested for the same invoice.",
    not: "It is not a confirmed duplicate until a person reviews it.",
    actions: [
      "Compare the references, amounts and value dates",
      "Confirm one match and reject the other",
      "If the customer paid twice, request a refund for approval",
    ],
  },
  "Failed provider event": {
    tone: "red",
    why: "An event from the provider could not be processed, so the payment outcome is not known.",
    not: "It is not proof that the payment itself failed.",
    actions: [
      "Check the provider connection and the event reference",
      "Ask the provider to confirm the outcome",
      "Leave the invoice unchanged until it is confirmed",
    ],
  },
};

const exceptions: {
  id: string;
  kind: Kind;
  from: string;
  to: string;
  amount: string;
  owner: string;
  status: [Tone, string];
}[] = [
  {
    id: "EXC-301",
    kind: "Short payment",
    from: "RCT-5531",
    to: "INV-2042",
    amount: "1,000.00 of 2,250.00",
    owner: "AR analyst",
    status: ["amber", "Open"],
  },
  {
    id: "EXC-302",
    kind: "Unidentified receipt",
    from: "RCT-5534",
    to: "—",
    amount: "640.00",
    owner: "AR analyst queue",
    status: ["red", "Unassigned"],
  },
  {
    id: "EXC-303",
    kind: "Duplicate candidate",
    from: "RCT-5536",
    to: "INV-2039",
    amount: "480.00",
    owner: "Payment operations",
    status: ["blue", "In review"],
  },
  {
    id: "EXC-304",
    kind: "Failed provider event",
    from: "EVT-8812",
    to: "INV-2045",
    amount: "—",
    owner: "Integration owner",
    status: ["gray", "Waiting on provider"],
  },
  {
    id: "EXC-305",
    kind: "Short payment",
    from: "RCT-5540",
    to: "INV-2047",
    amount: "300.00 of 360.00",
    owner: "AR analyst",
    status: ["blue", "Adjustment awaiting approval"],
  },
];

const filters: ("All" | Kind)[] = ["All", ...(Object.keys(kinds) as Kind[])];

const inFilter = (filter: "All" | Kind) =>
  filter === "All" ? exceptions : exceptions.filter(({ kind }) => kind === filter);

export default function ExceptionQueue() {
  const [filter, setFilter] = useState<"All" | Kind>("All");
  const [selectedId, setSelectedId] = useState(exceptions[0].id);

  const visible = inFilter(filter);
  const selected = visible.find(({ id }) => id === selectedId) ?? visible[0];
  const detail = kinds[selected.kind];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="Exception handling"
          title="Every exception has an owner and a next step."
          text="Short payments, unidentified receipts, duplicate candidates and failed provider events become reviewable items — not dead ends. Filter the queue and select an item."
        />

        <div className={styles.filters} role="group" aria-label="Filter exceptions">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
              className={styles.filter}
            >
              {name} <span>{inFilter(name).length}</span>
            </button>
          ))}
        </div>

        <div className={styles.exceptionGrid}>
          <div className={styles.queue}>
            <div className={styles.queueHead}>
              <h3 className={styles.h4}>Exception queue</h3>
              <DemoTag>Synthetic data · Not real customers</DemoTag>
            </div>
            <ul>
              {visible.map(({ id, kind, from, to, amount, owner, status }) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={id === selected.id}
                    onClick={() => setSelectedId(id)}
                    className={styles.queueRow}
                  >
                    <span className={styles.queueId}>{id}</span>
                    <span>
                      <Status tone={kinds[kind].tone}>{kind}</Status>
                    </span>
                    <span className={styles.queueCell}>
                      <span>
                        <b>{from}</b> → {to}
                      </span>
                      <span>{amount}</span>
                    </span>
                    <span className={styles.queueCell}>
                      <b>{owner}</b>
                      <span>Owner</span>
                    </span>
                    <span className={styles.queueStatus}>
                      <Status tone={status[0]}>{status[1]}</Status>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.exceptionDetail} aria-live="polite">
            <div className={styles.exceptionHead}>
              <div className={styles.label}>{selected.id} · Synthetic</div>
              <h3>{selected.kind}</h3>
              <Status tone={selected.status[0]}>{selected.status[1]}</Status>
            </div>
            <div className={styles.exceptionBody}>
              <h4 className={styles.label}>Why it is here</h4>
              <p>{detail.why}</p>
              <p className={styles.caution}>
                <Info size={16} aria-hidden="true" />
                {detail.not}
              </p>
              <h4 className={styles.label}>Next actions</h4>
              <ol>
                {detail.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ol>
              <dl>
                <div className={styles.field}>
                  <dt>Accountable owner</dt>
                  <dd>{selected.owner}</dd>
                </div>
                <div className={styles.field}>
                  <dt>Linked records</dt>
                  <dd>
                    {selected.from} → {selected.to}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
