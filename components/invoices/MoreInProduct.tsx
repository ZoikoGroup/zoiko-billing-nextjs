import { Note, SectionHeading, Status } from "./shared";
import styles from "./invoices.module.css";

const groups = [
  {
    title: "Billing & collections",
    start: 1,
    pages: ["Invoices", "Payments & reconciliation", "Accounts receivable", "Credit notes & refunds"],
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
  if (page === "Invoices") return <Status tone="blue">You are here</Status>;
  if (page === "Usage-based billing") return <Note tone="amber">Availability varies</Note>;
  return <Note>Pending approval</Note>;
}

export default function MoreInProduct() {
  return (
    <section className={`${styles.section} ${styles.soft}`}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="More in product"
          title="The rest of the Product menu."
          text="Invoices is the first page published. The others are listed for continuity and will link once each is approved."
        />
        <div className={styles.menuGrid}>
          {groups.map((group) => (
            <div key={group.title} className={styles.menuCard}>
              <h3 className={styles.label}>{group.title}</h3>
              <ul>
                {group.pages.map((page, index) => (
                  <li
                    key={page}
                    aria-current={page === "Invoices" ? "page" : undefined}
                  >
                    <span>
                      {String(group.start + index).padStart(2, "0")} · {page}
                    </span>
                    <PageState page={page} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
