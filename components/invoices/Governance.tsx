import {
  History,
  Link2,
  RefreshCcw,
  UserRoundCheck,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

import { Note, SectionHeading, Status } from "./shared";
import styles from "./invoices.module.css";

const controls: { icon: LucideIcon; title: string; text: string; note?: string }[] = [
  {
    icon: UserRoundCheck,
    title: "Role-specific approval",
    text: "Assign review to the roles that should approve invoices.",
  },
  {
    icon: UsersRound,
    title: "Maker / checker",
    text: "Separate the person who prepares an invoice from the person who approves it.",
    note: "When configured",
  },
  {
    icon: RefreshCcw,
    title: "Rejection and rework",
    text: "Reviewers can return a draft with the reason, and it comes back for approval.",
  },
  {
    icon: History,
    title: "History",
    text: "Creation, approval, issue and correction are recorded with who and when.",
  },
];

export default function Governance() {
  return (
    <section className={`${styles.section} ${styles.dark}`}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="Governance"
          title="Approvals that fit your roles. Corrections that keep the original."
          text="Control who prepares, approves and issues invoices — and change issued invoices only through linked documents."
        />
        <div className={styles.governanceGrid}>
          <div className={styles.controls}>
            {controls.map(({ icon: Icon, title, text, note }) => (
              <article key={title} className={styles.control}>
                <span className={styles.controlIcon}>
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className={styles.h3}>{title}</h3>
                <p className={styles.small}>{text}</p>
                {note && <span className={styles.controlNote}>{note}</span>}
              </article>
            ))}
          </div>

          <div className={styles.correction}>
            <h3 className={styles.label}>Correction, not overwrite · Demonstration</h3>
            <div className={styles.correctionDoc}>
              <div>
                <div className={styles.correctionTitle}>INV-2044</div>
                <p className={styles.small}>Original invoice stays unchanged</p>
              </div>
              <Status tone="blue">Issued · v1</Status>
            </div>
            <div className={styles.correctionLink}>
              <Link2 size={15} aria-hidden="true" />
              Linked correction
            </div>
            <div className={`${styles.correctionDoc} ${styles.correctionCredit}`}>
              <div>
                <div className={styles.correctionTitle}>CN-118</div>
                <p className={styles.small}>
                  References INV-2044 · reduces the balance due
                </p>
              </div>
              <Status tone="green">Credit note issued</Status>
            </div>
            <p className={styles.correctionRule}>
              <X size={16} aria-hidden="true" />
              The original invoice is never edited after issue.
            </p>
            <p className={styles.small}>
              Credit notes and refunds have their own page,{" "}
              <Note>pending approval</Note>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
