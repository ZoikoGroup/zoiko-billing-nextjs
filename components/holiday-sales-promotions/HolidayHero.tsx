import Image from "next/image";

import { ACCEPTANCE_DEADLINE, ButtonLink, HEADING_FONT, IMG, QUOTE_ANCHOR, SAVINGS_ANCHOR } from "./shared";

const stats = [
  { value: "30% OFF", label: "First 6 months recurring SaaS", highlight: true },
  { value: "15% Credit", label: "Pro-rata on annual prepaid" },
  { value: "14 Feb '27", label: "Approved quote acceptance" },
];

export default function HolidayHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#030820]">
      {/* Desktop: full-bleed artwork with the dashboard on the right */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src={`${IMG}/hero-new-year-dashboard.webp`}
          alt="Zoiko Billing dashboard showing recurring revenue, recent invoices and cash flow, surrounded by New Year fireworks and balloons"
          fill
          preload
          sizes="100vw"
          className="object-cover object-right"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#030820]/90 via-[#030820]/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-12 pt-12 sm:px-8 lg:min-h-[690px] lg:pb-16 lg:pt-16">
        <div className="max-w-[580px]">
          <p className="!mb-0 inline-flex rounded-full border border-[#38d5f5]/40 bg-[#0b2a44]/60 px-4 py-1.5 text-[11px] font-bold uppercase !leading-5 tracking-[0.12em] !text-[#7fe6fb] sm:text-xs">
            New Year 2027 Business Acquisition • 4–31 Jan 2027
          </p>

          <h1
            className={`!mb-0 !mt-6 !text-[40px] !font-bold !leading-[1.15] !tracking-[-0.02em] text-white sm:!text-5xl lg:!text-[52px] ${HEADING_FONT}`}
          >
            Automated Invoicing &amp; Recurring Billing{" "}
            <span className="text-[#4fd8f5]">Built for Scale.</span>
          </h1>

          <p className="!mb-0 !mt-6 text-base !leading-7 !text-[#c7d3e6] sm:text-[17px]">
            Start 2027 with verified billing workflows, automated subscription renewals, and multi-currency tax
            compliance. New eligible business customers get{" "}
            <strong className="font-bold text-white">30% off the first 6 months</strong>—or a{" "}
            <strong className="font-bold text-white">15% annual prepaid credit</strong>.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="rounded-xl border border-[#24344f] bg-[#0b1326]/80 px-4 py-3 backdrop-blur-sm">
                <dt
                  className={`font-bold ${HEADING_FONT} ${
                    stat.highlight
                      ? "bg-gradient-to-r from-[#22c6f2] to-[#3b82f6] bg-clip-text text-[28px] leading-9 text-transparent"
                      : "text-xl leading-9 text-[#4fd8f5]"
                  }`}
                >
                  {stat.value}
                </dt>
                <dd className="text-[13px] leading-5 text-[#8fa3c0]">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={QUOTE_ANCHOR}>Request Your 2027 Quote</ButtonLink>
            <ButtonLink href={SAVINGS_ANCHOR} variant="secondary">
              Calculate 6-Month Savings
            </ButtonLink>
          </div>

          <p className="!mb-0 !mt-5 text-xs !leading-5 !text-[#8193ad]">
            Annual commitment retained. Standard subscription rates apply from Month 7. Excludes merchant processing,
            tax, and payment fees. Quotes must be accepted by {ACCEPTANCE_DEADLINE}.
          </p>
        </div>
      </div>

      {/* Mobile / tablet: artwork below the copy, cropped to the dashboard */}
      <div className="relative h-64 w-full sm:h-80 lg:hidden">
        <Image
          src={`${IMG}/hero-new-year-dashboard.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[78%_center]"
        />
      </div>
    </section>
  );
}
