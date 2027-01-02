import {
  ArrowRight,
  Check,
  FileMinus2,
  FileText,
  Info,
  Undo2,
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
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5eff]";

const steps = [
  {
    title: "Invoice stays intact",
    text: "Never edited after issue",
    icon: FileText,
    style: "bg-[#f1f3f8] text-[#0a2c51]",
  },
  {
    title: "Credit note adjusts",
    text: "Changes what is owed",
    icon: FileMinus2,
    style: "bg-gradient-to-b from-[#6a93ff] to-[#1f5eff] text-white",
  },
  {
    title: "Refund returns money",
    text: "Only when one is made",
    icon: Undo2,
    style: "bg-gradient-to-b from-[#a996ff] to-[#7450e8] text-white",
  },
] as const;

const comparison = [
  {
    eyebrow: "Accounting adjustment",
    title: "Credit note",
    icon: FileMinus2,
    dark: false,
    rows: [
      [
        "What it is",
        "A document that reduces what a customer owes on an invoice.",
      ],
      ["Does money move?", "No. It changes the balance, not the bank account."],
      ["Linked to", "The original invoice and the lines being credited."],
      [
        "What changes",
        "The invoice’s open amount, once the credit is applied.",
      ],
      [
        "Typical reasons",
        "Billing error, pricing correction, returned items, goodwill.",
      ],
      ["Timing", "Issued once any required approval is given."],
    ],
  },
  {
    eyebrow: "Money movement",
    title: "Refund",
    icon: Undo2,
    dark: true,
    rows: [
      ["What it is", "A transfer of money back to the customer."],
      [
        "Does money move?",
        "Yes, through the original payment provider or method, where supported.",
      ],
      [
        "Linked to",
        "The original payment — and a credit note, where one exists.",
      ],
      [
        "What changes",
        "The payment and cash position, once the provider confirms.",
      ],
      [
        "Typical reasons",
        "Overpayment, duplicate charge, a credit balance paid back.",
      ],
      ["Timing", "Depends on the provider. No fixed timeline is promised."],
    ],
  },
] as const;

export default function CreditNotesRefunds() {
  return (
    <section
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} w-full bg-[linear-gradient(180deg,#f5f6fe_0%,#ffffff_40%,#ffffff_100%)] px-4 pb-[46px] pt-[22px] font-[family-name:var(--font-inter)] antialiased sm:px-[38px]`}
    >
      <div className="mx-auto w-full max-w-[1368px]">
        {/* Hero */}
        <div className="grid items-center gap-8 rounded-[36px] bg-[radial-gradient(ellipse_45%_60%_at_92%_0%,rgba(84,66,184,0.95),transparent_70%),radial-gradient(ellipse_35%_50%_at_0%_100%,rgba(28,70,190,0.95),transparent_70%),linear-gradient(120deg,#0b1f46_0%,#131958_55%,#1c1660_100%)] px-6 pb-[82px] pt-12 text-white sm:px-[58px] xl:min-h-[676px] xl:grid-cols-[560px_1fr] xl:pt-12">
          <div>
            <p
              className={`${code} flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#a9b8ff]`}
            >
              <span className="h-0.5 w-[22px] bg-[#a9b8ff]" />
              Billing &amp; Collections · 04
            </p>
            <h3
              className={`${display} mt-5 text-[38px] font-extrabold leading-[1.16] tracking-[-0.022em] sm:text-[56px]`}
            >
              Credit notes and refunds,{" "}
              <span className="bg-gradient-to-b from-[#10ace2] to-[#146ee6] bg-clip-text text-transparent [box-decoration-break:clone]">
                with a clear audit trail.
              </span>
            </h3>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[29px] text-[#c3cae8]">
              Manage adjustments and track eligible refunds alongside the
              original billing records.
            </p>
            <nav
              aria-label="Credit notes and refunds"
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#"
                className={`flex h-[48px] items-center gap-3 rounded-[10px] bg-[#1f5eff] px-[21px] text-[14px] font-semibold hover:bg-[#1a50dd] ${focus}`}
              >
                Explore credit notes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                className={`flex h-[48px] items-center rounded-[10px] border border-white/20 bg-white/[0.08] px-[21px] text-[14px] font-semibold hover:bg-white/[0.14] ${focus}`}
              >
                Explore refunds
              </a>
            </nav>
            <div className="mt-[22px] flex max-w-[440px] gap-2.5 text-[12.5px] leading-5 text-[#98a2cc]">
              <Info
                className="mt-[3px] h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <p>
                Workflows shown are illustrative. Availability depends on your
                plan and configuration.
              </p>
            </div>
          </div>

          <svg
            viewBox="288 25 276 218"
            className="mx-auto w-full max-w-[665px]"
            role="img"
            aria-label="Illustration of an invoice leading to a credit note and then a refund"
          >
            {/* Orbit */}
            <g fill="none" stroke="#ffffff">
              <ellipse cx="431" cy="187" rx="119" ry="29" strokeWidth="0.8" />
              <ellipse
                cx="431"
                cy="187"
                rx="93"
                ry="21"
                strokeWidth="0.5"
                strokeDasharray="1.5 2"
                opacity="0.6"
              />
              <g strokeWidth="0.5" opacity="0.55">
                <path d="M431 146l31 17-31 17-31-17z" />
                <path d="M431 155l31 17-31 16-31-16z" />
              </g>
            </g>

            {/* Polaroid */}
            <g transform="rotate(-3 330 67)">
              <rect x="294" y="30" width="72" height="75" rx="6" fill="#fff" />
              <clipPath id="credit-photo">
                <rect x="298" y="34" width="64" height="47" rx="4" />
              </clipPath>
              <image
                href="/images/credit/1.png"
                x="298"
                y="34"
                width="64"
                height="47"
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#credit-photo)"
              />
              <g fontSize="5.4" fill="#43506a">
                <text x="301" y="90">
                  Every adjustment starts
                </text>
                <text x="301" y="97">
                  from the original invoice.
                </text>
              </g>
            </g>

            {/* Status chips */}
            <rect x="380" y="56" width="80" height="22" rx="6" fill="#fff" />
            <rect x="479" y="68" width="74" height="22" rx="6" fill="#fff" />
            <circle cx="391" cy="67" r="5.5" fill="#16a34a" />
            <Check
              x={387.5}
              y={63.5}
              width={7}
              height={7}
              color="#fff"
              strokeWidth={3.5}
            />
            <circle cx="489" cy="79" r="5.5" fill="#7450e8" />
            <Undo2
              x={485.5}
              y={75.5}
              width={7}
              height={7}
              color="#fff"
              strokeWidth={3}
            />
            <g fontSize="5.2" fontWeight="700" fill="#0e1b2c">
              <text x="400" y="65.5">
                CN-118 · Issued
              </text>
              <text x="498" y="77.5">
                RFD-31
              </text>
            </g>
            <g fontSize="4.6" fill="#6b7588">
              <text x="400" y="73">
                linked to INV-2044
              </text>
              <text x="498" y="85">
                provider confirms
              </text>
            </g>

            {/* Invoice */}
            <rect x="326" y="109" width="54" height="65" rx="5" fill="#fff" />
            <g strokeLinecap="round" strokeWidth="3">
              <path d="M335 119h19" stroke="#0a2c51" />
              <path d="M335 128h35M335 135h29M335 141h32" stroke="#e1e6f0" />
            </g>
            <rect
              x="333"
              y="153"
              width="40"
              height="13"
              rx="3"
              fill="#eef3ff"
            />
            <text
              x="353"
              y="161.8"
              textAnchor="middle"
              fontSize="5.5"
              fontWeight="700"
              fill="#1f5eff"
              className={code}
            >
              INV-2044
            </text>

            {/* Flow */}
            <path
              d="M382 142q11-16 28-15M405 123.5l5.5 3.5-5 4"
              fill="none"
              stroke="#7fa9ff"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M412 112q3-9 15-9h11q11 0 11 13zM510 122q2-9 12-9h7q10 0 10 11z"
              fill="#fff"
              opacity="0.2"
            />
            <FileMinus2
              x={423}
              y={111}
              width={16}
              height={16}
              color="#fff"
              strokeWidth={1.6}
            />
            <path
              d="M453 127q27-20 54 0"
              fill="none"
              stroke="#c9d2ff"
              strokeWidth="0.7"
              strokeDasharray="2.5 2.5"
            />
            <text
              x="480"
              y="107"
              textAnchor="middle"
              fontSize="5.2"
              fontWeight="600"
              fill="#dbe1ff"
            >
              may lead to
            </text>
            <Undo2
              x={518}
              y={119}
              width={14}
              height={14}
              color="#fff"
              strokeWidth={1.8}
            />
            <circle cx="431" cy="162" r="6" fill="#eef1ff" />
            <Check
              x={427}
              y={158}
              width={8}
              height={8}
              color="#1f5eff"
              strokeWidth={3}
            />

            {/* Coins */}
            <g fill="none" stroke="#d8b878" strokeWidth="0.7">
              {[155, 160, 165, 170].map((y) => (
                <ellipse key={y} cx="520" cy={y} rx="15" ry="4.5" />
              ))}
              <path d="M518 153h4v4h-4z" />
            </g>

            {/* Labels */}
            {[
              { label: "Invoice", x: 328 },
              { label: "Credit note", x: 406 },
              { label: "Refund", x: 496 },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x={item.x}
                  y="203"
                  width="51"
                  height="13"
                  rx="6.5"
                  fill="#fff"
                />
                <text
                  x={item.x + 25.5}
                  y="211.5"
                  textAnchor="middle"
                  fontSize="5.4"
                  fontWeight="700"
                  fill="#0e1b2c"
                >
                  {item.label}
                </text>
              </g>
            ))}
            <text
              x="431"
              y="237"
              textAnchor="middle"
              fontSize="4.6"
              letterSpacing="0.4"
              fill="#a9b3da"
              className={code}
            >
              ILLUSTRATIVE · SYNTHETIC RECORDS
            </text>
          </svg>
        </div>

        {/* Steps bar */}
        <ol className="relative z-10 -mt-[55px] mx-3 flex min-h-[87px] flex-col justify-center gap-4 rounded-[24px] bg-white px-[25px] py-4 shadow-[0_18px_40px_-12px_rgba(14,27,44,0.18)] sm:mx-[58px] lg:flex-row lg:items-center">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-1 items-center gap-[14px]"
            >
              {index > 0 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-[#a7b0c2] lg:block"
                  aria-hidden="true"
                />
              )}
              <a href="#" className={`flex items-center gap-[14px] ${focus}`}>
                <span
                  className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] ${step.style}`}
                >
                  <step.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span>
                  <strong
                    className={`${display} block text-[15px] font-bold leading-5 text-[#0e1b2c]`}
                  >
                    {step.title}
                  </strong>
                  <span className="block text-[12.5px] leading-5 text-[#6b7588]">
                    {step.text}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>

        {/* Comparison */}
        <div className="relative mt-[52px] grid overflow-hidden rounded-[30px] border border-[#eceef5] bg-white shadow-[0_22px_48px_-18px_rgba(14,27,44,0.18)] lg:grid-cols-2">
          {comparison.map((column) => (
            <div
              key={column.title}
              className={`lg:row-span-7 lg:grid lg:grid-rows-[subgrid] ${column.dark ? "bg-gradient-to-br from-[#181760] to-[#0b2a55] text-white" : "bg-white text-[#0e1b2c]"}`}
            >
              <div className="flex min-h-[134px] items-center gap-[15px] px-6 sm:px-[44px]">
                <span
                  className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[15px] text-white ${column.dark ? "bg-gradient-to-b from-[#b9a5ff] to-[#7450e8]" : "bg-gradient-to-b from-[#6a93ff] to-[#1f5eff]"}`}
                >
                  <column.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p
                    className={`${code} text-[10.5px] font-semibold uppercase tracking-[0.12em] ${column.dark ? "text-[#a9b3da]" : "text-[#6b7588]"}`}
                  >
                    {column.eyebrow}
                  </p>
                  <h2
                    className={`${display} text-[28px] font-extrabold leading-9 tracking-[-0.02em]`}
                  >
                    {column.title}
                  </h2>
                </div>
              </div>

              {column.rows.map(([label, value]) => (
                <dl
                  key={label}
                  className={`grid min-h-[82px] content-start gap-1 border-t px-6 py-[19px] sm:grid-cols-[170px_1fr] sm:gap-0 sm:px-[44px] ${column.dark ? "border-white/10" : "border-[#eceef4]"}`}
                >
                  <dt
                    className={`${code} text-[10.5px] font-semibold uppercase leading-[22px] tracking-[0.1em] ${column.dark ? "text-[#a9b3da]" : "text-[#6b7588]"}`}
                  >
                    {label}
                  </dt>
                  <dd
                    className={`max-w-[430px] text-[15px] leading-[23px] ${column.dark ? "text-[#dfe4f7]" : "text-[#1c2739]"}`}
                  >
                    {value}
                  </dd>
                </dl>
              ))}
            </div>
          ))}

          <span
            aria-label="is not the same as"
            role="img"
            className="absolute left-1/2 top-1/2 hidden h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#eef0ff] bg-white shadow-[0_10px_28px_rgba(20,22,90,0.22)] lg:flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="#7450e8"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M5 9h14M5 15h14M16 5L8 19" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
