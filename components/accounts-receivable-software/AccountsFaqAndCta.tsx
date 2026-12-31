"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight, Info, Check, User } from "lucide-react";

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface RelatedModule {
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly statusType: "published" | "approved" | "current" | "pending";
  readonly statusLabel: string;
  readonly statusNote?: string;
}

const FAQ_ITEMS = [
  {
    id: "cover",
    question: "What does accounts receivable cover in Zoiko Billing?",
    answer:
      "Accounts receivable tracks issued customer invoices, open balances, aging buckets, partial payments, credit applications, and follow-up status across entities.",
  },
  {
    id: "outstanding-overdue",
    question: "What is the difference between outstanding and overdue?",
    answer:
      "Outstanding includes all unpaid open balances regardless of due date, while overdue is the subset of open balances whose due date has passed.",
  },
  {
    id: "partial-payments",
    question: "How are partial payments shown?",
    answer:
      "Partial payments reduce the remaining open balance on the invoice while keeping the payment history and original issued amount visible.",
  },
  {
    id: "aging",
    question: "How is aging calculated?",
    answer:
      "Aging groups open balances into time buckets based on invoice due dates, configured calendar rules, and selected reporting time zones.",
  },
  {
    id: "reminders",
    question: "Does Zoiko Billing send automatic payment reminders?",
    answer:
      "Reminder schedules and delivery workflows depend on workspace configuration and approval settings; no automated collection outcome is claimed.",
  },
  {
    id: "credit-notes",
    question: "How do credit notes affect the open amount?",
    answer:
      "Applied credit notes decrease the remaining receivable balance on the linked invoice or account without erasing the original audit trail.",
  },
  {
    id: "reconciliation",
    question: "Is accounts receivable the same as payment reconciliation?",
    answer:
      "No. Accounts receivable monitors what is owed and aging, whereas payment reconciliation matches incoming bank or gateway settlements to ledger entries.",
  },
  {
    id: "erp-connections",
    question: "Which accounting or ERP systems does it connect to?",
    answer:
      "Supported connectors, sync cadence, and entity mapping depend on plan and configuration rather than guaranteed real-time sync.",
  },
] as const satisfies readonly FaqItem[];

const LIMITATIONS = [
  "All figures, accounts and invoices are synthetic.",
  "No integration, real-time sync or automated collection is claimed.",
  "No recovery rate or financial outcome is promised.",
  "Aging rules depend on configuration, time zone and calendar.",
  "Tax and currency coverage depend on entity and market.",
] as const satisfies readonly string[];

const RELATED_MODULES = [
  {
    step: "01",
    title: "Invoices",
    description: "Create, issue and correct invoices with traceable history.",
    href: "#",
    statusType: "published",
    statusLabel: "Published",
  },
  {
    step: "02",
    title: "Payments & reconciliation",
    description: "Matching, payment outcomes and settlement exceptions.",
    href: "#",
    statusType: "approved",
    statusLabel: "Approved",
    statusNote: "web address pending",
  },
  {
    step: "03",
    title: "Accounts receivable",
    description: "What is still open, how old it is and who follows up.",
    href: "#",
    statusType: "current",
    statusLabel: "You are here",
  },
  {
    step: "04",
    title: "Credit notes & refunds",
    description: "Linked documents that reduce or return amounts.",
    href: "#",
    statusType: "pending",
    statusLabel: "Pending approval",
  },
] as const satisfies readonly RelatedModule[];

export default function AccountsFaqAndCta() {
  const [openIds, setOpenIds] = useState<readonly string[]>([]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <>
      {/* Section 11: FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="w-full bg-[#ffffff] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-[4px] bg-[#edf2fc] px-1.5 text-[10px] font-semibold leading-none text-[#4c73c7]">
              11
            </span>
            <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-[#5679c4]">
              FAQ
            </span>
          </div>

          <h2
            id="faq-heading"
            className="mt-3 max-w-[540px] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0b1220] sm:text-[38px]"
          >
            Questions about accounts receivable.
          </h2>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="divide-y divide-[#eef1f6] border-b border-[#eef1f6] lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openIds.includes(item.id);
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-[13.5px] font-medium leading-[1.45] text-[#111827] transition-colors hover:text-[#2563eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#3b66d1] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-4 pr-8 text-[12.5px] leading-[1.6] text-[#64748b]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <aside
              aria-label="Limitations of this page"
              className="rounded-[18px] border border-[#f3e5be] bg-[#fbf3dc] p-6 lg:col-span-4"
            >
              <h3 className="text-[13.5px] font-semibold leading-[1.35] text-[#5c4618]">
                Limitations of this page
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[12px] leading-[1.5] text-[#7a6028]">
                {LIMITATIONS.map((limitation) => (
                  <li key={limitation} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#8a6d2f]"
                    />
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 12: Related in Product */}
      <section
        id="related-in-product"
        aria-labelledby="related-heading"
        className="w-full bg-[#f8fafd] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-[4px] bg-[#e7effd] px-1.5 text-[10px] font-semibold leading-none text-[#4c73c7]">
              12
            </span>
            <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-[#5679c4]">
              BILLING &amp; COLLECTIONS
            </span>
          </div>

          <h2
            id="related-heading"
            className="mt-3 text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0b1220] sm:text-[36px]"
          >
            Related in Product.
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_MODULES.map((mod) => {
              const isCurrent = mod.statusType === "current";
              return (
                <a
                  key={mod.step}
                  href="#"
                  data-target={mod.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`group flex min-h-[154px] flex-col justify-between rounded-[16px] border p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                    isCurrent
                      ? "border-[#dbe6fd] bg-[#eef3fe] shadow-[0_6px_18px_rgba(37,99,235,0.08)]"
                      : "border-[#e9edf4] bg-[#ffffff] shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-[#d5dfef]"
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-medium tracking-[0.06em] text-[#64748b]">
                      {mod.step}
                    </span>
                    <h3 className="mt-2 text-[14px] font-semibold leading-[1.3] text-[#0f172a]">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#64748b]">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10.5px]">
                    {mod.statusType === "published" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f7ee] px-2.5 py-0.5 font-medium text-[#1b7a43]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1b7a43]" />
                        {mod.statusLabel}
                      </span>
                    )}

                    {mod.statusType === "approved" && (
                      <>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f7ee] px-2.5 py-0.5 font-medium text-[#1b7a43]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1b7a43]" />
                          {mod.statusLabel}
                        </span>
                        {mod.statusNote && (
                          <span className="text-[10px] text-[#9a6b16]">
                            &middot; {mod.statusNote}
                          </span>
                        )}
                      </>
                    )}

                    {mod.statusType === "current" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce7fe] px-2.5 py-0.5 font-medium text-[#2563eb]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                        {mod.statusLabel}
                      </span>
                    )}

                    {mod.statusType === "pending" && (
                      <span className="font-medium text-[#9a6b16]">
                        {mod.statusLabel}
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>

          <p className="mt-3.5 text-[11px] text-[#64748b]">
            Recurring Revenue and Finance Controls pages are pending approval;
            Usage-based billing availability varies.
          </p>
        </div>
      </section>

      {/* Section 13: Demo / CTA Banner */}
      <section
        aria-labelledby="cta-heading"
        className="w-full bg-[#f3f6fc] pb-16 pt-2 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px] rounded-[26px] bg-gradient-to-r from-[#2c6bff] via-[#34c6e8] to-[#8f5cff] p-[1.5px] shadow-[0_14px_34px_rgba(37,99,235,0.12)]">
          <div className="relative overflow-hidden rounded-[24.5px] bg-gradient-to-br from-[#ffffff] via-[#f7faff] to-[#eef4ff] px-7 py-10 sm:px-11 sm:py-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left Copy */}
            <div className="relative z-10 lg:col-span-6">
              <h2
                id="cta-heading"
                className="text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0b1220] sm:text-[38px]"
              >
                Know what is outstanding &mdash; and what to do next.
              </h2>

              <p className="mt-4 max-w-[430px] text-[13.5px] leading-[1.55] text-[#64748b]">
                Walk through receivables, aging and follow-up with our team,
                using your own entities and processes.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#"
                  data-target="#request-demo"
                  className="inline-flex h-[38px] items-center gap-2 rounded-[9px] bg-[#2563eb] px-4 text-[12.5px] font-semibold text-white shadow-[0_4px_12px_rgba(37,99,235,0.28)] transition-colors hover:bg-[#1d4ed8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2"
                >
                  <span>Request a demo</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="#"
                  data-target="#invoices"
                  className="inline-flex h-[38px] items-center justify-center rounded-[9px] border border-[#dce3ef] bg-white px-4 text-[12.5px] font-medium text-[#0f172a] transition-colors hover:bg-[#f8fafc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                >
                  Back to Invoices
                </a>

                <a
                  href="#"
                  data-target="#pricing"
                  className="inline-flex h-[38px] items-center justify-center rounded-[9px] border border-[#dce3ef] bg-white px-4 text-[12.5px] font-medium text-[#0f172a] transition-colors hover:bg-[#f8fafc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                >
                  View pricing
                </a>
              </div>

              <div className="mt-5 flex items-start gap-2 text-[11px] leading-[1.45] text-[#64748b]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3b82f6]"
                  aria-hidden="true"
                />
                <p>
                  Features depend on plan, entity, currency and configuration.
                  No automated collection, integration or financial outcome is
                  claimed.
                </p>
              </div>
            </div>

            {/* Right Visual Diagram */}
            <div
              aria-hidden="true"
              className="relative mt-10 flex min-h-[250px] items-center justify-center lg:col-span-6 lg:mt-0"
            >
              {/* Floating Card: Next action */}
              <div className="absolute left-2 top-3 z-20 flex items-center gap-2.5 rounded-[12px] border border-[#e7edf7] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_rgba(15,23,42,0.08)] sm:left-8">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f2544] text-white">
                  <User className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-tight text-[#0f172a]">
                    Next action
                  </p>
                  <p className="text-[10px] leading-tight text-[#64748b]">
                    owner assigned
                  </p>
                </div>
              </div>

              {/* Floating Card: Open amount */}
              <div className="absolute right-2 top-1 z-20 flex items-center gap-2.5 rounded-[12px] border border-[#e7edf7] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_rgba(15,23,42,0.08)] sm:right-6">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16a34a] text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-tight text-[#0f172a]">
                    Open amount
                  </p>
                  <p className="text-[10px] leading-tight text-[#64748b]">
                    clear, not zero-filled
                  </p>
                </div>
              </div>

              {/* Orbit Ellipses */}
              <div className="relative flex h-[170px] w-[420px] max-w-full items-center justify-center">
                <div className="absolute h-[145px] w-[410px] rounded-full border border-[#dce6f7]/80" />
                <div className="absolute h-[105px] w-[310px] rounded-full border border-dashed border-[#c9daf8]" />

                {/* Invoice Document */}
                <div className="relative z-10 -translate-x-10 -translate-y-4 w-[78px] rounded-[8px] border border-[#e6ecf6] bg-white p-2.5 shadow-[0_10px_22px_rgba(15,23,42,0.07)]">
                  <div className="h-[5px] w-9 rounded-full bg-[#2563eb]" />
                  <div className="mt-3 space-y-1.5">
                    <div className="h-[4px] w-full rounded-full bg-[#e2e8f0]" />
                    <div className="h-[4px] w-11 rounded-full bg-[#e2e8f0]" />
                    <div className="h-[4px] w-8 rounded-full bg-[#cbd5e1]" />
                  </div>
                </div>

                {/* Stacked Coins */}
                <div className="relative z-10 translate-x-12 translate-y-2 flex flex-col items-center">
                  <div className="flex h-6 w-12 items-center justify-center rounded-full border border-[#f2d06b] bg-[#fff8df] text-[9px] font-bold text-[#c28b16]">
                    &curren;
                  </div>
                  <div className="-mt-3 h-5 w-12 rounded-full border border-[#f2d06b] bg-[#fff8df]" />
                  <div className="-mt-3 h-5 w-12 rounded-full border border-[#f2d06b] bg-[#fff8df]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
