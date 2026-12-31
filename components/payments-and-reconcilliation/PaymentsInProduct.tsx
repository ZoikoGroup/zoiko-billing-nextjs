import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Pending, SectionHeading, Status, Tag } from "./shared";
import styles from "./payments.module.css";

const CURRENT = "Payments & reconciliation";

const groups = [
  {
    title: "Billing & collections",
    start: 1,
    pages: ["Invoices", CURRENT, "Accounts receivable", "Credit notes & refunds"],
  },
  {
    title: "Recurring revenue",
    start: 5,
    pages: ["Subscriptions", "Recurring billing", "Usage-based billing"],
  },
  {
    title: "Finance controls",
    start: 8,
    pages: ["Reporting & audit", "Multi-entity controls", "Roles & permissions"],
  },
];

function PageState({ page }: { page: string }) {
  if (page === "Invoices") return <Status tone="green">Published</Status>;
  if (page === CURRENT) return <Status tone="blue">You are here</Status>;
  if (page === "Usage-based billing") return <Tag tone="violet">Availability varies</Tag>;
  return <Pending />;
}

export default function PaymentsInProduct() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading eyebrow="More in product" title="Where payments fit." />
        <div className={styles.menuGrid}>
          {groups.map(({ title, start, pages }) => (
            <div key={title} className={styles.menu}>
              <h3 className={styles.label}>{title}</h3>
              <ul>
                {pages.map((page, index) => {
                  const label = `${String(start + index).padStart(2, "0")} · ${page}`;
                  return (
                    <li key={page} aria-current={page === CURRENT ? "page" : undefined}>
                      {page === "Invoices" ? (
                        <Link href="/invoices">
                          {label}
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      ) : (
                        <span>{label}</span>
                      )}
                      <PageState page={page} />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
