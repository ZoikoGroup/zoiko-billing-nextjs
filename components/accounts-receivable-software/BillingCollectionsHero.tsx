import { ArrowRight, Info } from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const stats = [
  { label: "Open amount", value: "17,650.00", color: "text-[#0b1628]" },
  { label: "Overdue", value: "12,650.00", color: "text-[#b45309]" },
  { label: "In dispute", value: "1 invoice", color: "text-[#0b1628]" },
] as const;

const segments = [
  { grow: 178, color: "bg-[#bfd1ff]" },
  { grow: 293, color: "bg-[#6f98ff]" },
  { grow: 159, color: "bg-[#1f5eff]" },
] as const;

const legend = [
  { label: "Not yet due", color: "bg-[#bfd1ff]" },
  { label: "1–30 days", color: "bg-[#6f98ff]" },
  { label: "31–60 days", color: "bg-[#1f5eff]" },
  { label: "61–90 days", color: "bg-[#f59e0b]" },
  { label: "90+ days", color: "bg-[#c2410c]" },
] as const;

const tones = {
  amber: "border-[#fde3b0] bg-[#fff7e6] text-[#a85a08]",
  blue: "border-[#cfdcff] bg-[#eef3ff] text-[#1d4ed8]",
  gray: "border-[#e2e6ed] bg-[#f1f3f6] text-[#4b5567]",
} as const;

const rows = [
  {
    name: "Account A",
    inv: "INV-3101",
    due: "Due Day 10",
    status: "31–60 days",
    tone: "amber",
    open: "3,200.00",
  },
  {
    name: "Account B",
    inv: "INV-3102",
    due: "Due Day 25",
    status: "Partially paid",
    tone: "blue",
    open: "1,250.00",
  },
  {
    name: "Account D",
    inv: "INV-3104",
    due: "Due Day 50",
    status: "In dispute",
    tone: "amber",
    open: "2,400.00",
  },
  {
    name: "Account G",
    inv: "INV-3107",
    due: "Feed stale",
    status: "Not available",
    tone: "gray",
    open: "—",
  },
] as const;

const columns =
  "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2 px-1.5 sm:grid-cols-[131px_144px_1fr_auto] sm:gap-x-0";

export default function BillingCollectionsHero() {
  return (
    <section
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} relative isolate flex w-full items-center overflow-hidden bg-[#061224] font-[family-name:var(--font-inter)] antialiased xl:min-h-[776px]`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[url('/images/acc/1.png')] bg-cover bg-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,18,36,0.94)_0%,rgba(6,18,36,0.86)_100%)] xl:bg-[linear-gradient(90deg,rgba(6,18,36,0.98)_0%,rgba(6,18,36,0.93)_28%,rgba(6,18,36,0.66)_52%,rgba(6,14,26,0.55)_72%,rgba(10,12,12,0.62)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-5 py-14 sm:px-6 xl:flex-row xl:justify-between xl:gap-7 xl:py-0 xl:pl-[23px] xl:pr-[55px]">
        {/* Left content */}
        <div className="w-full max-w-[682px] shrink-0">
          <div className="flex items-center gap-[11px] font-[family-name:var(--font-mono-jb)] text-[11.5px] font-semibold uppercase leading-none tracking-[0.17em] text-[#8fc0ff]">
            <span className="flex h-5 w-7 items-center justify-center rounded-[5px] bg-[#8faeff]/20 tracking-normal text-[#c5d8ff]">
              03
            </span>
            <span>Billing &amp; Collections</span>
          </div>

          <h2 className="mt-[17px] font-[family-name:var(--font-jakarta)] text-[36px] font-extrabold leading-[1.08] tracking-[-0.022em] text-white sm:text-[48px] lg:text-[60px]">
            <span className="block xl:whitespace-nowrap">
              See what is outstanding.
            </span>
            <span className="mt-[14px] block max-w-[540px] text-[#8fc0ff]">
              Know what needs attention.
            </span>
          </h2>

          <p className="mt-5 max-w-[620px] text-base leading-[30px] text-[#c3cede] sm:text-[18px]">
            Bring invoice status, receivables follow-up and payment context into
            a clearer finance workflow.
          </p>

          <nav
            aria-label="Billing and collections"
            className="mt-[34px] flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#"
              className="flex h-[47px] items-center justify-center gap-3 rounded-[9px] bg-[#1f5eff] px-[21px] text-[14px] font-semibold text-white transition-colors hover:bg-[#1a50dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request a demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#"
              className="flex h-[47px] items-center justify-center rounded-[9px] border border-white/25 bg-white/[0.08] px-[21px] text-[14px] font-semibold text-white transition-colors hover:bg-white/[0.14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore accounts receivable
            </a>
          </nav>

          <div className="mt-[25px] flex max-w-[484px] gap-[11px] rounded-[12px] border border-white/10 bg-white/[0.05] px-[17px] py-[15px] backdrop-blur-[2px]">
            <Info
              className="mt-[2px] h-[15px] w-[15px] shrink-0 text-[#8fc0ff]"
              aria-hidden="true"
            />
            <p className="text-[13.3px] leading-[21px] text-[#aebacd]">
              Capabilities shown here are illustrative. What is available
              depends on your plan, entity and configuration, and is confirmed
              during a demo.
            </p>
          </div>
        </div>

        {/* Receivables card */}
        <div className="w-full max-w-[652px] rounded-[22px] bg-white/[0.975] p-4 text-[#0b1628] shadow-[0_30px_70px_-12px_rgba(0,0,0,0.5)] sm:p-6 xl:min-h-[584px] xl:pb-[22px]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-[family-name:var(--font-jakarta)] text-[18px] font-bold leading-6">
                Receivables
              </h3>
              <p className="mt-0.5 text-[12.5px] leading-[18px] text-[#6b7588]">
                As of Day 60 · Example entity · USD
              </p>
            </div>
            <span className="flex h-[26px] items-center rounded-[6px] border border-[#fadc9c] bg-[#fff6dc] px-2.5 font-[family-name:var(--font-mono-jb)] text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#92600a]">
              Illustrative Interface
            </span>
          </div>

          <dl className="mt-[22px] grid grid-cols-1 gap-3 min-[480px]:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="h-[74px] rounded-[12px] border border-[#e6e9ef] px-[14px] pt-[13px]"
              >
                <dt className="text-[12px] leading-4 text-[#6b7588]">
                  {stat.label}
                </dt>
                <dd
                  className={`mt-0.5 font-[family-name:var(--font-jakarta)] text-[21px] font-bold leading-7 tracking-[-0.01em] ${stat.color}`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className="mt-[18px] flex h-3 gap-0.5 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            {segments.map((segment) => (
              <span
                key={segment.color}
                className={segment.color}
                style={{ flexGrow: segment.grow }}
              />
            ))}
          </div>

          <ul className="mt-[10px] flex flex-wrap gap-x-3 gap-y-1 text-[11.8px] leading-4 text-[#6b7588]">
            {legend.map((item) => (
              <li key={item.label} className="flex items-center gap-[5px]">
                <span
                  className={`h-[9px] w-[9px] rounded-full ${item.color}`}
                />
                {item.label}
              </li>
            ))}
          </ul>

          <div
            role="table"
            aria-label="Receivables by account"
            className="mt-[17px]"
          >
            <div
              role="row"
              className={`${columns} border-b border-[#e8ebf0] pb-[9px] font-[family-name:var(--font-mono-jb)] text-[10.5px] font-semibold uppercase leading-4 tracking-[0.1em] text-[#6b7588]`}
            >
              <span role="columnheader">Account</span>
              <span role="columnheader" className="hidden sm:block">
                Due
              </span>
              <span role="columnheader">Status</span>
              <span role="columnheader" className="text-right">
                Open
              </span>
            </div>

            {rows.map((row) => (
              <div
                role="row"
                key={row.inv}
                className={`${columns} h-[61px] items-center border-b border-[#eef0f4]`}
              >
                <div role="cell" className="min-w-0">
                  <p className="text-[13px] leading-[18px] text-[#1c2739]">
                    {row.name}
                  </p>
                  <p className="text-[11.5px] leading-4 text-[#7b8496]">
                    {row.inv}
                  </p>
                </div>
                <span
                  role="cell"
                  className="hidden text-[13px] text-[#1c2739] sm:block"
                >
                  {row.due}
                </span>
                <div role="cell">
                  <span
                    className={`inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[12px] font-semibold ${tones[row.tone]}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {row.status}
                  </span>
                </div>
                <span
                  role="cell"
                  className="pl-2 text-right text-[13px] font-bold tabular-nums"
                >
                  {row.open}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-[14px] text-[12px] leading-[19px] text-[#6b7588]">
            Synthetic accounts. Unknown values show as “—”, never as zero —
            totals exclude Account G until its data is current.
          </p>
        </div>
      </div>
    </section>
  );
}
