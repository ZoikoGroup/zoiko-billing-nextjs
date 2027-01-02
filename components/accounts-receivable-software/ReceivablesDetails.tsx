"use client";

import {
  ArrowRight,
  Check,
  CircleHelp,
  Clock,
  CreditCard,
  FileText,
  Flag,
  History,
  Inbox,
  Lock,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Undo2,
  User,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const display = "font-[family-name:var(--font-jakarta)]";
const code = "font-[family-name:var(--font-mono-jb)]";
const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-7";
const title = `${display} mt-[18px] text-[32px] font-extrabold leading-[1.14] tracking-[-0.022em] sm:text-[44px]`;
const lead = "mt-4 text-[17px] leading-[30px]";
const panel =
  "border border-[#e8ecf3] bg-white shadow-[0_16px_36px_-14px_rgba(14,27,44,0.16)]";

const tones = {
  amber: "border-[#fde3b0] bg-[#fff7e6] text-[#a85a08]",
  blue: "border-[#cfdcff] bg-[#eef3ff] text-[#1d4ed8]",
  gray: "border-[#e2e6ed] bg-[#f1f3f6] text-[#4b5567]",
  green: "border-[#c6eed5] bg-[#ecfbf1] text-[#15803d]",
  red: "border-[#fbd0d0] bg-[#fdf0f0] text-[#b91c1c]",
} as const;

type Tone = keyof typeof tones;

const dates = [30, 60, 110] as const;

const bands = [
  {
    label: "Not yet due",
    min: -Infinity,
    max: 0,
    bar: "bg-[#bfd1ff]",
    tone: "gray",
  },
  { label: "1–30 days", min: 1, max: 30, bar: "bg-[#6f98ff]", tone: "blue" },
  { label: "31–60 days", min: 31, max: 60, bar: "bg-[#1f5eff]", tone: "amber" },
  { label: "61–90 days", min: 61, max: 90, bar: "bg-[#f59e0b]", tone: "amber" },
  {
    label: "90+ days",
    min: 91,
    max: Infinity,
    bar: "bg-[#c2410c]",
    tone: "red",
  },
] as const;

const invoices: {
  id: string;
  account: string;
  due: number;
  open: number;
  flag?: { label: string; tone: Tone };
}[] = [
  { id: "INV-3101", account: "Account A", due: 10, open: 3200 },
  {
    id: "INV-3102",
    account: "Account B",
    due: 25,
    open: 1250,
    flag: { label: "Partially paid", tone: "blue" },
  },
  { id: "INV-3103", account: "Account C", due: 40, open: 5800 },
  {
    id: "INV-3104",
    account: "Account D",
    due: 50,
    open: 2400,
    flag: { label: "In dispute", tone: "amber" },
  },
  { id: "INV-3105", account: "Account E", due: 70, open: 4100 },
  { id: "INV-3106", account: "Account F", due: 90, open: 900 },
];

const states = [
  {
    icon: Inbox,
    title: "No matching receivables",
    text: "Shown as “nothing open”, with the filters used — not a zero balance from missing data.",
  },
  {
    icon: Clock,
    title: "Stale data",
    text: "Labeled with the last update time. Older figures are never shown as current.",
  },
  {
    icon: Lock,
    title: "No permission",
    text: "Balances you cannot see are not shown or added to totals.",
  },
  {
    icon: Wifi,
    title: "Network failure",
    text: "An error with a retry — no figures are guessed.",
  },
];

const timeline = [
  {
    icon: Mail,
    title: "Reminder recorded",
    meta: "Email (example channel) · Owner: AR specialist",
    day: "Day 31",
    text: "First reminder about INV-3102 after the due date passed.",
    tag: "Channel availability to be confirmed",
  },
  {
    icon: Phone,
    title: "Call logged",
    meta: "Manual contact · Owner: AR specialist",
    day: "Day 38",
    text: "Customer confirmed a partial payment and asked for a copy of the invoice.",
  },
  {
    icon: FileText,
    title: "Payment applied",
    meta: "From Payments & reconciliation · Owner: Reviewer",
    day: "Day 41",
    text: "A 1,250.00 payment applied, after a 1,000.00 credit note. 1,250.00 remains open and keeps aging.",
  },
  {
    icon: Flag,
    title: "Next action set",
    meta: "Due Day 52 · Owner: AR specialist",
    day: "Day 45",
    text: "Follow up the remaining 1,250.00.",
    active: true,
  },
];

const handoff: {
  eyebrow: string;
  title: string;
  text: string;
  pills: { label: string; tone: Tone }[];
  link?: string;
  note?: string;
  light?: boolean;
}[] = [
  {
    eyebrow: "Invoices · 01",
    title: "Invoice issued",
    text: "Sets the amount, currency and due date.",
    pills: [{ label: "Issued · v1", tone: "blue" }],
    link: "Open Invoices",
  },
  {
    eyebrow: "Payments & reconciliation · 02",
    title: "Payment matched",
    text: "Receipts are matched to invoices; unmatched items stay there as exceptions.",
    pills: [
      { label: "Matched", tone: "green" },
      { label: "Unapplied — not deducted", tone: "amber" },
    ],
    note: "Approved · web address pending",
  },
  {
    eyebrow: "Accounts receivable · 03",
    title: "Open amount tracked",
    text: "What remains after applied payments and credits, how old it is and who follows up.",
    pills: [
      { label: "Partially paid", tone: "blue" },
      { label: "31–60 days", tone: "amber" },
    ],
    light: true,
  },
];

const events = [
  {
    icon: Flag,
    title: "Dispute",
    text: "The customer questions all or part of an invoice.",
    color: "bg-[#fff6e3] text-[#b45309]",
  },
  {
    icon: Undo2,
    title: "Credit note",
    text: "A linked document that reduces what the customer owes.",
    color: "bg-[#eef3ff] text-[#1f5eff]",
  },
  {
    icon: CreditCard,
    title: "Refund",
    text: "Money returned to the customer.",
    color: "bg-[#eef3ff] text-[#1f5eff]",
  },
  {
    icon: X,
    title: "Write-off",
    text: "An approved decision to stop collecting an amount.",
    color: "bg-[#f1f3f6] text-[#4b5567]",
  },
  {
    icon: Inbox,
    title: "Unapplied payment",
    text: "Money received but not yet allocated to an invoice.",
    color: "bg-[#fff6e3] text-[#b45309]",
  },
  {
    icon: RefreshCw,
    title: "Payment reversal",
    text: "A payment pulled back by a provider or bank.",
    color: "bg-[#fdf0f0] text-[#c2261d]",
  },
];

const team = [
  {
    icon: User,
    title: "An owner on each balance",
    text: "Examples on this page show who is following up and what they did last.",
    badge: "Illustrative",
  },
  {
    icon: Lock,
    title: "Role-based views",
    text: "Who can see which entities and balances is covered on Roles & permissions.",
    pending: "Page pending approval",
  },
  {
    icon: History,
    title: "Activity history",
    text: "What is recorded, and for how long, is covered on Reporting & audit.",
    pending: "Page pending approval",
  },
];

const explained = [
  [
    "Open amount, overdue and aging concepts",
    "Explained on this page with synthetic examples.",
  ],
  [
    "How partial payments and credits affect balances",
    "Shown so residual amounts stay understandable.",
  ],
  [
    "Where AR stops and reconciliation starts",
    "Matching and settlement live on Payments & reconciliation.",
  ],
] as const;

const confirm = [
  [
    "Reports and exports",
    "Availability for your plan is confirmed during a demo.",
  ],
  ["Accounting, ERP, bank or gateway connections", "Not claimed on this page."],
  ["Real-time sync", "Not claimed on this page."],
  ["Automated reminders or collections", "Not claimed on this page."],
  ["Credit scoring", "Not part of this page."],
  [
    "Tax and currency coverage",
    "Depends on entity and market — see Global Billing.",
  ],
] as const;

const money = (value: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2 });

function Eyebrow({
  number,
  label,
  dark = false,
}: {
  number: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`${code} inline-flex items-center gap-[10px] text-[11.5px] font-semibold uppercase leading-none tracking-[0.17em] ${dark ? "text-[#8fc0ff]" : "text-[#1f5eff]"}`}
    >
      <span
        className={`flex h-5 w-7 items-center justify-center rounded-[5px] tracking-normal ${dark ? "bg-white/10" : "bg-[#eaf0ff]"}`}
      >
        {number}
      </span>
      <span>{label}</span>
    </div>
  );
}

function Pill({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span
      className={`inline-flex h-6 w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[11.5px] font-semibold ${tones[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

function IconBox({
  icon: Icon,
  className = "bg-[#eef3ff] text-[#1f5eff]",
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] ${className}`}
    >
      <Icon
        className="h-[18px] w-[18px]"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </span>
  );
}

export default function ReceivablesDetails() {
  const [asOf, setAsOf] = useState<(typeof dates)[number]>(60);

  const bandOf = (due: number) =>
    bands.find((band) => asOf - due >= band.min && asOf - due <= band.max) ??
    bands[0];

  const totals = bands.map((band) => {
    const list = invoices.filter(
      (invoice) => bandOf(invoice.due).label === band.label,
    );
    return {
      ...band,
      count: list.length,
      total: list.reduce((sum, invoice) => sum + invoice.open, 0),
    };
  });
  const largest = Math.max(...totals.map((band) => band.total));

  return (
    <div
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} w-full font-[family-name:var(--font-inter)] antialiased`}
    >
      {/* 04: Aging */}
      <section className="w-full bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_45%,#f3f7ff_100%)] pb-[34px] pt-16 text-[#0e1b2c]">
        <div className={container}>
          <Eyebrow number="04" label="Aging & prioritization" />
          <h2 className={`${title} max-w-[680px]`}>
            Aging depends on the date you measure.
          </h2>
          <p className={`${lead} max-w-[640px] text-[#6b7588]`}>
            Change the as-of date and watch the same six synthetic invoices move
            between bands. Disputed and partially paid items keep their flags.
          </p>

          <div className="mt-[46px] grid items-start gap-[30px] xl:grid-cols-[751fr_604fr]">
            <div
              className={`${panel} min-w-0 rounded-[24px] p-[18px] sm:p-[27px]`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`${code} rounded-[6px] border border-[#fadc9c] bg-[#fff6dc] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#92600a]`}
                >
                  Synthetic data
                </span>
                <div className="flex items-center gap-2.5 text-[13px] text-[#43506a]">
                  <span>As of</span>
                  <div className="flex rounded-[12px] border border-[#e3e8f1] bg-[#f6f8fc] p-1">
                    {dates.map((date) => (
                      <button
                        key={date}
                        type="button"
                        aria-pressed={asOf === date}
                        onClick={() => setAsOf(date)}
                        className={`h-8 rounded-[8px] px-3 text-[12.5px] font-semibold ${asOf === date ? "bg-[#0a2c51] text-white" : "text-[#1c2739] hover:bg-white"}`}
                      >
                        Day {date}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="mt-4 border-b border-[#e8ecf3] pb-[14px]">
                {totals.map((band) => (
                  <li
                    key={band.label}
                    className="grid h-[45px] grid-cols-[78px_1fr_76px] items-center gap-2 sm:grid-cols-[112px_1fr_88px] sm:gap-4"
                  >
                    <span className="text-[12.5px] font-semibold">
                      {band.label}
                    </span>
                    <span className="h-[27px] overflow-hidden rounded-[7px] bg-[#f1f4f9]">
                      <span
                        className={`block h-full rounded-[7px] transition-[width] duration-300 ${band.bar}`}
                        style={{ width: `${(band.total / largest) * 100}%` }}
                      />
                    </span>
                    <span className="text-right leading-4">
                      <strong
                        className={`${display} block text-[14px] font-bold`}
                      >
                        {money(band.total)}
                      </strong>
                      <span className="text-[11.5px] text-[#6b7588]">
                        {band.count} {band.count === 1 ? "invoice" : "invoices"}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-[18px] overflow-x-auto">
                <div
                  role="table"
                  aria-label="Synthetic invoices by aging band"
                  className="min-w-[640px]"
                >
                  <div
                    role="row"
                    className={`${code} grid grid-cols-[1fr_92px_108px_128px] gap-x-2.5 border-b border-[#eef0f4] px-1.5 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6b7588]`}
                  >
                    <span role="columnheader">Invoice</span>
                    <span role="columnheader">Due</span>
                    <span role="columnheader" className="text-right">
                      Open
                    </span>
                    <span role="columnheader">Band</span>
                  </div>
                  {invoices.map((invoice) => {
                    const band = bandOf(invoice.due);
                    return (
                      <div
                        role="row"
                        key={invoice.id}
                        className="grid h-[46px] grid-cols-[1fr_92px_108px_128px] items-center gap-x-2.5 border-b border-[#eef0f4] px-1.5 text-[13px] last:border-0"
                      >
                        <span
                          role="cell"
                          className="flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <strong className="font-bold">{invoice.id}</strong>
                          <span className="text-[#43506a]">
                            · {invoice.account}
                          </span>
                          {invoice.flag && (
                            <>
                              <span className="text-[#9aa5b8]">·</span>
                              <Pill {...invoice.flag} />
                            </>
                          )}
                        </span>
                        <span role="cell">Due Day {invoice.due}</span>
                        <span role="cell" className="text-right tabular-nums">
                          {money(invoice.open)}
                        </span>
                        <span role="cell">
                          <Pill label={band.label} tone={band.tone} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <a
                href="#"
                className="mt-4 inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#1f5eff] hover:underline"
              >
                <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
                How aging is defined here
              </a>
            </div>

            <div className="flex min-w-0 flex-col gap-[25px]">
              <ul className="grid gap-3 sm:grid-cols-2">
                {states.map((item) => (
                  <li
                    key={item.title}
                    className={`${panel} flex gap-3 rounded-[16px] p-[15px]`}
                  >
                    <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#f1f4f9] text-[#43506a]">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[13px] font-bold leading-[18px]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] leading-[18px] text-[#6b7588]">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="relative aspect-[604/474] w-full overflow-hidden rounded-[22px] border-b-[5px] border-[#0a2c51]">
                <Image
                  src="/images/acc/2.png"
                  alt="Laptop showing a receivables dashboard"
                  fill
                  sizes="(min-width: 1280px) 604px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05: Collections follow-up */}
      <section className="w-full bg-[#ffffff] py-10 text-[#0e1b2c]">
        <div
          className={`${container} grid items-start gap-12 xl:grid-cols-[604fr_724fr] xl:gap-[60px]`}
        >
          <div>
            <Eyebrow number="05" label="Collections follow-up" />
            <h2 className={title}>Every overdue balance has a next step.</h2>
            <p className={`${lead} max-w-[600px] text-[#6b7588]`}>
              Keep a clear record of who contacted the customer, what was agreed
              and what happens next — so follow-up does not depend on memory.
            </p>
            <h3
              className={`${code} mt-7 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6b7588]`}
            >
              Not claimed on this page
            </h3>
            <ul className="mt-3 space-y-[11px]">
              {[
                "Automated dunning or collections",
                "Credit scoring",
                "Guaranteed or quantified recovery",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[14px]">
                  <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[8px] bg-[#fdf0f0] text-[#dc2626]">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-[27px] aspect-[604/450] w-full overflow-hidden rounded-[24px]">
              <Image
                src="/images/acc/3.png"
                alt="Team working together at desks in an office"
                fill
                sizes="(min-width: 1280px) 604px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div
            className={`${panel} rounded-[24px] px-[18px] py-[22px] sm:px-[24px]`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e8ecf3] pb-4">
              <div>
                <h3 className={`${display} text-[18px] font-bold leading-6`}>
                  Follow-up · INV-3102
                </h3>
                <p className="text-[12.5px] text-[#6b7588]">
                  Account B (synthetic) · Open 1,250.00
                </p>
              </div>
              <span
                className={`${code} rounded-[6px] border border-[#fadc9c] bg-[#fff6dc] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#92600a]`}
              >
                Illustrative
              </span>
            </div>
            <ol>
              {timeline.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-[15px] border-b border-[#eef0f4] py-[18px] last:border-0 last:pb-0"
                >
                  <IconBox
                    icon={item.icon}
                    className={
                      item.active ? "bg-[#0a2c51] text-white" : undefined
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <h4 className="text-[14.5px] font-bold leading-5">
                        {item.title}
                      </h4>
                      <span
                        className={`${code} shrink-0 text-[11px] text-[#6b7588]`}
                      >
                        {item.day}
                      </span>
                    </div>
                    <p className="text-[12px] leading-5 text-[#6b7588]">
                      {item.meta}
                    </p>
                    <p className="mt-2 text-[14px] leading-[22px] text-[#1c2739]">
                      {item.text}
                    </p>
                    {item.tag && (
                      <span className="mt-2 inline-block rounded-[6px] bg-[#f0edff] px-2 py-1 text-[11.5px] font-semibold text-[#5b3fd1]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 06: Payment handoff */}
      <section className="w-full bg-[#0a2c51] bg-[radial-gradient(ellipse_55%_75%_at_100%_0%,rgba(22,70,170,0.75),transparent_70%),radial-gradient(ellipse_35%_55%_at_0%_100%,rgba(10,70,105,0.85),transparent_70%)] pb-[98px] pt-[82px] text-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[75px]">
          <Eyebrow number="06" label="Payment handoff" dark />
          <h2 className={`${title} max-w-[660px]`}>
            Where reconciliation ends and receivables begin.
          </h2>
          <p className={`${lead} max-w-[640px] text-[#b9c7dc]`}>
            Matching and settlement happen on Payments &amp; reconciliation.
            Accounts receivable picks up what remains open.
          </p>

          <div className="mt-[42px] flex flex-col items-stretch lg:flex-row">
            {handoff.map((item, index) => (
              <div key={item.title} className="contents">
                {index > 0 && (
                  <ArrowRight
                    className="mx-auto my-3 h-5 w-5 shrink-0 rotate-90 text-[#8fc0ff] lg:mx-[21px] lg:my-0 lg:self-center lg:rotate-0"
                    aria-hidden="true"
                  />
                )}
                <article
                  className={`min-h-[275px] flex-1 rounded-[22px] border p-6 ${item.light ? "border-white bg-white text-[#0e1b2c]" : "border-white/15 bg-white/[0.06]"}`}
                >
                  <p
                    className={`${code} text-[10.5px] font-semibold uppercase tracking-[0.14em] ${item.light ? "text-[#1f5eff]" : "text-[#8fc0ff]"}`}
                  >
                    {item.eyebrow}
                  </p>
                  <h3
                    className={`${display} mt-3 text-[20px] font-bold leading-7`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] leading-[22px] ${item.light ? "text-[#6b7588]" : "text-[#b9c7dc]"}`}
                  >
                    {item.text}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    {item.pills.map((pill) => (
                      <Pill key={pill.label} {...pill} />
                    ))}
                  </div>
                  {item.link && (
                    <a
                      href="#"
                      className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8fc0ff] hover:underline"
                    >
                      {item.link}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {item.note && (
                    <p className="mt-5 text-[13px] text-[#93a6c4]">
                      {item.note}
                    </p>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 & 08: Exceptions and visibility */}
      <section className="w-full bg-[#ffffff] pb-4 pt-7 text-[#0e1b2c]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-[23px]">
          <header className="text-center">
            <Eyebrow number="07" label="Disputes, credits & exceptions" />
            <h2 className={`${title} mx-auto max-w-[720px]`}>
              What changes the balance — and what does not.
            </h2>
            <p className={`${lead} mx-auto max-w-[660px] text-[#6b7588]`}>
              Open a card to see how each event affects the open amount. Nothing
              is resolved automatically by this page’s description.
            </p>
          </header>

          <ul className="mt-[52px] grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {events.map((item) => (
              <li key={item.title}>
                <a
                  href="#"
                  className={`${panel} group relative flex h-full min-h-[111px] items-center gap-[15px] overflow-hidden rounded-[20px] px-[23px] py-4 transition-transform hover:-translate-y-0.5`}
                >
                  <IconBox icon={item.icon} className={item.color} />
                  <span className="flex-1">
                    <strong
                      className={`${display} block text-[16px] font-bold leading-6`}
                    >
                      {item.title}
                    </strong>
                    <span className="block text-[13px] leading-[18px] text-[#6b7588]">
                      {item.text}
                    </span>
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e3e8f1] text-[#1f5eff]">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span
                    className={`${code} absolute -bottom-4 left-[23px] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6b7588] opacity-0 transition-all group-hover:bottom-1 group-hover:opacity-100 group-focus-visible:bottom-1 group-focus-visible:opacity-100`}
                  >
                    Effect on the open amount
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className={`${panel} mt-[72px] overflow-hidden rounded-[24px] pb-[52px]`}
          >
            <div className="grid md:grid-cols-2 xl:grid-cols-[372fr_336fr_336fr_336fr]">
              <div className="bg-[#f6f9ff] px-[26px] py-8">
                <Eyebrow number="08" label="Team & visibility" />
                <h2
                  className={`${display} mt-4 text-[22px] font-extrabold leading-[30px] tracking-[-0.015em]`}
                >
                  Clear ownership, without assumed permissions.
                </h2>
              </div>
              {team.map((item) => (
                <article
                  key={item.title}
                  className="min-h-[238px] border-b border-l border-[#e8ecf3] px-[26px] py-[26px] shadow-[0_10px_22px_-14px_rgba(14,27,44,0.2)]"
                >
                  <IconBox icon={item.icon} />
                  <h3 className={`${display} mt-4 text-[15px] font-bold`}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-[#6b7588]">
                    {item.text}
                  </p>
                  {item.badge && (
                    <span className="mt-4 inline-block rounded-[6px] bg-[#f0edff] px-2 py-1 text-[11.5px] font-semibold text-[#5b3fd1]">
                      {item.badge}
                    </span>
                  )}
                  {item.pending && (
                    <p className="mt-4 text-[12px] font-semibold text-[#92700c]">
                      {item.pending}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09: Reporting and integration boundaries */}
      <section className="w-full bg-[#f6f9ff] pb-[30px] pt-11 text-[#0e1b2c]">
        <div className={container}>
          <Eyebrow number="09" label="Reporting & integration boundaries" />
          <h2 className={`${title} max-w-[680px]`}>
            What this page explains — and what to confirm with us.
          </h2>
          <p className={`${lead} max-w-[680px] text-[#6b7588]`}>
            So finance, operations and procurement can tell what is described
            here from what still needs confirming for your setup.
          </p>

          <div className="mt-[46px] grid gap-9 xl:grid-cols-[578fr_773fr]">
            <div className={`${panel} rounded-[24px] p-[27px]`}>
              <h3
                className={`${display} flex items-center gap-3 text-[18px] font-bold`}
              >
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#e9fbf0] text-[#16a34a]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                Explained on this page
              </h3>
              <ul className="mt-5">
                {explained.map(([heading, text]) => (
                  <li
                    key={heading}
                    className="border-t border-[#e8ecf3] py-4 last:pb-0"
                  >
                    <h4 className="text-[14px] font-bold leading-5">
                      {heading}
                    </h4>
                    <p className="mt-1 text-[13px] leading-5 text-[#6b7588]">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-[#0a2c51] p-[27px] text-white">
              <h3
                className={`${display} flex items-center gap-3 text-[18px] font-bold`}
              >
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-white/10 text-[#fcd34d]">
                  <CircleHelp className="h-4 w-4" aria-hidden="true" />
                </span>
                Confirm during a demo
              </h3>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {confirm.map(([heading, text]) => (
                  <li key={heading} className="border-t border-white/15 py-4">
                    <h4 className="text-[14px] font-bold leading-5">
                      {heading}
                    </h4>
                    <p className="mt-1 text-[13px] leading-5 text-[#b9c7dc]">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
