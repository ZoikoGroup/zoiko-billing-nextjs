"use client";

import { useId, useState } from "react";

import { BODY, CARD, CheckIcon, H2, HEADING_FONT, IMG, SAVINGS_ANCHOR, SectionBackground, Eyebrow } from "./shared";

/** Illustrative standard monthly list prices (USD) used by the estimator. */
const TIERS = [
  { id: "growth", name: "Growth", monthly: 49 },
  { id: "business", name: "Business", monthly: 119 },
  { id: "scale", name: "Scale", monthly: 249 },
] as const;

const PROMO_DISCOUNT = 0.3; // 30% off months 1–6 (monthly billing on annual term)
const PREPAID_CREDIT = 0.15; // 15% pro-rata credit on annual prepaid
const MAX_ENTITIES = 10;

type TierId = (typeof TIERS)[number]["id"];
type Commitment = "monthly" | "prepaid";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const round2 = (n: number) => Math.round(n * 100) / 100;

const included = [
  ["30% off first 6 months", "of eligible recurring Zoiko Billing software fees for new qualifying business accounts."],
  ["15% pro-rata annual credit", "on normal annual rate if you choose annual prepaid billing; second 6 months remain at standard rates."],
  ["Annual commitment retained", "so your finance team locks in predictable full-year budgeting."],
  ["Full platform access", "including automated recurring invoicing, dunning, and multi-currency tax reporting."],
];

const exclusions = [
  ["Excluded Pass-Through Costs:", "Merchant payment processing fees, gateway transaction charges, and statutory taxes are excluded from the 30% software discount."],
  ["Enterprise / High-Volume Accounts:", "Custom API volumes and multi-subsidiary deployments are sales-led with written scoped quotes."],
  ["No Stacking:", "One promotional offer per qualifying new business account; cannot be combined with other discounts or redeemed for cash."],
];

function Row({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
      <dt className="text-[#b8c5d9]">{label}</dt>
      <dd className={`text-right font-semibold ${accent ? "text-[#38d5f5]" : "text-white"}`}>{value}</dd>
    </div>
  );
}

export default function SavingsEstimator() {
  const [tierId, setTierId] = useState<TierId>("business");
  const [commitment, setCommitment] = useState<Commitment>("monthly");
  const [entities, setEntities] = useState(1);
  const sliderId = useId();

  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[1];
  const standardYear = round2(tier.monthly * 12);
  const promoMonthly = round2(tier.monthly * (1 - PROMO_DISCOUNT));
  const firstYear =
    commitment === "monthly" ? round2(promoMonthly * 6 + tier.monthly * 6) : round2(standardYear * (1 - PREPAID_CREDIT));
  const saving = round2(standardYear - firstYear);
  const extraEntities = entities - 1;

  return (
    <section
      id={SAVINGS_ANCHOR.slice(1)}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#03081c] py-20 lg:py-24"
    >
      <SectionBackground src={`${IMG}/bg-savings-light-burst.webp`} />
      <div aria-hidden className="absolute inset-0 bg-[#03081c]/45" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex max-w-[740px] flex-col gap-4">
          <Eyebrow>Transparent Commercial Math</Eyebrow>
          <h2 className={H2}>Estimate Your New Year 2027 Billing Savings</h2>
          <p className="!mb-0 text-base !leading-7 !text-[#dbe4f2]">
            Model your 6-month promotional discount (30% off eligible recurring software fees) alongside your Month
            7–12 standard renewal rate.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Calculator */}
          <div className={`${CARD} border-[#1f4a73] p-6 sm:p-8`}>
            <fieldset>
              <legend className="text-sm font-semibold text-[#dbe4f2]">1. Select Eligible Plan Tier (Illustrative)</legend>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {TIERS.map((t) => {
                  const active = t.id === tierId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTierId(t.id)}
                      className={`rounded-lg border px-3 py-3 text-left transition ${
                        active
                          ? "border-[#38d5f5] bg-[#0e3150] shadow-[0_0_0_1px_rgba(56,213,245,0.35)]"
                          : "border-[#26344d] bg-[#070d1c] hover:border-[#38d5f5]/50"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-white">{t.name}</span>
                      <span className="block text-xs text-[#8fa3c0]">${t.monthly} / mo std</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-[#dbe4f2]">2. Commitment Structure (12-Month Term)</legend>
              <div className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-[#26344d] bg-[#070d1c] p-1">
                {(
                  [
                    ["monthly", "Annual Contract • Monthly Billing (30% Off First 6 Mo)"],
                    ["prepaid", "Annual Prepaid (15% Pro-Rata Annual Credit)"],
                  ] as const
                ).map(([value, label]) => {
                  const active = commitment === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCommitment(value)}
                      className={`rounded-md px-2 py-2 text-xs font-semibold leading-4 transition sm:text-[13px] ${
                        active ? "bg-[#1aa7f2] text-white" : "text-[#8fa3c0] hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={sliderId} className="text-sm font-semibold text-[#dbe4f2]">
                  Additional Billing Entities / Workspaces
                </label>
                <span className="text-right text-sm font-semibold text-[#38d5f5]">
                  {entities} {entities === 1 ? "Entity ($0 add-on)" : "Entities (add-on quoted)"}
                </span>
              </div>
              <input
                id={sliderId}
                type="range"
                min={1}
                max={MAX_ENTITIES}
                step={1}
                value={entities}
                onChange={(e) => setEntities(Number(e.target.value))}
                className="mt-4 w-full cursor-pointer accent-[#38d5f5]"
              />
            </div>

            <div className="mt-6 rounded-xl border border-[#1f2c44] bg-[#050a17] p-5" aria-live="polite">
              <dl>
                <Row label="Standard Monthly Software Fee:" value={`${usd.format(tier.monthly)} / mo`} />
                {commitment === "monthly" ? (
                  <>
                    <Row label="Months 1–6 Promotional Rate (30% Off):" value={`${usd.format(promoMonthly)} / mo`} accent />
                    <Row label="Months 7–12 Standard Rate:" value={`${usd.format(tier.monthly)} / mo`} />
                  </>
                ) : (
                  <>
                    <Row label="Standard Annual Fee:" value={usd.format(standardYear)} />
                    <Row
                      label="15% Pro-Rata Annual Credit:"
                      value={`−${usd.format(round2(standardYear * PREPAID_CREDIT))}`}
                      accent
                    />
                  </>
                )}
              </dl>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-t border-[#1f2c44] pt-4">
                <div>
                  <p className="!mb-0 text-sm font-semibold !leading-5 !text-white">Estimated First-Year Software Total</p>
                  <p className="!mb-0 text-xs !leading-5 !text-[#34d399]">
                    You save {usd.format(saving)} vs. standard 12-month rate
                  </p>
                </div>
                <p className={`!mb-0 text-3xl font-bold !leading-none !text-white ${HEADING_FONT}`}>{usd.format(firstYear)}</p>
              </div>
              {extraEntities > 0 && (
                <p className="!mb-0 !mt-3 text-xs !leading-5 !text-[#8fa3c0]">
                  {extraEntities} additional {extraEntities === 1 ? "entity is" : "entities are"} priced in your written
                  quote and not included in this estimate.
                </p>
              )}
            </div>
          </div>

          {/* Included + exclusions */}
          <div className="flex flex-col gap-6">
            <div className={`${CARD} p-6`}>
              <h3 className={`text-lg font-semibold text-white ${HEADING_FONT}`}>What&apos;s Included in This Promotion</h3>
              <ul className="mt-4 space-y-3">
                {included.map(([lead, rest]) => (
                  <li key={lead} className="flex gap-3 text-sm leading-6 text-[#b8c5d9]">
                    <CheckIcon className="mt-1 text-[#38d5f5]" />
                    <span>
                      <strong className="font-semibold text-white">{lead}</strong> {rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${CARD} p-6`}>
              <h3 className={`text-lg font-semibold text-white ${HEADING_FONT}`}>Clear Exclusions &amp; Commercial Disclosures</h3>
              <ul className="mt-4 space-y-3">
                {exclusions.map(([lead, rest]) => (
                  <li key={lead} className="flex gap-3 text-sm leading-6 text-[#b8c5d9]">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#f5b942]" />
                    <span>
                      <strong className="font-semibold text-white">{lead}</strong> {rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className={`${BODY} text-xs`}>
              Illustrative USD pricing. Your written quote confirms the final commercial terms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
