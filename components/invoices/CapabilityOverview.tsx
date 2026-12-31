import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Hash,
  Link2,
  PenLine,
  Send,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import { Note, SectionHeading } from "./shared";
import styles from "./invoices.module.css";

const capabilities: {
  icon: LucideIcon;
  title: string;
  text: string;
  footer?: ReactNode;
}[] = [
  {
    icon: PenLine,
    title: "Draft before issue",
    text: "Prepare and edit an invoice as a draft. Nothing is sent or numbered until it is issued.",
  },
  {
    icon: UserRoundCheck,
    title: "Configured approval",
    text: "Route invoices for review by the roles your organization configures, with reject and rework when needed.",
    footer: <Note tone="amber">When configured</Note>,
  },
  {
    icon: Hash,
    title: "Issued number and version",
    text: "An issued invoice carries its number and version, so later changes are traceable instead of silent.",
  },
  {
    icon: Send,
    title: "Delivery state",
    text: "Delivery is tracked separately from the invoice itself, so “issued” never implies “received” or “paid”.",
  },
  {
    icon: Link2,
    title: "Related credit notes",
    text: "Corrections are made with a linked credit note, keeping the original invoice intact.",
    footer: <Note>Credit notes & refunds · page pending approval</Note>,
  },
  {
    icon: Globe,
    title: "Market-dependent availability",
    text: "Numbering, tax and delivery options depend on your plan, entity, currency and jurisdiction.",
    footer: (
      <>
        <Link href="/pricing" className={styles.textLink}>
          Check Pricing <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/global-billing-header" className={styles.textLink}>
          Global Billing <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </>
    ),
  },
];

export default function CapabilityOverview() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          centered
          eyebrow="Capability overview"
          title="Six things every invoice keeps straight."
          text="From the first draft to a linked correction, each invoice keeps its own status, number, delivery and history."
        />
        <div className={styles.capabilityGrid}>
          {capabilities.map(({ icon: Icon, title, text, footer }) => (
            <article key={title} className={styles.capability}>
              <span className={styles.icon}>
                <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className={styles.h3}>{title}</h3>
              <p className={styles.body}>{text}</p>
              {footer && <div className={styles.capabilityFoot}>{footer}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
