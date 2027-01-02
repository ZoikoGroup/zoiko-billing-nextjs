"use client";

import React from "react";

interface RoleCard {
  readonly id: string;
  readonly role: string;
  readonly question: string;
  readonly image: string;
  readonly href: string;
  readonly tags: readonly string[];
}

const ROLE_CARDS = [
  {
    id: "finance-lead",
    role: "FINANCE LEAD",
    question: "How do we prioritize overdue balances?",
    image: "/images/acc/4.png",
    href: "#finance-lead",
    tags: ["Aging", "Follow-up"],
  },
  {
    id: "ar-specialist",
    role: "AR SPECIALIST",
    question: "How do invoices, payments and credits connect?",
    image: "/images/acc/5.png",
    href: "#ar-specialist",
    tags: ["Lifecycle", "Exceptions"],
  },
  {
    id: "controller",
    role: "CONTROLLER",
    question: "What is and is not confirmed?",
    image: "/images/acc/6.png",
    href: "#controller",
    tags: ["Boundaries", "FAQ"],
  },
  {
    id: "procurement",
    role: "PROCUREMENT",
    question: "Will this fit our existing process?",
    image: "/images/acc/7.png",
    href: "#procurement",
    tags: ["Boundaries", "Balance"],
  },
] as const satisfies readonly RoleCard[];

export default function ReceivablesResources() {
  return (
    <section
      aria-labelledby="role-journeys-heading"
      className="w-full bg-white py-10 px-6 sm:px-10 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-[4px] bg-[#eef3fc] px-1.5 text-[10px] font-semibold leading-none tracking-[0.04em] text-[#4a73c8]">
            10
          </span>
          <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-[#5b7ec4]">
            USE-CASE JOURNEYS
          </span>
        </div>

        {/* Heading */}
        <h2
          id="role-journeys-heading"
          className="mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c111d] sm:text-[42px]"
        >
          Start from your role.
        </h2>

        {/* Subheading */}
        <p className="mt-2.5 text-[13.5px] font-normal leading-[1.5] text-[#667085] sm:text-[14px]">
          Each role has a different question. Jump to the part of this page that
          answers it.
        </p>

        {/* Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[18px]">
          {ROLE_CARDS.map((card) => (
            <a
              key={card.id}
              href="#"
              data-target={card.href}
              className="group relative flex aspect-[4/5.2] w-full flex-col justify-end overflow-hidden rounded-[22px] bg-[#101828] p-5 text-left shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-transform duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a73c8] focus-visible:ring-offset-2 sm:p-[22px]"
            >
              {/* Background Image */}
              <img
                src={card.image}
                alt={`${card.role} - ${card.question}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              {/* Dark Gradient Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/95 via-[#090f1d]/60 to-transparent"
              />

              {/* Card Content */}
              <div className="relative z-10 flex flex-col">
                <span className="text-[9.5px] font-semibold uppercase leading-none tracking-[0.14em] text-[#9cb4dc]">
                  {card.role}
                </span>

                <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.24] tracking-[-0.015em] text-white sm:text-[19px]">
                  {card.question}
                </h3>

                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex h-[26px] items-center rounded-full border border-white/15 bg-[#1b2230]/85 px-3 text-[11px] font-medium leading-none text-[#e4e7ec] backdrop-blur-[6px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
