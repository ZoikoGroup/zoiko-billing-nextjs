import { CreditCard, Landmark, Layers2, type LucideIcon } from "lucide-react";

import DataStates from "./DataStates";
import HandoffsIllustration from "./HandoffsIllustration";
import { Pending, SectionHeading, Tag } from "./shared";
import styles from "./payments.module.css";

const systems: { icon: LucideIcon; title: string; text: string; tag: string }[] = [
  {
    icon: CreditCard,
    title: "Payment providers",
    text: "Payment outcomes with references, value dates and provider responses.",
    tag: "Availability varies by provider",
  },
  {
    icon: Landmark,
    title: "Banks & statements",
    text: "Receipts to compare with open invoices, for review and matching.",
    tag: "Availability varies by market",
  },
  {
    icon: Layers2,
    title: "Accounting & ERP",
    text: "Reconciled outcomes handed on to the ledger you already use.",
    tag: "Confirm before relying on it",
  },
];

export default function IntegrationHandoffs() {
  return (
    <section className={`${styles.section} ${styles.tinted}`}>
      <div className={styles.container}>
        <div className={styles.handoffGrid}>
          <HandoffsIllustration />
          <div>
            <SectionHeading
              eyebrow="Integrations"
              title="Handoffs from the systems that know what was paid."
              text="Payment outcomes arrive from providers and banks, and reconciled results can be handed on to your accounting system — where those connections are available for you."
            />
            <ul className={styles.systems}>
              {systems.map(({ icon: Icon, title, text, tag }) => (
                <li key={title}>
                  <span className={styles.systemIcon}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className={styles.h4}>{title}</h3>
                    <p className={styles.small}>{text}</p>
                    <Tag tone="violet">{tag}</Tag>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.small}>
              Named providers are listed only after approval. The Integrations directory
              is <Pending>pending approval</Pending>.
            </p>
          </div>
        </div>
        <DataStates />
      </div>
    </section>
  );
}
