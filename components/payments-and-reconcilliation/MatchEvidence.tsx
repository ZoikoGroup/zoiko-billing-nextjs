"use client";

import {
  FileText,
  History,
  ReceiptText,
  Search,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading, Status, type Tone } from "./shared";
import { useTabs } from "./useTabs";
import styles from "./payments.module.css";

const receipt = [
  ["Amount", "1,000.00 USD"],
  ["Reference", "INV-2042"],
  ["Value date", "Day 12"],
  ["Payer", "Customer B Ltd"],
  ["Provider response", "Received"],
];

const invoice = [
  ["Amount due", "2,250.00 USD"],
  ["Customer", "Customer B"],
  ["Due", "Day 30"],
  ["Document", "Issued · v1"],
  ["Entity", "Example entity"],
];

const evidence: [string, string, string, Tone, string][] = [
  ["Payment reference", "INV-2042", "INV-2042", "green", "Same"],
  ["Amount", "1,000.00", "2,250.00 due", "amber", "Short by 1,250.00"],
  ["Value date", "Day 12", "Due day 30", "green", "Within terms"],
  ["Payer name", "Customer B Ltd (example)", "Customer B (example)", "blue", "Similar"],
  ["Currency", "USD", "USD", "green", "Same"],
];

const stages: {
  name: string;
  title: string;
  status: [Tone, string];
  actor: string;
  action: string;
  balance: string;
  history: string;
}[] = [
  {
    name: "Candidate",
    title: "Candidate match · not confirmed",
    status: ["blue", "Candidate"],
    actor: "Automated",
    action: "Suggested by a matching rule",
    balance: "Invoice balance unchanged · 2,250.00",
    history: "Rule suggested link RCT-5531 → INV-2042",
  },
  {
    name: "Reviewed",
    title: "Match confirmed · short payment",
    status: ["green", "Confirmed"],
    actor: "Human",
    action: "Confirmed by a reviewer",
    balance: "Allocation ready to record · 1,000.00",
    history: "Reviewer confirmed link RCT-5531 → INV-2042",
  },
  {
    name: "Recorded",
    title: "Allocation recorded",
    status: ["amber", "Partially paid"],
    actor: "Automated",
    action: "Added to the invoice history",
    balance: "Remaining invoice balance · 1,250.00",
    history: "1,000.00 allocated from RCT-5531 to INV-2042",
  },
];

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Search,
    title: "Evidence first",
    text: "Reference, amount, value date, payer and currency are shown side by side.",
  },
  {
    icon: UserRoundCheck,
    title: "Human review",
    text: "Candidates are confirmed or rejected by a person. Automated and human actions are labeled.",
  },
  {
    icon: History,
    title: "Recorded outcome",
    text: "The allocation and who confirmed it are added to the invoice history.",
  },
];

function RecordCard({
  icon: Icon,
  id,
  type,
  rows,
}: {
  icon: LucideIcon;
  id: string;
  type: string;
  rows: string[][];
}) {
  return (
    <div className={styles.recordCard}>
      <div className={styles.recordHead}>
        <span className={styles.icon}>
          <Icon size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className={styles.record}>{id}</h3>
          <p className={styles.small}>{type} · synthetic</p>
        </div>
      </div>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function MatchEvidence() {
  const { active, tabProps, panelProps } = useTabs(stages.length);
  const stage = stages[active];

  return (
    <section
      id="reconciliation-workflow"
      className={`${styles.section} ${styles.dark} ${styles.anchor}`}
    >
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="Reconciliation workflow"
          title="The evidence behind every match."
          text="A suggestion is not a decision. Step through one synthetic example to see how a candidate becomes a recorded allocation — and who acted at each stage."
        />

        <div role="tablist" aria-label="Match stages" className={styles.stageTabs}>
          {stages.map(({ name }, index) => (
            <button key={name} {...tabProps(index)} className={styles.stageTab}>
              {index + 1} · {name}
            </button>
          ))}
        </div>

        <div className={styles.evidenceGrid}>
          <RecordCard icon={ReceiptText} id="RCT-5531" type="Receipt" rows={receipt} />

          <div className={styles.evidence}>
            <div
              className={styles.evidenceScroll}
              tabIndex={0}
              role="region"
              aria-label="Evidence comparison"
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Evidence</th>
                    <th scope="col">Receipt</th>
                    <th scope="col">Invoice</th>
                    <th scope="col">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {evidence.map(([label, left, right, tone, result]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{left}</td>
                      <td>{right}</td>
                      <td>
                        <Status tone={tone}>{result}</Status>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div {...panelProps} className={styles.stage}>
              <div className={styles.rowBetween}>
                <h3 className={styles.h4}>{stage.title}</h3>
                <Status tone={stage.status[0]}>{stage.status[1]}</Status>
              </div>
              <p className={styles.small}>
                <span className={styles.actor}>{stage.actor}</span> {stage.action}
              </p>
              <b>{stage.balance}</b>
              <p className={styles.stageHistory}>History · {stage.history}</p>
            </div>
          </div>

          <RecordCard icon={FileText} id="INV-2042" type="Invoice" rows={invoice} />
        </div>

        <div className={styles.principles}>
          {principles.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <span>
                <Icon size={19} aria-hidden="true" />
              </span>
              <div>
                <h3 className={styles.h4}>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
