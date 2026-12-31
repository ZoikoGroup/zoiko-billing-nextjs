import { Plus } from "lucide-react";

import { SectionHeading } from "./shared";
import styles from "./invoices.module.css";

const faqs = [
  {
    question: "When is an invoice issued?",
    answer:
      "An invoice is issued when it moves out of draft and receives its number and version. Where approval is configured, that happens after the required approval. Until then it can still be edited and has not been sent.",
  },
  {
    question: "Can invoices require approval before they are issued?",
    answer:
      "Yes, where approval is configured. Drafts are routed to the roles your organization chooses, and a reviewer can approve them or return them for rework. The decision is recorded with who made it and when.",
  },
  {
    question: "How do I correct an issued invoice?",
    answer:
      "Issue a linked credit note that references the original invoice. The original is never edited after issue, so both the invoice and its correction stay visible in the history.",
  },
  {
    question: "Does “delivered” mean the invoice has been paid?",
    answer:
      "No. Delivery only describes whether the invoice reached the customer. Payment is tracked separately through allocation and the remaining balance.",
  },
  {
    question: "How is payment status shown on an invoice?",
    answer:
      "Allocation shows whether an invoice is unallocated, partially allocated or paid in full. The remaining balance shows what is still due after payments and credit notes.",
  },
  {
    question: "Can different entities issue their own invoices?",
    answer:
      "Issuers, numbering and settings can differ by entity. What is available depends on your plan, configuration and jurisdiction.",
  },
  {
    question: "Does Zoiko Billing guarantee tax or e-invoicing compliance?",
    answer:
      "No. Tax and e-invoicing rules differ by country, and supported features depend on your entity, jurisdiction and configuration. Confirm your obligations with a qualified adviser.",
  },
];

export default function InvoicesFAQ() {
  return (
    <section className={styles.section}>
      <div className={`${styles.container} ${styles.faqGrid}`}>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions about invoices."
          text="Straight answers on issuing, approval, corrections, delivery and payment status."
        />
        <div className={styles.faqList}>
          {faqs.map(({ question, answer }) => (
            <details key={question} className={styles.faq}>
              <summary>
                {question}
                <span className={styles.faqIcon}>
                  <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
                </span>
              </summary>
              <p className={styles.body}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
