"use client";

import React, { useState } from "react";

interface SubscriptionFaqItem {
  readonly id: string;
  readonly question: string;
  readonly general: string;
  readonly zoikoBilling: string;
}

interface RequirementItem {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}

const SUBSCRIPTION_FAQ_ITEMS = [
  {
    id: "what-is-subscription-management",
    question: "What is subscription management?",
    general:
      "Managing customers' recurring plans through their lifecycle — from enrollment through changes, renewals and endings.",
    zoikoBilling:
      "This page describes the proposed approach. Which capabilities are available for your setup is confirmed during a conversation with our team.",
  },
  {
    id: "how-different-from-recurring-billing",
    question: "How are subscriptions different from recurring billing?",
    general:
      "Subscriptions track the agreement, entitlements and lifecycle changes; recurring billing generates scheduled charges and invoices from those terms.",
    zoikoBilling:
      "Each module keeps its own boundary in Zoiko Billing. Exact handoff behavior is confirmed during scoping.",
  },
  {
    id: "can-plans-change-mid-cycle",
    question: "Can plans change mid-cycle?",
    general:
      "Upgrades, downgrades or seat edits can be scheduled immediately or for a future effective date depending on contract rules.",
    zoikoBilling:
      "Approval routing and effective-date rules depend on workspace configuration and are confirmed before rollout.",
  },
  {
    id: "multiple-currencies",
    question: "Does it support multiple currencies?",
    general:
      "Multi-currency setups depend on entity configuration, payment rails and reporting boundaries.",
    zoikoBilling:
      "Currency coverage is not promised on this page and depends on your entity and market setup.",
  },
  {
    id: "cancellation-and-renewal",
    question: "How do cancellation and renewal work?",
    general:
      "Renewals continue on the configured cadence unless cancelled, while cancellations follow notice periods and term boundaries.",
    zoikoBilling:
      "Terms, proration and notice periods follow your agreement and are verified during onboarding.",
  },
] as const satisfies readonly SubscriptionFaqItem[];

const REQUIREMENTS_TO_CONFIRM = [
  {
    id: "currencies",
    label: "Currencies",
    detail: "Depends on entity and market.",
  },
  {
    id: "tax-regimes",
    label: "Tax regimes",
    detail: "Not stated on this page.",
  },
  {
    id: "business-entities",
    label: "Business entities",
    detail: "See Multi-entity controls (pending).",
  },
  {
    id: "proration-rules",
    label: "Proration rules",
    detail: "Policy still being confirmed.",
  },
  {
    id: "notice-periods",
    label: "Notice periods",
    detail: "Follow your terms and policy.",
  },
  {
    id: "signed-in-access",
    label: "Signed-in access",
    detail: "Route pending approval.",
  },
] as const satisfies readonly RequirementItem[];

export default function SubscriptionsFaq() {
  const [openIds, setOpenIds] = useState<readonly string[]>([
    "what-is-subscription-management",
  ]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="subscriptions-faq"
      aria-labelledby="subscriptions-faq-heading"
      className="w-full bg-white py-16 px-6 sm:px-10 lg:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d6eef4] bg-white px-3 py-1 shadow-[0_2px_6px_rgba(12,133,168,0.06)]">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0ea5c6] text-white">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-2.5 w-2.5"
                aria-hidden="true"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M6.6 6.3C6.9 5.5 8.8 5.4 9.1 6.6C9.3 7.4 8.2 7.8 8 8.6M8 11.1H8.01"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0c85a8]">
              FAQ
            </span>
          </div>

          <h2
            id="subscriptions-faq-heading"
            className="mt-4 text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#081b2e] sm:text-[40px]"
          >
            Questions about{" "}
            <span className="text-[#0c85a8]">subscriptions.</span>
          </h2>

          <p className="mt-2.5 max-w-[540px] text-[13px] leading-[1.55] text-[#64748b]">
            Each answer separates the general idea from what applies in Zoiko
            Billing — and says so when something is not yet confirmed.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Accordion Column */}
          <div className="space-y-3 lg:col-span-8">
            {SUBSCRIPTION_FAQ_ITEMS.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-[18px] border bg-[#ffffff] transition-shadow ${
                    isOpen
                      ? "border-[#bfe7f1] shadow-[0_10px_28px_rgba(12,133,168,0.08)]"
                      : "border-[#e3f1f6] shadow-[0_2px_10px_rgba(15,41,66,0.03)]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`sub-faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-semibold text-[#0f172a] transition-colors hover:bg-[#fafdfe] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c85a8]"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#0c85a8] text-white"
                          : "bg-[#e3f4f8] text-[#0c85a8]"
                      }`}
                    >
                      {isOpen ? (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8H12.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3.5V12.5M3.5 8H12.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`sub-faq-panel-${item.id}`}
                      className="space-y-3 px-5 pb-5 pt-1"
                    >
                      <div className="rounded-[12px] bg-[#f6f9fb] px-4 py-3.5">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#64748b]">
                          IN GENERAL
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.55] text-[#475569]">
                          {item.general}
                        </p>
                      </div>

                      <div className="rounded-[12px] bg-[#eaf7fb] px-4 py-3.5">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0c85a8]">
                          IN ZOIKO BILLING
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.55] text-[#334155]">
                          {item.zoikoBilling}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Requirements Card */}
          <aside
            aria-label="Requirements to confirm"
            className="rounded-[20px] border border-[#e3f1f6] bg-[#ffffff] p-6 shadow-[0_12px_32px_rgba(15,41,66,0.05)] lg:col-span-4"
          >
            <h3 className="text-[15px] font-bold leading-[1.3] text-[#0f172a]">
              Requirements to confirm
            </h3>
            <p className="mt-1.5 text-[11.5px] leading-[1.5] text-[#64748b]">
              For procurement and finance teams. None of these is answered yes
              or no on this page.
            </p>

            <ul className="mt-4 divide-y divide-[#eef4f7]">
              {REQUIREMENTS_TO_CONFIRM.map((req) => (
                <li
                  key={req.id}
                  className="flex items-start gap-3 py-3 first:pt-2 last:pb-1"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border border-[#d6eef4] bg-[#f2fafe] text-[#0c85a8]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M6.4 6.1C6.7 5.2 8.9 5.1 9.2 6.5C9.4 7.4 8.2 7.8 8 8.7M8 11.4H8.01"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold leading-[1.3] text-[#0f172a]">
                      {req.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.45] text-[#64748b]">
                      {req.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
