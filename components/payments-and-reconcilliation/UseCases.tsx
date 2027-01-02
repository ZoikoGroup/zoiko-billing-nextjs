import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Pending, SectionHeading, Tag } from "./shared";
import styles from "./payments.module.css";

const cases = [
  {
    title: "Finance & AR teams",
    text: "See what is matched, partly paid and unmatched in one place, with an owner on every exception.",
    image: "finance-ar-team-meeting.webp",
    alt: "Finance team seated in an open office listening to a colleague present",
    link: { label: "Start from Invoices", href: "/invoices" },
  },
  {
    title: "Recurring billing",
    text: "Each cycle’s payment attaches to that cycle’s invoice. A failed collection becomes an exception, not a silent gap.",
    image: "recurring-revenue-charts.webp",
    alt: "Laptop on a desk showing charts and summary figures",
    pending: "Recurring billing · page pending approval",
  },
  {
    title: "Multi-entity",
    text: "Receipts stay within their entity — ledgers are never combined silently. Original, settlement and reporting currencies are kept apart.",
    image: "multi-entity-office-towers.webp",
    alt: "Office towers seen from street level",
    currencies: ["Original", "Settlement", "Reporting"],
    pending: "Multi-entity controls · page pending approval",
  },
];

export default function UseCases() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="Use cases"
          title="Built around how finance teams work."
          text="The same reconciliation model fits a single AR team, recurring revenue and businesses with several entities."
        />
        <div className={styles.cases}>
          {cases.map(({ title, text, image, alt, currencies, link, pending }) => (
            <article key={title} className={styles.case}>
              <Image
                src={`/images/payments-and-reconcilliation/${image}`}
                alt={alt}
                width={430}
                height={269}
              />
              <div className={styles.caseBody}>
                <h3>{title}</h3>
                <p className={styles.small}>{text}</p>
                {currencies && (
                  <div className={styles.caseTags}>
                    {currencies.map((currency) => (
                      <Tag key={currency} tone="plain">
                        {currency}
                      </Tag>
                    ))}
                  </div>
                )}
                <div className={styles.caseFoot}>
                  {link && (
                    <Link href={link.href} className={styles.textLink}>
                      {link.label}
                      <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  )}
                  {pending && <Pending>{pending}</Pending>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
