import {
  ArrowRight,
  Calendar,
  Check,
  FileText,
  Flag,
  Hourglass,
  Lock,
  Split,
  Target,
  TriangleAlert,
  User,
  type LucideIcon,
} from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const display = "font-[family-name:var(--font-jakarta)]";
const code = "font-[family-name:var(--font-mono-jb)]";
const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-10";
const heading = `${display} mt-[18px] text-[32px] font-extrabold leading-[1.14] tracking-[-0.022em] text-[#0e1b2c] sm:text-[44px]`;
const card =
  "rounded-[24px] border border-[#e8ecf3] bg-white shadow-[0_14px_32px_-10px_rgba(14,27,44,0.12)]";

const ladder = [
  { label: "Current", x: 84, top: 342 },
  { label: "1–30", x: 121, top: 355 },
  { label: "31–60", x: 159, top: 366 },
  { label: "61–90", x: 197, top: 376 },
  { label: "90+", x: 235, top: 383 },
] as const;

const stages: {
  label: string;
  x: number;
  y: number;
  icon: LucideIcon;
  color: string;
  border: string;
}[] = [
  {
    label: "Issued",
    x: 87,
    y: 229,
    icon: FileText,
    color: "#ffffff",
    border: "#1f5eff",
  },
  {
    label: "Due",
    x: 218,
    y: 229,
    icon: Calendar,
    color: "#1f5eff",
    border: "#cfdcff",
  },
  {
    label: "Paid in full",
    x: 366,
    y: 183,
    icon: Check,
    color: "#1f5eff",
    border: "#cfdcff",
  },
  {
    label: "Partially paid",
    x: 366,
    y: 274,
    icon: Split,
    color: "#1f5eff",
    border: "#cfdcff",
  },
  {
    label: "Exception",
    x: 514,
    y: 274,
    icon: TriangleAlert,
    color: "#b45309",
    border: "#fcd28d",
  },
  {
    label: "Closed",
    x: 662,
    y: 229,
    icon: Lock,
    color: "#1f5eff",
    border: "#cfdcff",
  },
];

const amounts = [
  {
    label: "Invoice total",
    value: "3,500.00",
    note: "INV-3102 · Account B (synthetic)",
  },
  {
    label: "Payments applied",
    value: "1,250.00",
    note: "Allocated to this invoice",
    sign: "−",
  },
  {
    label: "Credits applied",
    value: "1,000.00",
    note: "Credit note linked and applied",
    sign: "−",
  },
  {
    label: "Open amount",
    value: "1,250.00",
    note: "Partially paid · still aging",
    sign: "=",
    featured: true,
  },
];

const terms = [
  [
    "Open (outstanding) amount",
    "What is still owed on an invoice after applied payments and credits.",
  ],
  [
    "Overdue",
    "An open amount whose due date has passed, as of the date you are measuring.",
  ],
  ["Aging", "Grouping open amounts by how long they have been past due."],
  [
    "As-of date",
    "The date balances are measured on. Change it and items can move between bands.",
  ],
  [
    "Applied payment",
    "A payment that has been allocated to a specific invoice.",
  ],
  [
    "Unapplied payment",
    "Money received but not yet allocated. It does not reduce any invoice until it is applied.",
  ],
  [
    "Credit applied",
    "A credit note allocated to an invoice, reducing its open amount.",
  ],
  [
    "Write-off",
    "An approved decision to stop collecting an amount. It is recorded, not deleted.",
  ],
] as const;

function Eyebrow({ number, label }: { number: string; label: string }) {
  return (
    <div
      className={`${code} inline-flex items-center gap-[10px] text-[11.5px] font-semibold uppercase leading-none tracking-[0.17em] text-[#1f5eff]`}
    >
      <span className="flex h-5 w-7 items-center justify-center rounded-[5px] bg-[#eaf0ff] tracking-normal">
        {number}
      </span>
      <span>{label}</span>
    </div>
  );
}

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#6a93ff] to-[#1f5eff] text-white shadow-[0_10px_20px_-6px_rgba(31,94,255,0.45)]">
      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

function TextLink({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <a
      href="#"
      className={`inline-flex w-fit items-center gap-[9px] whitespace-nowrap text-[14px] font-semibold text-[#1f5eff] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f5eff] ${className}`}
    >
      {label}
      <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
    </a>
  );
}

export default function ReceivablesSections() {
  return (
    <div
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} w-full font-[family-name:var(--font-inter)] antialiased`}
    >
      {/* 01: What it helps with */}
      <section className="w-full bg-[#ffffff] pb-10 pt-[43px]">
        <div className={container}>
          <header className="text-center">
            <Eyebrow number="01" label="What it helps with" />
            <h2 className={`${heading} mx-auto max-w-[720px]`}>
              Four questions every receivables team asks.
            </h2>
            <p className="mx-auto mt-[17px] max-w-[650px] text-[17px] leading-[30px] text-[#6b7588]">
              What is still owed, how old it is, who is on it, and what is
              blocking it — each explained with synthetic examples.
            </p>
          </header>

          <div className="mt-12 grid gap-[21px] md:grid-cols-2 xl:grid-cols-[522fr_401fr_401fr] xl:grid-rows-[330px_204px]">
            <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#dfe8fb] bg-gradient-to-b from-[#f3f7ff] to-[#e6eefd] pt-[30px] md:col-span-2 xl:col-auto xl:[grid-area:1/1/3/2]">
              <div className="px-[30px]">
                <IconTile icon={Target} />
                <h3
                  className={`${display} mt-[22px] text-[26px] font-bold leading-8 tracking-[-0.02em] text-[#0e1b2c]`}
                >
                  Outstanding at a glance
                </h3>
                <p className="mt-[10px] max-w-[430px] text-[14.5px] leading-6 text-[#6b7588]">
                  See open amounts by account and due date, with partial
                  payments and credits kept visible.
                </p>
                <TextLink
                  label="How the open amount works"
                  className="mt-[17px]"
                />
              </div>

              <svg
                viewBox="23 292 274 156"
                className="mt-auto w-full"
                role="img"
                aria-label="Illustrative aging bands, not real balances"
              >
                <g fill="none" stroke="#ffffff">
                  <ellipse cx="160" cy="404" rx="108" ry="23" strokeWidth="1" />
                  <ellipse
                    cx="160"
                    cy="404"
                    rx="84"
                    ry="15"
                    strokeWidth="0.6"
                    strokeDasharray="2 2"
                  />
                  {ladder.map((band) => (
                    <g key={band.label} strokeWidth="0.8">
                      <path d={`M${band.x} ${band.top}V400`} />
                      <ellipse cx={band.x + 9} cy={band.top} rx="11" ry="4" />
                    </g>
                  ))}
                </g>
                <g
                  fill="#0e1b2c"
                  fontSize="5.2"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {ladder.map((band) => (
                    <text key={band.label} x={band.x} y="416">
                      {band.label}
                    </text>
                  ))}
                </g>

                <g className="drop-shadow-[0_2px_2px_rgba(14,27,44,0.1)]">
                  <rect
                    x="49"
                    y="308"
                    width="67"
                    height="21"
                    rx="5"
                    fill="#fff"
                  />
                  <rect
                    x="194"
                    y="300"
                    width="77"
                    height="21"
                    rx="5"
                    fill="#fff"
                  />
                </g>
                <circle cx="58" cy="319" r="5" fill="#f59e0b" />
                <Flag
                  x={55}
                  y={316}
                  width={6}
                  height={6}
                  color="#fff"
                  strokeWidth={2.5}
                />
                <circle cx="203" cy="311" r="5" fill="#1f5eff" />
                <Calendar
                  x={200}
                  y={308}
                  width={6}
                  height={6}
                  color="#fff"
                  strokeWidth={2.5}
                />
                <g fontSize="5">
                  <text x="66" y="317" fontWeight="700" fill="#0e1b2c">
                    In dispute
                  </text>
                  <text x="66" y="324" fill="#92600a">
                    stays visible
                  </text>
                  <text x="211" y="309" fontWeight="700" fill="#0e1b2c">
                    As of: Day 60
                  </text>
                  <text x="211" y="315" fill="#6b7588" fontSize="4.4">
                    measured from due
                  </text>
                  <text x="211" y="320" fill="#6b7588" fontSize="4.4">
                    date
                  </text>
                </g>
                <text
                  x="160"
                  y="441"
                  textAnchor="middle"
                  fontSize="4.6"
                  letterSpacing="0.4"
                  fill="#6b7588"
                  className={code}
                >
                  ILLUSTRATIVE · NOT REAL BALANCES
                </text>
              </svg>
            </article>

            {[
              {
                icon: Hourglass,
                title: "Aging you can explain",
                text: "Group balances into age bands measured from a stated as-of date.",
              },
              {
                icon: User,
                title: "Owned follow-up",
                text: "Record who is following up, what happened last and what happens next.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className={`${card} flex min-h-[300px] flex-col p-[26px] pb-[24px]`}
              >
                <IconTile icon={item.icon} />
                <h3
                  className={`${display} mt-[21px] text-[20px] font-bold leading-7 tracking-[-0.015em] text-[#0e1b2c]`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-6 text-[#6b7588]">
                  {item.text}
                </p>
                <TextLink label="Learn more" className="mt-auto pt-6" />
              </article>
            ))}

            <article
              className={`${card} flex flex-col gap-5 p-[26px] sm:flex-row sm:items-center md:col-span-2 xl:col-auto xl:[grid-area:2/2/3/4]`}
            >
              <IconTile icon={TriangleAlert} />
              <div className="flex-1">
                <h3
                  className={`${display} text-[20px] font-bold leading-7 tracking-[-0.015em] text-[#0e1b2c]`}
                >
                  Exceptions in plain sight
                </h3>
                <p className="text-[14.5px] leading-6 text-[#6b7588]">
                  Disputes, unapplied payments and reversals are never hidden as
                  paid.
                </p>
              </div>
              <TextLink label="See exceptions" />
            </article>
          </div>
        </div>
      </section>

      {/* 02: Receivable lifecycle */}
      <section className="w-full bg-[#f6f9ff] pb-[38px] pt-11">
        <div className={container.replace("sm:px-10", "sm:px-9")}>
          <header>
            <Eyebrow number="02" label="Receivable lifecycle" />
            <h2 className={heading}>Issued, due, paid — or not quite.</h2>
            <p className="mt-[17px] max-w-[660px] text-[17px] leading-[30px] text-[#6b7588]">
              An invoice does not simply flip from unpaid to paid. Select a
              stage on the map to see what it means for the open amount.
            </p>
          </header>

          <div className="mt-[50px] overflow-x-auto rounded-[24px] border border-[#e3e9f5] bg-white">
            <svg
              viewBox="19 135 716 202"
              className="block w-full min-w-[720px]"
              role="img"
              aria-label="Invoice lifecycle from issued to closed"
            >
              <g fill="none" strokeWidth="1.2" strokeLinecap="round">
                <path
                  d="M102 229H203M233 229C285 229 290 190 351 190M233 229C285 229 290 281 351 281M381 281C490 281 540 235 647 235"
                  stroke="#4f7dff"
                />
                <path d="M381 190C500 190 540 235 647 235" stroke="#46b96b" />
                <path d="M381 281H499" stroke="#f5ae4b" strokeDasharray="4 3" />
                <path
                  d="M529 281C580 281 590 235 647 235"
                  stroke="#46b96b"
                  strokeDasharray="4 3"
                />
              </g>

              {stages.map(({ label, x, y, icon: Icon, color, border }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[2.5]"
                >
                  <rect
                    x={x - 15}
                    y={y - 15}
                    width="30"
                    height="30"
                    rx="9"
                    fill={label === "Issued" ? "#1f5eff" : "#ffffff"}
                    stroke={border}
                    className={
                      label === "Issued"
                        ? "drop-shadow-[0_4px_5px_rgba(31,94,255,0.35)]"
                        : "drop-shadow-[0_2px_3px_rgba(14,27,44,0.08)]"
                    }
                  />
                  <Icon
                    x={x - 6}
                    y={y - 6}
                    width={12}
                    height={12}
                    color={color}
                  />
                  <text
                    x={x}
                    y={y + 27}
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="600"
                    fill="#0e1b2c"
                  >
                    {label}
                  </text>
                </a>
              ))}

              <g
                fontSize="6.3"
                fontWeight="600"
                fill="#43506a"
                textAnchor="middle"
              >
                <text x="286" y="185">
                  covered in full
                </text>
                <text x="286" y="290">
                  some applied
                </text>
                <text x="440" y="299" fill="#92600a">
                  needs attention
                </text>
                <text x="614" y="299">
                  residual paid, credited or written off
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-[22px] flex min-h-[100px] flex-wrap items-center gap-x-[22px] gap-y-3 rounded-[20px] bg-[#0a2c51] px-[27px] py-5">
            <span
              className={`${display} text-[40px] font-extrabold leading-none text-[#7fa9ff]`}
            >
              01
            </span>
            <div className="min-w-[200px] flex-1">
              <h3
                className={`${display} text-[20px] font-bold leading-7 text-white`}
              >
                Issued
              </h3>
              <p className="mt-1 text-[14.5px] leading-6 text-[#c3d0e3]">
                The invoice is issued with an amount, currency and due date. The
                full amount is open.
              </p>
            </div>
            <span className="rounded-[7px] bg-white/10 px-2.5 py-[5px] text-[12px] font-semibold text-[#dbe5f5]">
              Open amount = invoice total
            </span>
          </div>
        </div>
      </section>

      {/* 03: Outstanding balance */}
      <section className="w-full bg-[#ffffff] pb-[30px] pt-[43px]">
        <div className={container}>
          <header>
            <Eyebrow number="03" label="Outstanding balance" />
            <h2 className={heading}>How the open amount is worked out.</h2>
            <p className="mt-[17px] max-w-[670px] text-[17px] leading-[30px] text-[#6b7588]">
              One synthetic invoice, step by step. Partial payments and credits
              reduce what is owed only once they are applied.
            </p>
          </header>

          <div className="mt-12 flex flex-col items-stretch lg:flex-row lg:items-center">
            {amounts.map((item) => (
              <div key={item.label} className="contents">
                {item.sign && (
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 justify-center py-2 text-[30px] font-light leading-none text-[#9aa5b8] lg:w-12 lg:py-0"
                  >
                    {item.sign}
                  </span>
                )}
                <div
                  className={`min-h-[133px] flex-1 rounded-[20px] px-[22px] py-[22px] ${
                    item.featured
                      ? "bg-gradient-to-br from-[#1F5EFF] to-[#0A2C51] !text-white shadow-[0_18px_34px_-10px_rgba(31,94,255,0.45)]"
                      : "border border-[#e8ecf3] bg-white !text-[#0e1b2c] shadow-[0_14px_30px_-10px_rgba(14,27,44,0.13)]"
                  }`}
                >
                  <p
                    className={`${code} text-[11px] font-semibold uppercase leading-4 tracking-[0.12em] ${
                      item.featured ? "!text-[#c5d8ff]" : "!text-[#6b7588]"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`${display} mt-2 text-[30px] font-extrabold leading-9 tracking-[-0.02em] ${
                      item.featured ? "!text-white" : "!text-[#0e1b2c]"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p
                    className={`mt-1 text-[13px] leading-5 ${
                      item.featured ? "!text-white" : "!text-[#6b7588]"
                    }`}
                  >
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex min-h-[56px] flex-wrap items-center gap-x-4 gap-y-2 rounded-[14px] border border-[#f8e2ac] bg-[#fffbf0] px-[21px] py-3 shadow-[0_8px_20px_-10px_rgba(146,96,10,0.15)]">
            <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full border border-[#fde3b0] bg-[#fff4db] px-2.5 text-[12px] font-semibold text-[#92600a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
              Unapplied payment
            </span>
            <strong
              className={`${display} text-[17px] font-extrabold text-[#92600a]`}
            >
              400.00
            </strong>
            <p className="text-[14px] leading-5 text-[#7a5a1e]">
              received from Account B but not yet allocated — it does not reduce
              this invoice until it is applied.
            </p>
          </div>

          <dl className="mt-[52px] grid overflow-hidden rounded-[20px] border-l border-t border-[#e8ecf3] shadow-[0_14px_30px_-12px_rgba(14,27,44,0.12)] sm:grid-cols-2 lg:grid-cols-4">
            {terms.map(([term, text]) => (
              <div
                key={term}
                className="min-h-[131px] border-b border-r border-[#e8ecf3] px-[21px] py-[22px]"
              >
                <dt
                  className={`${display} text-[15px] font-bold leading-5 text-[#0e1b2c]`}
                >
                  {term}
                </dt>
                <dd className="mt-2 text-[13px] leading-[21px] text-[#6b7588]">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
