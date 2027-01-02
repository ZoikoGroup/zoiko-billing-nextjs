"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./usage-based-billing.module.css";

const FAQS = [
  {
    question: "What is usage-based billing?",
    inGeneral: (
      <>
        Charging customers based on what they actually use — such as calls,
        seat-hours or <br className={styles.deskBr} />
        units — measured over a period.
      </>
    ),
    inZoiko: (
      <>
        This page explains a proposed usage workflow. Which parts are available
        for your <br className={styles.deskBr} />
        setup is confirmed with our team.
      </>
    ),
  },
  {
    question: "Is a usage event the same as a charge?",
    inGeneral:
      "No. An event is a measurement; it becomes a charge only after validation, aggregation and rating.",
    inZoiko:
      "Events, aggregates, charges and invoice lines are kept as separate records with links between them.",
  },
  {
    question: "What happens to late events?",
    inGeneral:
      "Late data can change totals for a period that has already closed.",
    inZoiko:
      "Late events are held for review. No retroactive invoice change is promised on this page.",
  },
  {
    question: "How are duplicate events handled?",
    inGeneral:
      "Systems usually rely on a unique key so that a resent event is not counted twice.",
    inZoiko:
      "The workflow is designed around idempotency keys. Exact deduplication behavior is confirmed with Engineering.",
  },
  {
    question: "Which pricing models are supported?",
    inGeneral:
      "Common models include per-unit, tiered, volume, overage and hybrid.",
    inZoiko:
      "The models on this page are illustrative. Supported models and rates are confirmed with Product and Finance.",
  },
  {
    question: "Is there a usage API?",
    inGeneral:
      "Many billing systems accept usage through an API or file import.",
    inZoiko:
      "No endpoint is published on this page. API availability and documentation are confirmed before they are linked.",
  },
];

const RELATED_PRODUCTS = [
  {
    num: "06",
    title: "Recurring billing",
    description: "The cycle rated usage is billed in.",
    badge: "Approved · address pending",
    pillClass: styles.pillGreen,
  },
  {
    num: "01",
    title: "Invoices",
    description: "Where usage charge lines appear.",
    badge: "Published",
    pillClass: styles.pillGreen,
    href: "/invoices",
  },
  {
    num: "04",
    title: "Credit notes & refunds",
    description: "Where usage corrections are credited.",
    badge: "Approved · address pending",
    pillClass: styles.pillGreen,
  },
  {
    num: "08",
    title: "Reporting & audit",
    description: "Usage totals, trends and history.",
    badge: "Pending approval",
    pillClass: styles.pillAmber,
  },
];

export default function UsageFAQ() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({
    0: true,
  });

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section className={styles.sectionWrapSoft}>
      <div className={styles.container}>
        <div className={styles.sectionHeaderGrid}>
          <div className={styles.sectionHeaderLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Questions about{" "}
              <span className={styles.accentBlue}>
                usage-based
                <br />
                billing.
              </span>
            </h2>
          </div>

          <p className={styles.sectionLead}>
            Each answer separates the general idea from what applies in Zoiko
            Billing, and <br className={styles.deskBr} />
            says so when something is not yet confirmed.
          </p>
        </div>

        <div className={styles.faqGrid}>
          {FAQS.map((item, idx) => {
            const isOpen = Boolean(openIndices[idx]);
            return (
              <div
                key={item.question}
                className={`${styles.faqItem} ${
                  isOpen ? styles.faqItemOpen : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className={styles.faqTrigger}
                >
                  <span className={styles.faqQuestion}>{item.question}</span>
                  <span
                    className={`${styles.faqPlusBox} ${
                      isOpen ? styles.faqPlusBoxOpen : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.faqBody}>
                    <div className={styles.faqAnswerBoxGeneral}>
                      <div className={styles.faqAnswerLabel}>In general</div>
                      <p className={styles.faqAnswerText}>{item.inGeneral}</p>
                    </div>
                    <div className={styles.faqAnswerBoxZoiko}>
                      <div
                        className={`${styles.faqAnswerLabel} ${styles.faqAnswerLabelBlue}`}
                      >
                        In Zoiko Billing
                      </div>
                      <p className={styles.faqAnswerText}>{item.inZoiko}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <h3 id="related-products" className={styles.relatedHeading}>
          Related billing products
        </h3>

        <div className={styles.relatedGrid}>
          {RELATED_PRODUCTS.map((product) => {
            const inner = (
              <>
                <span className={styles.relatedNum}>{product.num}</span>
                <div className={styles.relatedTitle}>{product.title}</div>
                <p className={styles.relatedDesc}>{product.description}</p>
                <div className={styles.relatedBadgeWrap}>
                  <span className={`${styles.pill} ${product.pillClass}`}>
                    <span className={styles.pillDot} aria-hidden="true" />
                    {product.badge}
                  </span>
                </div>
              </>
            );

            return product.href ? (
              <Link
                key={product.num}
                href={product.href}
                className={styles.relatedCard}
              >
                {inner}
              </Link>
            ) : (
              <div key={product.num} className={styles.relatedCard}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
