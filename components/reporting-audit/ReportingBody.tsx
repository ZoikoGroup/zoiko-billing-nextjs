"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./reporting-audit.module.css";

const NAV_ITEMS = [
  { id: "reporting-categories", label: "Reporting categories" },
  { id: "auditability", label: "Auditability" },
  { id: "workflow", label: "Workflow" },
  { id: "report-exploration", label: "Report exploration" },
  { id: "governance-access", label: "Governance & access" },
  { id: "integrations-evidence", label: "Integrations & evidence" },
  { id: "faq", label: "FAQ" },
];

const CATEGORIES = [
  {
    title: "Billing performance",
    question: "How much was invoiced, when, and for which plans?",
    description: "Invoiced amounts by period, entity and product line.",
    icon: "/images/reporting-audit/icon-cat-billing.svg",
    extraLink: { label: "Invoices · 01 →", href: "/invoices" },
  },
  {
    title: "Collections & receivables",
    question: "What has been collected, and what is still open?",
    description: (
      <>
        Cash collected, open amounts and aging — kept as separate{" "}
        <br className={styles.deskBr} />
        measures.
      </>
    ),
    icon: "/images/reporting-audit/icon-cat-collections.svg",
    extraPill: "Accounts receivable · 03 · approved",
  },
  {
    title: "Recurring revenue",
    question: "How are recurring charges trending?",
    description: "Recurring charges by cycle, with changes shown separately.",
    icon: "/images/reporting-audit/icon-cat-recurring.svg",
    extraPill: "Recurring billing · 06 · approved",
  },
  {
    title: "Controls & audit activity",
    question: "Who changed what, and what needs review?",
    description: "Activity and change history with actor, time and context.",
    icon: "/images/reporting-audit/icon-cat-audit.svg",
  },
];

const DEFINITIONS = [
  {
    term: "Activity history",
    desc: (
      <>
        A record of actions taken — who <br className={styles.deskBr} />
        did what, and when.
      </>
    ),
  },
  {
    term: "Change history",
    desc: (
      <>
        Before-and-after context for edits <br className={styles.deskBr} />
        to a record or setting.
      </>
    ),
  },
  {
    term: "Controls",
    desc: (
      <>
        Rules such as approvals and <br className={styles.deskBr} />
        separation of duties that shape <br className={styles.deskBr} />
        who can act.
      </>
    ),
  },
  {
    term: "Formal audit evidence",
    desc: (
      <>
        Material prepared for auditors. <br className={styles.deskBr} />
        This page does not claim to <br className={styles.deskBr} />
        produce certified evidence.
      </>
    ),
    highlight: true,
  },
];

const TIMELINE_STEPS = [
  {
    title: "Event captured",
    desc: "An action is recorded with actor and time.",
    icon: "/images/reporting-audit/icon-audit-1.svg",
  },
  {
    title: "Contextualized",
    desc: "Linked to the record, entity and period it affects.",
    icon: "/images/reporting-audit/icon-audit-2.svg",
  },
  {
    title: "Reviewed",
    desc: "Seen by the right role during a period check.",
    icon: "/images/reporting-audit/icon-audit-3.svg",
  },
  {
    title: "Exception investigated",
    desc: "Anything unusual gets an owner and notes.",
    icon: "/images/reporting-audit/icon-audit-4.svg",
  },
  {
    title: "Evidence accessed",
    desc: "Authorized reviewers can find the trail, within access rules.",
    icon: "/images/reporting-audit/icon-audit-5.svg",
  },
];

const GLOSSARY = [
  {
    term: "Invoiced amount",
    desc: "Total of issued invoices in the period, before payments.",
    scope: "Per entity · invoice currency",
  },
  {
    term: "Cash collected",
    desc: "Payments received and matched in the period.",
    scope: "Per entity · settlement currency",
  },
  {
    term: "Open receivables",
    desc: "Amounts still owed at period end.",
    scope: "Per entity · as of period end",
  },
  {
    term: "Recurring revenue",
    desc: "Recurring charges invoiced in the period.",
    scope: "Per entity · excludes one-off charges",
  },
  {
    term: "Credits issued",
    desc: "Credit notes issued in the period.",
    scope: "Per entity · linked to invoices",
  },
];

const ACCESS_ROWS = [
  {
    label: "View reports",
    sub: "Finance, operations",
    pillClass: styles.pillGreen,
  },
  {
    label: "Export or share",
    sub: "Only where permitted",
    pillClass: styles.pillAmber,
  },
  {
    label: "View audit detail",
    sub: "Controllers, auditors",
    pillClass: styles.pillBlue,
  },
  {
    label: "See sensitive fields",
    sub: "Masked unless permitted",
    pillClass: styles.pillRed,
  },
];

const EVIDENCE_ITEMS = [
  "Data sources and connections",
  "Security overview",
  "Privacy and data handling",
  "Report glossary and help",
];

const FAQS = [
  {
    question: "What can I report on?",
    inGeneral:
      "Billing systems commonly report on invoicing, collections, receivables and recurring revenue.",
    inZoiko:
      "The categories on this page are a proposed taxonomy. Which reports are available for your plan is confirmed with our team.",
  },
  {
    question: "Can I export reports?",
    inGeneral: "Many tools offer exports such as spreadsheets or PDFs.",
    inZoiko:
      "Export formats, limits and permissions are not stated on this page until they are confirmed.",
  },
  {
    question: "How are changes tracked?",
    inGeneral:
      "Activity and change histories usually record actor, action, time and context.",
    inZoiko:
      "The page explains the concept. It does not claim tamper-proof logs or a specific retention period.",
  },
  {
    question: "Can reports be restricted by role?",
    inGeneral:
      "Access to reports and sensitive fields is often limited by role.",
    inZoiko:
      "Access rules are covered on Roles & permissions, which is pending approval.",
  },
  {
    question: "How are currencies and entities handled?",
    inGeneral:
      "Totals in different currencies should not be added together without a stated conversion.",
    inZoiko:
      "Examples on this page show each entity and currency separately. Conversion treatment is set by Finance.",
  },
];

export default function ReportingBody() {
  const [activeNav, setActiveNav] = useState("faq");
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({ 0: true });

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className={styles.bodySection}>
      <div className={styles.container}>
        <div className={styles.bodyGrid}>
          <aside className={styles.sidebar} aria-label="On this page">
            <div className={styles.sidebarKicker}>On this page</div>
            <nav className={styles.sidebarNav}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`${styles.sidebarLink} ${
                    activeNav === item.id ? styles.sidebarLinkActive : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className={styles.sidebarCard}>
              <div className={styles.sidebarCardTitle}>Talk it through</div>
              <div className={styles.sidebarCardSub}>
                Bring your period-end checklist.
              </div>
              <Link href="/contact" className={styles.sidebarCardLink}>
                Discuss reporting needs →
              </Link>
            </div>
          </aside>

          <div className={styles.contentStack}>
            {/* 01 Reporting categories */}
            <section id="reporting-categories" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>01</span>
                <span className={styles.sectionLabel}>Reporting categories</span>
              </div>
              <h2 className={styles.h2}>
                Organized by the question{" "}
                <span className={styles.accentBlue}>
                  you need <br className={styles.deskBr} />
                  answered.
                </span>
              </h2>
              <p className={styles.lead}>
                Four proposed categories, each tied to a finance job. Every
                category needs <br className={styles.deskBr} />
                confirmation before it is advertised as available.
              </p>

              <div className={styles.catGrid}>
                {CATEGORIES.map((cat) => (
                  <article key={cat.title} className={styles.catCard}>
                    <div className={styles.catIconBox}>
                      <Image
                        src={cat.icon}
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </div>
                    <div className={styles.catBody}>
                      <h3 className={styles.catTitle}>{cat.title}</h3>
                      <p className={styles.catQuestion}>{cat.question}</p>
                      <p className={styles.catDesc}>{cat.description}</p>
                      <div className={styles.catFooter}>
                        <span className={styles.pillAmberQ}>
                          <span className={styles.qDot} aria-hidden="true">
                            ?
                          </span>
                          Needs confirmation
                        </span>
                        {cat.extraLink && (
                          <Link
                            href={cat.extraLink.href}
                            className={styles.catLink}
                          >
                            {cat.extraLink.label}
                          </Link>
                        )}
                        {cat.extraPill && (
                          <span className={styles.pillGreen}>
                            {cat.extraPill}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 02 Auditability */}
            <section id="auditability" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>02</span>
                <span className={styles.sectionLabel}>Auditability</span>
              </div>
              <h2 className={styles.h2}>
                Traceability explained —{" "}
                <span className={styles.accentBlue}>
                  not <br className={styles.deskBr} />
                  certification promised.
                </span>
              </h2>
              <p className={styles.lead}>
                Activity history, change history, controls and formal audit
                evidence are different things. <br className={styles.deskBr} />
                The page keeps them apart.
              </p>

              <dl className={styles.defStrip}>
                {DEFINITIONS.map((def) => (
                  <div
                    key={def.term}
                    className={`${styles.defCell} ${
                      def.highlight ? styles.defCellHighlight : ""
                    }`}
                  >
                    <dt className={styles.defTerm}>{def.term}</dt>
                    <dd className={styles.defDesc} style={{ marginLeft: 0 }}>
                      {def.desc}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className={styles.auditGrid}>
                <ol
                  className={styles.timelineCard}
                  aria-label="Conceptual audit timeline"
                >
                  {TIMELINE_STEPS.map((step) => (
                    <li key={step.title} className={styles.timelineItem}>
                      <span className={styles.timelineIconBox}>
                        <Image
                          src={step.icon}
                          alt=""
                          width={20}
                          height={20}
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <div className={styles.timelineTitle}>{step.title}</div>
                        <p className={styles.timelineDesc}>{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className={styles.reviewerWrap}>
                  <Image
                    src="/images/reporting-audit/audit-reviewer.webp"
                    alt="A reviewer signing off documents at a desk"
                    fill
                    sizes="(max-width: 1080px) 100vw, 445px"
                    className={styles.reviewerImg}
                  />
                  <p className={styles.reviewerCaption}>
                    Conceptual only. No tamper-proof logging, retention period or{" "}
                    <br className={styles.deskBr} />
                    certified audit trail is claimed.
                  </p>
                </div>
              </div>
            </section>

            {/* 03 Illustrative workflow */}
            <section id="workflow" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>03</span>
                <span className={styles.sectionLabel}>
                  Illustrative workflow
                </span>
              </div>
              <h2 className={styles.h2}>
                From a period choice{" "}
                <span className={styles.accentBlue}>
                  to an approved <br className={styles.deskBr} />
                  output.
                </span>
              </h2>
              <p className={styles.lead}>
                A five-step example of how a finance team might move through a
                reporting review. Only <br className={styles.deskBr} />
                confirmed functions would be interactive in the product.
              </p>

              <div className={styles.workflowFrame}>
                <Image
                  src="/images/reporting-audit/workflow-bg.webp"
                  alt="Reporting review analytics dashboard preview"
                  fill
                  sizes="(max-width: 1080px) 100vw, 1044px"
                  className={styles.workflowImg}
                />
              </div>
            </section>

            {/* 04 Report exploration */}
            <section id="report-exploration" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>04</span>
                <span className={styles.sectionLabel}>Report exploration</span>
              </div>
              <h2 className={styles.h2}>
                Every total shows its{" "}
                <span className={styles.accentBlue}>
                  entity, currency <br className={styles.deskBr} />
                  and period.
                </span>
              </h2>
              <p className={styles.lead}>
                Filters, drill-down, saved views and export are shown as
                conditional. This preview is <br className={styles.deskBr} />
                illustrative and its controls are not functional.
              </p>

              <div className={styles.exploreCard}>
                <div className={styles.exploreToolbar}>
                  <span className={styles.toolChip}>
                    <Image
                      src="/images/reporting-audit/icon-tb-period.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                    />
                    Period: Q2 (sample)
                  </span>
                  <span className={styles.toolChip}>
                    <Image
                      src="/images/reporting-audit/icon-tb-entity.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                    />
                    Entity: all
                  </span>
                  <span className={styles.toolChip}>
                    <Image
                      src="/images/reporting-audit/icon-tb-filters.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                    />
                    Filters
                  </span>
                  <span className={styles.toolChip}>
                    <Image
                      src="/images/reporting-audit/icon-tb-export.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                    />
                    Export
                  </span>
                  <span
                    className={`${styles.badgeIllustrative} ${styles.exploreBadgeRight}`}
                  >
                    Illustrative — not functional
                  </span>
                </div>

                <div className={styles.tableScroll}>
                  <table className={styles.exploreTable}>
                    <thead>
                      <tr>
                        <th>Entity</th>
                        <th>Currency</th>
                        <th className={styles.numCol}>Invoiced</th>
                        <th className={styles.numCol}>Collected</th>
                        <th className={styles.numCol}>Open at period end</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Example US</td>
                        <td>USD</td>
                        <td className={styles.numCol}>294.0k</td>
                        <td className={styles.numCol}>279.0k</td>
                        <td className={styles.numCol}>44.9k</td>
                      </tr>
                      <tr>
                        <td>Example EU</td>
                        <td>EUR</td>
                        <td className={styles.numCol}>86.5k</td>
                        <td className={styles.numCol}>80.2k</td>
                        <td className={styles.numCol}>12.3k</td>
                      </tr>
                      <tr className={styles.exploreSummaryRow}>
                        <td>All entities</td>
                        <td>—</td>
                        <td colSpan={3} className={styles.numCol}>
                          Not summed across currencies
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className={styles.exploreNote}>
                  <Image
                    src="/images/reporting-audit/icon-explore-note.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  <span>
                    Synthetic figures. Conversion treatment for combined views is
                    set by Finance and shown whenever totals are combined.
                  </span>
                </p>
              </div>

              <dl className={styles.glossaryGrid} aria-label="Metric glossary">
                {GLOSSARY.map((g) => (
                  <div key={g.term} className={styles.glossaryCell}>
                    <dt className={styles.glossaryTerm}>{g.term}</dt>
                    <dd style={{ marginLeft: 0 }}>
                      <p className={styles.glossaryDesc}>{g.desc}</p>
                      <div className={styles.glossaryScope}>{g.scope}</div>
                    </dd>
                  </div>
                ))}
                <div className={styles.glossaryCell} aria-hidden="true" />
              </dl>

              <div className={styles.statesWrap} aria-label="Report states">
                <div className={styles.stateChip}>
                  <span className={styles.stateBadgeNeutral}>Unsupported</span>
                  <span>Says the report is not available — no empty chart.</span>
                </div>
                <div className={styles.stateChip}>
                  <span className={styles.stateBadgeRed}>Restricted</span>
                  <span>Access message; nothing leaked.</span>
                </div>
                <div className={styles.stateChip}>
                  <span className={styles.stateBadgeNeutral}>Loading</span>
                  <span>Layout held; status announced.</span>
                </div>
                <div className={styles.stateChip}>
                  <span className={styles.stateBadgeAmber}>Stale</span>
                  <span>Shows last refresh time clearly.</span>
                </div>
                <div className={styles.stateChip}>
                  <span className={styles.stateBadgeAmber}>Unavailable</span>
                  <span>Safe fallback; no dead link.</span>
                </div>
              </div>
            </section>

            {/* 05 Governance & access */}
            <section id="governance-access" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>05</span>
                <span className={styles.sectionLabel}>
                  Governance &amp; access
                </span>
              </div>
              <h2 className={styles.h2}>
                Who sees what,{" "}
                <span className={styles.accentBlue}>and in which scope.</span>
              </h2>
              <p className={styles.lead}>
                Access boundaries are described in neutral terms. Detailed rules
                live on pages that are <br className={styles.deskBr} />
                still pending approval.
              </p>

              <div className={styles.govGrid}>
                <div className={styles.govCard}>
                  <h3 className={styles.govTitle}>Access (proposed)</h3>
                  <div className={styles.accessList}>
                    {ACCESS_ROWS.map((row) => (
                      <div key={row.label} className={styles.accessRow}>
                        <div>
                          <div className={styles.accessLabel}>{row.label}</div>
                          <div className={styles.accessSub}>{row.sub}</div>
                        </div>
                        <span className={row.pillClass}>Role-based</span>
                      </div>
                    ))}
                  </div>
                  <p className={styles.govFoot}>
                    Detailed rules: Roles &amp; permissions — page pending
                    approval.
                  </p>
                </div>

                <div className={styles.govCard}>
                  <h3 className={styles.govTitle}>Multi-entity scope</h3>
                  <div className={styles.entityBoxes}>
                    <div className={styles.entityBox}>
                      <div className={styles.entityMeta}>Example US · USD</div>
                      <div className={styles.entityVal}>294.0k</div>
                    </div>
                    <div className={styles.entityBox}>
                      <div className={styles.entityMeta}>Example EU · EUR</div>
                      <div className={styles.entityVal}>86.5k</div>
                    </div>
                  </div>
                  <div className={styles.govCallout}>
                    <Image
                      src="/images/reporting-audit/icon-gov-note.svg"
                      alt=""
                      width={17}
                      height={17}
                      style={{ flexShrink: 0, marginTop: 2 }}
                      aria-hidden="true"
                    />
                    <span>
                      Different currencies are never added into one silent total.{" "}
                      <br className={styles.deskBr} />
                      Eliminations and conversion follow Finance rules.
                    </span>
                  </div>
                  <p className={styles.govFoot}>
                    Sensitive fields are masked unless permitted. Retention
                    periods are not stated on this page. Entity rules:
                    Multi-entity controls — page pending approval.
                  </p>
                </div>
              </div>
            </section>

            {/* 06 Integrations & evidence */}
            <section
              id="integrations-evidence"
              className={styles.contentSection}
            >
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>06</span>
                <span className={styles.sectionLabel}>
                  Integrations &amp; evidence
                </span>
              </div>
              <h2 className={styles.h2}>
                Verified sources only —{" "}
                <span className={styles.accentBlue}>otherwise, ask us.</span>
              </h2>
              <p className={styles.lead}>
                No accounting or ERP integration is named here. Evidence
                resources will be linked once <br className={styles.deskBr} />
                they are published.
              </p>

              <div className={styles.intGrid}>
                <div className={styles.intDarkCard}>
                  <h3 className={styles.intDarkTitle}>
                    Ask about your reporting setup
                  </h3>
                  <p className={styles.intDarkLead}>
                    Tell us where your numbers come from and where they need to
                    go. We <br className={styles.deskBr} />
                    will confirm what fits.
                  </p>
                  <div className={styles.intDarkBtnWrap}>
                    <Link href="/contact" className={styles.btnPrimary}>
                      <span>Discuss your reporting needs</span>
                      <Image
                        src="/images/reporting-audit/icon-int-arrow.svg"
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <ul className={styles.intListCard}>
                  {EVIDENCE_ITEMS.map((item) => (
                    <li key={item} className={styles.intListItem}>
                      <span>{item}</span>
                      <span className={styles.pillAmberQ}>
                        <span className={styles.qDot} aria-hidden="true">
                          ?
                        </span>
                        Not yet published
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 07 FAQ */}
            <section id="faq" className={styles.contentSection}>
              <div className={styles.sectionEyebrow}>
                <span className={styles.sectionNum}>07</span>
                <span className={styles.sectionLabel}>FAQ</span>
              </div>
              <h2 className={styles.h2}>
                Questions about{" "}
                <span className={styles.accentBlue}>reporting &amp; audit.</span>
              </h2>
              <p className={styles.lead}>
                Each answer separates the general idea from what applies in Zoiko
                Billing.
              </p>

              <div className={styles.faqList}>
                {FAQS.map((item, idx) => {
                  const isOpen = Boolean(openFaq[idx]);
                  return (
                    <div key={item.question} className={styles.faqRow}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        className={styles.faqTrigger}
                      >
                        <span className={styles.faqQuestion}>
                          {item.question}
                        </span>
                        <span
                          className={`${styles.faqIconBtn} ${
                            isOpen ? styles.faqIconBtnOpen : ""
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? "–" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className={styles.faqBody}>
                          <div>
                            <div className={styles.faqLabel}>In general</div>
                            <p className={styles.faqAnswer}>{item.inGeneral}</p>
                          </div>
                          <div className={styles.faqZoikoCol}>
                            <div
                              className={`${styles.faqLabel} ${styles.faqLabelBlue}`}
                            >
                              In Zoiko Billing
                            </div>
                            <p className={styles.faqAnswer}>{item.inZoiko}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
