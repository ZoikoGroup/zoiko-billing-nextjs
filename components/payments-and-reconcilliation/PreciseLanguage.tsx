import { SectionHeading } from "./shared";
import styles from "./payments.module.css";

const terms = [
  {
    term: "Paid",
    color: "#0a294f",
    text: "The payer sent money, or a provider reports a successful payment.",
  },
  {
    term: "Settled",
    color: "#2563eb",
    text: "Funds have arrived in your account after the provider or bank settles. Timing is set by them.",
  },
  {
    term: "Matched",
    color: "#1f5eff",
    text: "A receipt is linked to the right invoice — confirmed, not just suggested.",
  },
  {
    term: "Reconciled",
    color: "#0e87a8",
    text: "Your records agree with the bank or provider statement for a period, with exceptions resolved or explained.",
  },
];

export default function PreciseLanguage() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          split
          eyebrow="Precise language"
          title="Four words that are not synonyms."
          text="Payment pages often blur these together. Zoiko Billing keeps them apart, so a receipt is never reported as more final than it is."
        />
        <dl className={styles.terms}>
          {terms.map(({ term, color, text }) => (
            <div key={term} className={styles.term}>
              <dt style={{ color }}>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
