import { Info, UserRound, UserRoundCheck, UsersRound, type LucideIcon } from "lucide-react";

import { DemoTag, SectionHeading, Tag } from "./shared";
import styles from "./payments.module.css";

const roles: { icon: LucideIcon; title: string; text: string; configured?: boolean }[] = [
  {
    icon: UserRound,
    title: "Preparer",
    text: "Reviews evidence and proposes matches or adjustments.",
  },
  {
    icon: UserRoundCheck,
    title: "Approver",
    text: "Approves refunds, write-offs and adjustments.",
    configured: true,
  },
  {
    icon: UsersRound,
    title: "Separation of duties",
    text: "The person who proposes is not the person who approves.",
    configured: true,
  },
];

const returns = [
  {
    title: "Refund",
    text: "Money you choose to return to a customer.",
    source: "Your decision",
  },
  {
    title: "Reversal",
    text: "A payment pulled back by a provider or bank.",
    source: "Provider or bank",
  },
  {
    title: "Chargeback",
    text: "A dispute raised through the payer’s card or bank.",
    source: "Payer dispute",
  },
];

const history: {
  time: string;
  title: string;
  text: string;
  actor: string;
  tone: "teal" | "violet" | "blue";
  refund?: boolean;
}[] = [
  {
    time: "09:14",
    title: "Payment received",
    text: "Reference and value date captured",
    actor: "Provider · Provider event",
    tone: "teal",
  },
  {
    time: "09:15",
    title: "Candidate suggested",
    text: "Link to INV-2042 proposed",
    actor: "Rule · Matching rule",
    tone: "violet",
  },
  {
    time: "10:02",
    title: "Match confirmed",
    text: "Short payment flagged",
    actor: "Person · Reviewer",
    tone: "blue",
  },
  {
    time: "14:30",
    title: "Refund requested",
    text: "Over-collection on a separate receipt",
    actor: "Person · AR analyst",
    tone: "blue",
    refund: true,
  },
  {
    time: "15:05",
    title: "Refund approved",
    text: "Approved under configured role",
    actor: "Person · Approver",
    tone: "blue",
    refund: true,
  },
  {
    time: "15:06",
    title: "Refund recorded",
    text: "Linked to the original payment",
    actor: "Provider · Provider response",
    tone: "teal",
    refund: true,
  },
];

export default function ControlsAudit() {
  return (
    <section className={`${styles.section} ${styles.fade}`}>
      <div className={`${styles.container} ${styles.controlsGrid}`}>
        <div>
          <SectionHeading
            eyebrow="Controls & audit"
            title="Reconstruct any payment decision."
            text="Each step records what happened, who or what acted, and when — so a controller or auditor can follow the chain."
          />
          <ul className={styles.roles}>
            {roles.map(({ icon: Icon, title, text, configured }) => (
              <li key={title}>
                <span className={styles.icon}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className={styles.h4}>{title}</h3>
                  <p className={styles.small}>{text}</p>
                </div>
                {configured && <Tag tone="violet">When configured</Tag>}
              </li>
            ))}
          </ul>
          <div className={styles.returns}>
            {returns.map(({ title, text, source }) => (
              <div key={title}>
                <h3 className={styles.h4}>{title}</h3>
                <p className={styles.small}>{text}</p>
                <span>{source}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.history}>
          <div className={styles.rowBetween}>
            <h3 className={styles.h3}>Payment history · INV-2042</h3>
            <DemoTag />
          </div>
          <ol>
            {history.map(({ time, title, text, actor, tone, refund }) => (
              <li key={time} className={refund ? styles.historyRefund : undefined}>
                <time>{time}</time>
                <span className={styles.historyDot} aria-hidden="true" />
                <div className={styles.historyCard}>
                  <div>
                    <h4>{title}</h4>
                    <p className={styles.small}>{text}</p>
                  </div>
                  <Tag tone={tone}>{actor}</Tag>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.historyNote}>
            <Info size={17} aria-hidden="true" />
            <span>
              Each entry shows its actor type — <b>Person</b>, <b>Rule</b> or{" "}
              <b>Provider</b>. The public product description says refunds and reversals
              are kept in sequence; specific retention and immutability controls are
              confirmed for your setup during a demo.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
