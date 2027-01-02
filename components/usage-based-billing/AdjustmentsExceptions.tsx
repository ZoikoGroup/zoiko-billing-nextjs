import Image from "next/image";
import styles from "./usage-based-billing.module.css";

const ADJUSTMENTS = [
  {
    title: "Late arrival",
    description: (
      <>
        Usage that occurred in a closed period <br className={styles.deskBr} />
        arrives after the cutoff.
      </>
    ),
    note: (
      <>
        May need review before any adjustment <br className={styles.deskBr} />
        — no retroactive invoice is promised.
      </>
    ),
    icon: "/images/usage-based-billing/icon-adj-late.svg",
  },
  {
    title: "Reversal",
    description: (
      <>
        A source system withdraws an event it <br className={styles.deskBr} />
        sent.
      </>
    ),
    note: (
      <>
        The reversal is recorded against the <br className={styles.deskBr} />
        original event, not by deleting it.
      </>
    ),
    icon: "/images/usage-based-billing/icon-adj-reversal.svg",
  },
  {
    title: "Dispute",
    description: <>A customer questions a usage charge.</>,
    note: (
      <>
        Routed to the approved correction <br className={styles.deskBr} />
        channel, with the event lineage <br className={styles.deskBr} />
        preserved.
      </>
    ),
    icon: "/images/usage-based-billing/icon-adj-dispute.svg",
  },
  {
    title: "Controlled rerating",
    description: (
      <>
        Usage needs to be priced again after a <br className={styles.deskBr} />
        correction.
      </>
    ),
    note: (
      <>
        Uses the rule version effective when <br className={styles.deskBr} />
        usage occurred, with approval where <br className={styles.deskBr} />
        configured.
      </>
    ),
    icon: "/images/usage-based-billing/icon-adj-rerating.svg",
  },
];

export default function AdjustmentsExceptions() {
  return (
    <section className={styles.sectionWrap}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>Adjustments &amp; exceptions</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Corrections with a trail,{" "}
              <span className={styles.accentBlue}>
                not silent
                <br />
                edits.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            Late arrivals, reversals, disputes and rerating each have a safe
            path. Credits <br className={styles.deskBr} />
            and refunds go through their own governed workflow.
          </p>
        </div>

        <div className={styles.adjustmentsGrid}>
          {ADJUSTMENTS.map((item) => (
            <article key={item.title} className={styles.adjustmentCard}>
              <div className={styles.amberIconBox}>
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </div>
              <h3 className={styles.cardTitle17}>{item.title}</h3>
              <p className={styles.cardBody14}>{item.description}</p>
              <p className={styles.adjustmentFooter}>{item.note}</p>
            </article>
          ))}
        </div>

        <p className={styles.footnoteRow}>
          <Image
            src="/images/usage-based-billing/icon-adj-note.svg"
            alt=""
            width={20}
            height={20}
            className={styles.footnoteIcon}
            aria-hidden="true"
          />
          <span>
            Credits and refunds are issued through Credit notes &amp; refunds
            (approved · web address pending).
          </span>
        </p>
      </div>
    </section>
  );
}
