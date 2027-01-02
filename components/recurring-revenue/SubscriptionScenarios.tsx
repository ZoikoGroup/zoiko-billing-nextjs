"use client";

import React from "react";

interface ScenarioCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly condition: string;
  readonly image: string;
  readonly imageAlt: string;
}

const SCENARIO_CARDS = [
  {
    id: "software-subscriptions",
    title: "Software subscriptions",
    description:
      "Seats or tiers on a monthly or annual term, with upgrades between tiers.",
    condition: "Depends on how seats are counted and when changes take effect.",
    image: "/images/rev/3.png",
    imageAlt: "Laptop showing code on a desk for software subscriptions",
  },
  {
    id: "service-retainers",
    title: "Service retainers",
    description: "A fixed monthly scope of work that renews unless changed.",
    condition: "Scope changes and notice periods follow each agreement.",
    image: "/images/rev/4.png",
    imageAlt: "Team planning around sticky notes for service retainers",
  },
  {
    id: "memberships",
    title: "Memberships",
    description:
      "Recurring access with pauses for holidays and clear cancellation.",
    condition: "Pause and cancellation rules depend on local policy and terms.",
    image: "/images/rev/5.png",
    imageAlt: "Weights and fitness equipment for memberships",
  },
] as const satisfies readonly ScenarioCard[];

export default function SubscriptionScenarios() {
  return (
    <>
      {/* Section 1: Subscription Requirements Banner */}
      <section
        id="subscription-requirements"
        aria-labelledby="subscription-requirements-heading"
        className="w-full bg-[#ffffff] py-10 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="relative overflow-hidden rounded-[26px] border border-[#e3f1f6] bg-gradient-to-r from-[#f3f9fc] via-[#eef7fb] to-[#e4f3f9] px-7 py-10 shadow-[0_14px_34px_rgba(12,133,168,0.06)] sm:px-12 sm:py-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Copy */}
              <div className="relative z-10 lg:col-span-7">
                <h2
                  id="subscription-requirements-heading"
                  className="max-w-[420px] text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#081b2e] sm:text-[42px]"
                >
                  Discuss your subscription requirements.
                </h2>

                <p className="mt-4 max-w-[440px] text-[13.5px] leading-[1.55] text-[#64748b]">
                  Tell us how your plans, renewals and changes work today. We
                  will walk through what fits — and be clear about what is still
                  being confirmed.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#"
                    data-target="#talk-to-team"
                    className="inline-flex h-[40px] items-center gap-2 rounded-full bg-[#092442] px-5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(9,36,66,0.2)] transition-colors hover:bg-[#0e3560] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c85a8] focus-visible:ring-offset-2"
                  >
                    <span>Talk to the team</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8H12.5M12.5 8L8.8 4.3M12.5 8L8.8 11.7"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href="#"
                    data-target="#explore-subscriptions"
                    className="inline-flex h-[40px] items-center justify-center rounded-full border border-[#dce7ef] bg-white px-5 text-[12.5px] font-medium text-[#0f172a] transition-colors hover:bg-[#f8fbfd] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c85a8]"
                  >
                    Explore how subscriptions work
                  </a>
                </div>

                <div className="mt-5 flex items-start gap-2 text-[11px] leading-[1.5] text-[#64748b]">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0c85a8]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="6.2"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M8 7.2V11M8 5.2H8.01"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <p>
                    Existing customers: the signed-in handoff is pending route
                    approval. No response time, pricing or integration is
                    promised on this page.
                  </p>
                </div>
              </div>

              {/* Right Circular Photo + Floating Pill */}
              <div className="relative flex items-center justify-center lg:col-span-5">
                <div className="relative h-[260px] w-[260px] overflow-hidden rounded-full border-[6px] border-white/85 shadow-[0_18px_40px_rgba(9,36,66,0.12)] sm:h-[296px] sm:w-[296px]">
                  <img
                    src="/images/rev/2.png"
                    alt="Product and finance team collaborating on subscription plans"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="absolute bottom-2 left-2 z-20 inline-flex items-center gap-2 rounded-full border border-[#e0eef5] bg-white px-3.5 py-2 shadow-[0_10px_24px_rgba(9,36,66,0.1)] sm:bottom-5 sm:left-0">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e6f5fa] text-[#0c85a8]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.5 6.8C5.2 5.3 6.7 4.5 8.4 4.7C9.5 4.8 10.4 5.5 11 6.4M11 4.5V6.7H8.8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11.5 9.2C10.8 10.7 9.3 11.5 7.6 11.3C6.5 11.2 5.6 10.5 5 9.6M5 11.5V9.3H7.2"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[11px] font-semibold text-[#0f172a]">
                    Plans · changes · renewals
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Scenarios */}
      <section
        id="scenarios"
        aria-labelledby="scenarios-heading"
        className="w-full bg-[#f7fbfd] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d6eef4] bg-white px-3 py-1 shadow-[0_2px_6px_rgba(12,133,168,0.06)]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0ea5c6] text-[10px] font-bold text-white">
                5
              </span>
              <span className="text-[11px] font-medium text-[#0c85a8]">
                Scenarios
              </span>
            </div>

            <h2
              id="scenarios-heading"
              className="mt-4 max-w-[540px] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#081b2e] sm:text-[40px]"
            >
              Three recurring models,{" "}
              <span className="text-[#0c85a8]">three sets of rules.</span>
            </h2>

            <p className="mt-2.5 max-w-[520px] text-[13px] leading-[1.55] text-[#64748b]">
              Hypothetical examples — not customer claims — each with the
              conditions that shape it.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SCENARIO_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#e3eff5] bg-[#ffffff] shadow-[0_10px_28px_rgba(15,41,66,0.05)]"
              >
                <div className="relative h-[195px] w-full overflow-hidden rounded-t-[15px] bg-[#eef2f6]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute left-3 top-3 rounded-[6px] bg-[#fef3c7]/95 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#92400e] backdrop-blur-[2px]">
                    HYPOTHETICAL EXAMPLE
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-[15.5px] font-bold leading-[1.3] text-[#0f172a]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-[1.5] text-[#64748b]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-[11px] bg-[#eef8fc] px-3.5 py-3 text-[11px] leading-[1.45] text-[#0c85a8]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    >
                      <circle
                        cx="8"
                        cy="8"
                        r="6.2"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                      <path
                        d="M8 7.2V11M8 5.2H8.01"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>{card.condition}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
