import Image from "next/image";
import { Plus } from "lucide-react";

import { SectionHeading } from "./shared";
import styles from "./payments.module.css";

const faqs = [
  {
    question: "What does payment reconciliation mean in Zoiko Billing?",
    answer:
      "It means checking that your records agree with the bank or provider statement for a period, with any exceptions resolved or explained. Matching a receipt to an invoice is one step towards that, not the same thing.",
  },
  {
    question: "Does Zoiko Billing match payments automatically?",
    answer:
      "Matching rules can suggest a link between a receipt and an invoice. A suggestion stays a candidate until a person or an approved rule confirms it. No automatic matching rate is promised.",
  },
  {
    question: "What happens when a customer pays only part of an invoice?",
    answer:
      "The invoice is shown as partially paid with its remaining balance, and the short payment becomes an exception with an owner. You can follow up with the customer or route an adjustment for approval.",
  },
  {
    question: "What is an unmatched receipt?",
    answer:
      "It is money received that is not linked to an invoice yet, for example because the payer or reference is missing. It stays visible in the exception queue until someone identifies it.",
  },
  {
    question: "How are refunds, reversals and chargebacks different?",
    answer:
      "A refund is money you choose to return. A reversal is a payment pulled back by a provider or bank. A chargeback is a dispute the payer raises through their card or bank.",
  },
  {
    question: "Which banks and payment providers are supported?",
    answer:
      "Availability depends on your provider, market and configuration. Named providers are listed only after approval, so confirm the connections you need during a demo.",
  },
  {
    question: "How long does settlement take?",
    answer:
      "Your bank or payment provider sets the timing, and it varies by method and market. Zoiko Billing shows paid and settled as separate states and does not guarantee a settlement time.",
  },
  {
    question: "Can payment history be edited?",
    answer:
      "Refunds and reversals are kept in sequence with the original payment rather than replacing it. Specific retention and immutability controls are confirmed for your setup during a demo.",
  },
];

export default function PaymentsQuestions() {
  return (
    <section className={`${styles.section} ${styles.soft}`}>
      <div className={styles.container}>
        <div className={styles.faqHead}>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions about payments and reconciliation."
            text="Direct answers, qualified where availability depends on your provider, market or configuration."
          />
          <Image
            src="/images/payments-and-reconcilliation/finance-analyst-documents.webp"
            alt="Person sorting through printed tax and payment documents beside a phone calculator"
            width={420}
            height={237}
          />
        </div>
        <div className={styles.faqGrid}>
          {faqs.map(({ question, answer }) => (
            <details key={question} className={styles.faq}>
              <summary>
                {question}
                <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
