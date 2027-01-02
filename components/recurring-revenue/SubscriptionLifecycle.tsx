"use client";

import {
  Calendar,
  ChartLine,
  FileText,
  Flag,
  Layers,
  Play,
  Repeat,
  RotateCw,
  Undo2,
  UserCheck,
  Wallet,
} from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const display = "font-[family-name:var(--font-jakarta)]";
const code = "font-[family-name:var(--font-mono-jb)]";
const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-[50px]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]";
const blue = "bg-gradient-to-b from-[#62b0ee] to-[#0c7fa6]";

const records = [
  {
    title: "Subscription",
    text: "Who is on which plan, from when, and in what state.",
    status: "This page",
    icon: Repeat,
    current: true,
    color: "text-[#6fc4f5]",
  },
  {
    title: "Recurring billing",
    text: "When charges are generated on a schedule.",
    status: "06 · pending approval",
    icon: Calendar,
    color: "text-[#a1760c]",
  },
  {
    title: "Invoice",
    text: "The bill sent for a period or change.",
    status: "01 · published",
    icon: FileText,
    color: "text-[#15803d]",
  },
  {
    title: "Payment",
    text: "Money received and matched.",
    status: "02 · approved",
    icon: Wallet,
    color: "text-[#0e7490]",
  },
  {
    title: "Refund",
    text: "Money returned to the customer.",
    status: "04 · approved",
    icon: Undo2,
    color: "text-[#0e7490]",
  },
  {
    title: "Revenue reporting",
    text: "Totals and trends over time.",
    status: "08 · pending approval",
    icon: ChartLine,
    color: "text-[#a1760c]",
  },
];

// Only the first stage has details in the design. Add approved copy for the others.
const stages = [
  {
    title: "Plan definition",
    icon: Layers,
    position: "lg:left-[13.3%]",
    text: "What is offered: the plan, its term and its price basis.",
    depends: "Approved pricing and terms.",
    notSame:
      "An invoice. A plan describes an offer; it bills nothing by itself.",
  },
  {
    title: "Enrollment",
    icon: UserCheck,
    position: "lg:left-[30%]",
    text: "—",
    depends: "—",
    notSame: "—",
  },
  {
    title: "Active period",
    icon: Play,
    position: "lg:left-[48%]",
    text: "—",
    depends: "—",
    notSame: "—",
  },
  {
    title: "Change / renewal",
    icon: RotateCw,
    position: "lg:left-[67.9%]",
    text: "—",
    depends: "—",
    notSame: "—",
  },
  {
    title: "End or pause",
    icon: Flag,
    position: "lg:left-[86.2%]",
    text: "—",
    depends: "—",
    notSame: "—",
  },
];

export default function SubscriptionLifecycle() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} w-full font-[family-name:var(--font-inter)] antialiased`}
    >
      {/* Where a subscription fits */}
      <section className="w-full bg-[#ffffff] pb-[101px] pt-3 text-[#092745]">
        <div className={container}>
          <header className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <h2
              className={`${display} mt-[10px] text-[26px] font-extrabold leading-8 tracking-[-0.02em]`}
            >
              Where a subscription fits.
            </h2>
            <p className="max-w-[500px] text-[15px] leading-6 text-[#6b7588]">
              A subscription is not an invoice, a payment or a revenue report.
              Each has its own record — and its own page.
            </p>
          </header>

          <ul className="mt-4 grid overflow-hidden rounded-[28px] border border-[#e6eef3] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {records.map((record) => (
              <li
                key={record.title}
                className="border-b border-r border-[#e6eef3] xl:border-b-0 xl:last:border-r-0"
              >
                <a
                  href="#"
                  aria-current={record.current ? "page" : undefined}
                  className={`flex h-full min-h-[196px] flex-col px-5 pb-5 pt-[23px] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0e94b8] ${record.current ? "bg-gradient-to-br from-[#092745] to-[#0c3b5e] text-white" : "bg-white hover:bg-[#f7fdfe]"}`}
                >
                  <span
                    className={`flex h-[44px] w-[44px] items-center justify-center rounded-full ${record.current ? `${blue} text-white` : "bg-[#e6f8fc] text-[#0e7490]"}`}
                  >
                    <record.icon
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </span>
                  <h3
                    className={`${display} mt-3 text-[16px] font-bold leading-6`}
                  >
                    {record.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[13.5px] leading-5 ${record.current ? "text-[#cfe0ee]" : "text-[#6b7588]"}`}
                  >
                    {record.text}
                  </p>
                  <span
                    className={`mt-auto pt-2 text-[12px] font-semibold ${record.color}`}
                  >
                    {record.status}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="w-full bg-[#ecfbfe] pb-[28px] pt-[51px] text-[#092745]">
        <div className={container}>
          <header className="text-center">
            <p className="inline-flex h-[37px] items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[13px] font-semibold text-[#0e7490] shadow-[0_6px_18px_-6px_rgba(14,116,144,0.2)]">
              <span
                className={`flex h-[22px] w-[22px] items-center justify-center rounded-full text-[11px] font-bold text-white ${blue}`}
              >
                1
              </span>
              Lifecycle
            </p>
            <h2
              className={`${display} mx-auto mt-[17px] max-w-[680px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[44px]`}
            >
              From plan to pause —{" "}
              <span className="text-[#0891b2]">one stage at a time.</span>
            </h2>
            <p className="mx-auto mt-[17px] max-w-[660px] text-[17px] leading-[29px] text-[#6b7588]">
              Select a stage to see what it means, what it depends on, and what
              it should never be confused with. This is an example lifecycle,
              not a live system view.
            </p>
          </header>

          <div className="relative mt-[40px] lg:h-[165px]">
            <span
              aria-hidden="true"
              className="absolute left-[13%] right-[13%] top-[42px] hidden h-[4px] bg-gradient-to-r from-[#35cfe0] via-[#1398ee] to-[#0f4ff0] lg:block"
            />
            {/* Break out of the container so positions match the 1440px artboard */}
            <ol className="flex flex-wrap justify-center gap-6 lg:absolute lg:inset-y-0 lg:-left-[50px] lg:-right-[50px] lg:block">
              {stages.map((item, index) => {
                const selected = index === active;
                return (
                  <li
                    key={item.title}
                    className={`w-[140px] text-center lg:absolute lg:top-0 lg:w-[160px] lg:-translate-x-1/2 ${item.position}`}
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActive(index)}
                      className={`group flex w-full flex-col items-center ${focus}`}
                    >
                      <span
                        className={`flex h-[86px] w-[86px] items-center justify-center rounded-full border-2 transition-all group-hover:-translate-y-0.5 ${selected ? `${blue} border-[#ddf4f9] text-white shadow-[0_14px_26px_-8px_rgba(12,127,166,0.55)]` : "border-[#c9eef5] bg-white text-[#0e7490] shadow-[0_10px_22px_-10px_rgba(14,116,144,0.3)]"}`}
                      >
                        <item.icon
                          className="h-7 w-7"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        className={`${display} mt-[14px] text-[16px] font-bold leading-6`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-1 text-[12px] font-semibold text-[#7b8798]">
                        Stage {index + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div
            aria-live="polite"
            className="mt-[33px] grid min-h-[117px] overflow-hidden rounded-[28px] bg-white shadow-[0_16px_36px_-16px_rgba(14,116,144,0.22)] lg:grid-cols-[478fr_433fr_434fr]"
          >
            <div className="px-[26px] py-[25px]">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  className={`${display} text-[23px] font-extrabold leading-8 tracking-[-0.015em]`}
                >
                  {stage.title}
                </h3>
                <span
                  className={`${code} rounded-full border border-[#fadc9c] bg-[#fff6dc] px-2.5 py-[3px] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#92600a]`}
                >
                  Example lifecycle
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-6 text-[#1c2f45]">
                {stage.text}
              </p>
            </div>

            <div className="border-t border-[#e6eef3] px-[26px] py-[22px] lg:border-l lg:border-t-0">
              <h4 className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0e7490]">
                Depends on
              </h4>
              <p className="mt-2 text-[14px] leading-6 text-[#1c2f45]">
                {stage.depends}
              </p>
            </div>

            <div className="border-t border-[#e6eef3] px-[26px] py-[22px] lg:border-l lg:border-t-0">
              <h4 className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#b4461c]">
                Not the same as
              </h4>
              <p className="mt-2 text-[14px] leading-6 text-[#a3421f]">
                {stage.notSame}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
