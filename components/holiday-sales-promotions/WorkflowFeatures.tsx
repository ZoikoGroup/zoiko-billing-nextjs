import { ArrowLeftRight, Boxes, Diamond, RefreshCw, Zap, type LucideIcon } from "lucide-react";

import { BODY, CARD, HEADING_FONT, IMG, SectionBackground, SectionHeader } from "./shared";

type Feature = { icon: LucideIcon; title: string; body: string; tags?: string[] };

const primary: Feature[] = [
  {
    icon: RefreshCw,
    title: "Recurring Subscriptions & Pro-Rata Schedules",
    body: "Automate monthly, quarterly, and annual billing cycles with built-in proration, mid-term upgrades, automated renewal notices, and transparent contract terms.",
    tags: ["Pro-Rata Credits", "Annual Commitments", "Automated Dunning"],
  },
  {
    icon: Diamond,
    title: "Multi-Currency Invoicing & Tax Calculation",
    body: "Issue compliant GBP and USD invoices with automated VAT and regional sales tax breakdowns, itemized pass-through fee tracking, and audit-ready ledgers.",
    tags: ["UK VAT Ready", "US Sales Tax", "Audit Logs"],
  },
];

const secondary: Feature[] = [
  {
    icon: Zap,
    title: "Smart Payment Collection",
    body: "Accept ACH, Bacs Direct Debit, cards, and wire transfers with automated reconciliation and real-time payout status.",
  },
  {
    icon: Boxes,
    title: "Quotes-to-Cash Approval",
    body: "Convert scoped B2B proposals directly into locked billing schedules with zero manual re-entry for finance or sales ops.",
  },
  {
    icon: ArrowLeftRight,
    title: "Zoiko Suite Connected",
    body: "Pair seamlessly with ZoikoTime, Zoiko Payroll, and Zoiko HR to turn billable hours and project milestones straight into invoices.",
  },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <article className={`${CARD} flex h-full flex-col p-6 sm:p-7`}>
      <span className="flex size-10 items-center justify-center rounded-lg border border-[#38d5f5]/30 bg-[#0e2a45] text-[#4fd8f5]">
        <Icon className="size-4" aria-hidden />
      </span>
      <h3 className={`mt-6 text-lg font-semibold leading-snug text-white ${HEADING_FONT}`}>{feature.title}</h3>
      <p className={`${BODY} mt-3 text-sm`}>{feature.body}</p>
      {feature.tags && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {feature.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-[#1a2740] px-2.5 py-1 text-[11px] font-semibold text-[#c9d5e7]">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function WorkflowFeatures() {
  return (
    <section className="relative w-full overflow-hidden bg-[#020611] py-20 lg:py-24">
      <SectionBackground src={`${IMG}/bg-features-neon-arcs.webp`} />
      <div aria-hidden className="absolute inset-0 bg-[#020611]/35" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Verified Billing Workflows"
          title="Engineered for Finance Teams Who Outgrew Basic Invoicing"
          intro="Compete on operational clarity and full-year predictability—not temporary gimmicks. Every plan runs on Zoiko Billing's live commercial engine."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {primary.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {secondary.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
