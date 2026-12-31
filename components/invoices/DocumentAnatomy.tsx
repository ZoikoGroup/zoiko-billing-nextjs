import { DemoTag, Note, SectionHeading, Status } from "./shared";
import styles from "./invoices.module.css";

const elements = [
  ["Customer and issuer", "Who the invoice is for, and which of your entities issues it."],
  ["Numbering", "The issued invoice number and its version."],
  ["Dates", "Issue date, and due date where terms apply."],
  ["Currency and terms", "The invoice currency and payment terms."],
  ["Line items", "What is being billed, with quantities and prices."],
  ["Tax context", "Tax details where supported for the entity and jurisdiction."],
  ["Totals", "Subtotal, tax and total due."],
  ["Delivery", "How and when the invoice was sent, and the outcome."],
  ["Relationships", "Linked credit notes, replacements and payments."],
  ["Audit evidence", "Who created, approved and issued it, and when."],
];

const parties = [
  ["Issuer", "Your entity (example)"],
  ["Customer", "Customer B (example)"],
  ["Dates", "Issue and due date"],
  ["Currency and terms", "Shown per invoice"],
];

/** Number on the edge of the sample invoice, matching the list beside it. */
function Marker({ number, side }: { number: number; side: "left" | "right" }) {
  return (
    <span
      className={`${styles.marker} ${side === "left" ? styles.markerLeft : styles.markerRight}`}
      aria-hidden="true"
    >
      {number}
    </span>
  );
}

export default function DocumentAnatomy() {
  return (
    <section className={styles.section}>
      <div className={`${styles.container} ${styles.anatomyGrid}`}>
        <div className={styles.document}>
          <div className={styles.documentHead}>
            <Marker number={2} side="left" />
            <div>
              <div className={styles.documentTitle}>
                Invoice
                <br />
                INV-2042
              </div>
              <div className={styles.small}>Version 1 · Issued</div>
            </div>
            <DemoTag />
          </div>

          <div className={styles.parties}>
            <Marker number={1} side="right" />
            {parties.map(([title, text]) => (
              <div key={title} className={styles.party}>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className={styles.lines}>
            <Marker number={5} side="left" />
            <table>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Service line A</td>
                  <td>1</td>
                  <td>2,000.00</td>
                </tr>
                <tr>
                  <td>Service line B</td>
                  <td>2</td>
                  <td>500.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.totals}>
            <Marker number={7} side="right" />
            <span>
              Tax context <Note tone="amber">Where supported</Note>
            </span>
            <span>
              Total <b>3,000.00</b>
            </span>
          </div>

          <div className={styles.documentFoot}>
            <Marker number={9} side="left" />
            <Status tone="green">Delivered</Status>
            <Status tone="amber">Partially allocated</Status>
            <Status tone="blue">History: 4 events</Status>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Document anatomy"
            title="What an issued invoice holds."
            text="Each element appears where it is supported for your entity, currency and market."
          />
          <ol className={styles.elements}>
            {elements.map(([title, text], index) => (
              <li key={title}>
                <span className={styles.elementNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className={styles.h4}>{title}</h3>
                  <p className={styles.small}>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
