import Link from "next/link";

import {
  ACCEPTANCE_DEADLINE,
  BUTTON_PRIMARY,
  BUTTON_SECONDARY,
  CheckIcon,
  HEADING_FONT,
  IMG,
  QUOTES_CLOSE,
  QUOTE_ANCHOR,
  SectionBackground,
} from "./shared";

type Plan = {
  name: string;
  audience: string;
  standard: string;
  price: string;
  priceNote: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Growth",
    audience: "For small B2B teams automating monthly invoices",
    standard: "Standard $49/mo",
    price: "$34.30",
    priceNote: "/mo (Mo 1–6)",
    features: [
      "Up to 250 active recurring clients",
      "Automated VAT & sales tax calculation",
      "Branded client payment portal",
      "Standard email & chat support",
    ],
    cta: "Select Growth",
  },
  {
    name: "Business",
    audience: "For scaling SaaS, agencies & service firms",
    standard: "Standard $119/mo",
    price: "$83.30",
    priceNote: "/mo (Mo 1–6)",
    features: [
      "Unlimited recurring invoices & schedules",
      "Automated pro-rata upgrades & credits",
      "Smart dunning & failed-payment recovery",
      "ZoikoTime & Zoiko Payroll sync",
    ],
    cta: "Select Business",
    featured: true,
  },
  {
    name: "Enterprise",
    audience: "For multi-entity & custom API billing",
    standard: "Sales-Led Scope",
    price: "Custom",
    priceNote: "30% off 6 mo",
    features: [
      "Multi-currency entity consolidation",
      "Custom webhook & ERP integrations",
      "Dedicated onboarding & SLA support",
      "Tailored annual prepaid credit terms",
    ],
    cta: "Request Scope",
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-6 ${
        plan.featured
          ? "border-[#38d5f5] bg-gradient-to-b from-[#0f2440] to-[#081325] shadow-[0_0_30px_rgba(56,213,245,0.18)]"
          : "border-[#1f2c44] bg-[#060c1b]/90"
      }`}
    >
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#38d5f5] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#04111f]">
          Most Popular • B2B
        </span>
      )}
      <h3 className={`text-lg font-semibold text-white ${HEADING_FONT}`}>{plan.name}</h3>
      <p className="!mb-0 !mt-2 min-h-10 text-[13px] !leading-5 !text-[#8fa3c0]">{plan.audience}</p>
      <p className="!mb-0 !mt-5 text-xs !leading-4 !text-[#5f7190] line-through">{plan.standard}</p>
      <p className="!mb-0 !mt-1 flex items-baseline gap-2 !text-white">
        <span className={`text-[28px] font-bold leading-10 ${HEADING_FONT}`}>{plan.price}</span>
        <span className="text-xs font-semibold text-[#8fa3c0]">{plan.priceNote}</span>
      </p>
      <ul className="mt-5 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2 text-[13px] leading-5 text-[#c2cee0]">
            <CheckIcon className="mt-0.5 text-[#38d5f5]" />
            {feature}
          </li>
        ))}
      </ul>
      <Link href={QUOTE_ANCHOR} className={`${plan.featured ? BUTTON_PRIMARY : BUTTON_SECONDARY} mt-6 w-full !min-h-11`}>
        {plan.cta}
      </Link>
    </article>
  );
}

export default function PromoPricing() {
  return (
    <section className="relative w-full overflow-hidden bg-[#020814] py-20 lg:py-24">
      <SectionBackground src={`${IMG}/bg-pricing-light-tunnel.webp`} />
      <div aria-hidden className="absolute inset-0 bg-[#020814]/30" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-8 rounded-3xl border border-[#1d3a63]/80 bg-[#081227]/85 p-5 shadow-[0_30px_70px_rgba(2,6,20,0.55)] backdrop-blur-md sm:p-8 lg:grid-cols-[minmax(0,320px)_1fr]">
          {/* Offer summary */}
          <div className="flex flex-col rounded-2xl border border-[#1f4a73] bg-gradient-to-b from-[#0f2a4a] to-[#0a1a33] p-6 sm:p-7">
            <p className="!mb-0 text-xs font-bold uppercase !leading-5 tracking-[0.12em] !text-[#38d5f5]">
              New Year 2027 B2B Offer
            </p>
            <p className={`!mb-0 !mt-3 text-5xl font-bold !leading-none !text-[#38d5f5] ${HEADING_FONT}`}>30% OFF</p>
            <p className="!mb-0 !mt-4 self-start rounded-md border border-[#f5b942]/50 bg-[#f5b942]/15 px-3 py-1.5 text-xs font-bold !leading-4 !text-[#f5c451]">
              First 6 Months • 15% Annual Prepaid Credit
            </p>
            <p className="!mb-0 !mt-5 text-[15px] !leading-6 !text-[#dbe4f2]">
              Lock in 6 full months of discounted recurring billing software fees when your quote is issued by{" "}
              <strong className="text-white">{QUOTES_CLOSE}</strong> and accepted by{" "}
              <strong className="text-white">{ACCEPTANCE_DEADLINE}</strong>.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#2a4266] pt-5 lg:mt-auto">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8fa3c0]">Quotes Close</dt>
                <dd className="mt-1 text-sm font-semibold text-white">{QUOTES_CLOSE}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8fa3c0]">Acceptance Deadline</dt>
                <dd className="mt-1 text-sm font-semibold text-white">{ACCEPTANCE_DEADLINE}</dd>
              </div>
            </dl>
            <Link href={QUOTE_ANCHOR} className={`${BUTTON_PRIMARY} mt-6 w-full`}>
              Lock In 2027 Offer
            </Link>
          </div>

          {/* Plans */}
          <div>
            <h2
              className={`!mb-0 !text-2xl !font-bold !leading-tight !tracking-[-0.01em] text-white sm:!text-[28px] ${HEADING_FONT}`}
            >
              Simple plans. Verified recurring billing.
            </h2>
            <p className="!mb-0 !mt-2 text-sm !leading-6 !text-[#a3b4cf]">
              Annual commitment retained on all promotional tiers. Standard rates resume in Month 7.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {plans.map((plan) => (
                <PlanCard key={plan.name} plan={plan} />
              ))}
            </div>
          </div>
        </div>

        <p className="!mx-auto !mb-0 !mt-8 max-w-[1120px] text-center text-xs !leading-5 !text-[#8193ad]">
          *Illustrative subscription pricing shown in USD; UK GBP equivalents confirmed at checkout/quote. Promotional
          discount applies to eligible recurring software fees for the first 6 months of a 12-month commitment.
          Standard monthly rate applies from Month 7. Merchant processing, payment gateway fees, and applicable taxes
          are excluded. Visit{" "}
          <Link href="/pricing-and-plans" className="font-semibold text-[#c9d5e7] underline-offset-2 hover:underline">
            zoikobilling.com/pricing-and-plans
          </Link>{" "}
          for full terms.
        </p>
      </div>
    </section>
  );
}
