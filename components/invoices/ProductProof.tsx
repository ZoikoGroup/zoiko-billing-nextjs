import { DemoTag, SectionHeading, Status, type Tone } from "./shared";
import styles from "./invoices.module.css";

type State = [Tone, string];

const rows: {
  invoice: string;
  customer: string;
  document: State;
  delivery: State;
  allocation?: State;
  balance?: string;
}[] = [
  {
    invoice: "INV-2041",
    customer: "Customer A",
    document: ["green", "Issued · v1"],
    delivery: ["green", "Delivered"],
    allocation: ["green", "Paid in full"],
    balance: "0.00",
  },
  {
    invoice: "INV-2042",
    customer: "Customer B",
    document: ["green", "Issued · v1"],
    delivery: ["green", "Delivered"],
    allocation: ["amber", "Partially allocated"],
    balance: "1,250.00",
  },
  {
    invoice: "INV-2043",
    customer: "Customer C",
    document: ["green", "Issued · v2"],
    delivery: ["red", "Delivery failed"],
    allocation: ["gray", "Unallocated"],
    balance: "3,400.00",
  },
  {
    invoice: "INV-2044",
    customer: "Customer D",
    document: ["blue", "Corrected by CN-118"],
    delivery: ["green", "Delivered"],
    allocation: ["blue", "Credit applied"],
    balance: "0.00",
  },
  {
    invoice: "DRAFT",
    customer: "Customer E",
    document: ["gray", "Draft · in review"],
    delivery: ["gray", "Not sent"],
  },
];

const legend = [
  ["Document status", "the invoice itself"],
  ["Delivery", "whether it reached the customer"],
  ["Allocation", "payments applied"],
  ["Remaining balance", "what is still due"],
];

const answers = [
  ["Document", "Draft, issued, corrected", "Changes through linked documents."],
  ["Delivery", "Pending, delivered, failed", "Delivered never means paid."],
  ["Allocation", "Unallocated to paid in full", "Payments applied to the invoice."],
  ["Balance", "What is still due", "Reduced by payments and credit notes."],
];

export default function ProductProof() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          centered
          eyebrow="Product proof"
          title="One view, four separate answers."
          text="Document status, delivery, allocation and remaining balance sit side by side — never merged into a single label."
        />

        <div className={styles.ledger}>
          <div className={styles.ledgerHead}>
            <h3 id="invoice-ledger-title" className={styles.h4}>
              Invoices
            </h3>
            <DemoTag>Demonstration data — synthetic, not real customers</DemoTag>
          </div>
          <div
            className={styles.ledgerScroll}
            role="region"
            aria-labelledby="invoice-ledger-title"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">Invoice</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Document status</th>
                  <th scope="col">Delivery</th>
                  <th scope="col">Allocation</th>
                  <th scope="col">Remaining balance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.invoice}>
                    <th scope="row">{row.invoice}</th>
                    <td>{row.customer}</td>
                    {[row.document, row.delivery, row.allocation].map(
                      (state, index) => (
                        <td key={index}>
                          <Status tone={state?.[0] ?? "gray"}>
                            {state?.[1] ?? "—"}
                          </Status>
                        </td>
                      ),
                    )}
                    <td>{row.balance ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.legend}>
            {legend.map(([term, text]) => (
              <span key={term}>
                <b>{term}</b> — {text}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.answers}>
          {answers.map(([label, title, text]) => (
            <div key={label} className={styles.answer}>
              <div className={styles.label}>{label}</div>
              <h3 className={styles.h4}>{title}</h3>
              <p className={styles.small}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
