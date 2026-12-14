import type { Metadata } from "next";

import { inter, plusJakartaSans } from "@/styles/fonts";

import {
  ActivationSchedule,
  HolidayHero,
  PromoPricing,
  QuoteRequestForm,
  SavingsEstimator,
  ValueComparison,
  WorkflowFeatures,
} from "@/components/holiday-sales-promotions";

export const metadata: Metadata = {
  title: "New Year 2027 Offer: 30% Off Recurring Billing | Zoiko Billing",
  description:
    "Start 2027 with automated invoicing and recurring billing. New eligible business customers get 30% off the first 6 months or a 15% annual prepaid credit. Quotes by 31 Jan 2027.",
};

export default function HolidaySalesPromotionsPage() {
  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} w-full overflow-x-hidden bg-[#030820] text-white font-[family-name:var(--font-inter)] antialiased`}
    >
      <HolidayHero />
      <WorkflowFeatures />
      <SavingsEstimator />
      <ValueComparison />
      <PromoPricing />
      <ActivationSchedule />
      <QuoteRequestForm />
    </div>
  );
}
