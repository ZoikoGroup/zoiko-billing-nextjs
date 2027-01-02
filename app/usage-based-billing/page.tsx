import type { Metadata } from "next";

import {
  AdjustmentsExceptions,
  ControlsPermissions,
  EventIntegrity,
  HeroSection,
  IntegrationReadiness,
  RatingRules,
  ReconciliationHandoff,
  UsageCta,
  UsageFAQ,
  UsageModels,
  WorkflowStages,
} from "@/components/usage-based-billing";
import styles from "@/components/usage-based-billing/usage-based-billing.module.css";
import { inter, jetBrainsMono, plusJakartaSans } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Usage-Based Billing | Zoiko Billing",
  description:
    "Explore a proposed workflow for capturing, validating, rating and reconciling usage — with every charge traceable back to the events behind it.",
};

export default function Page() {
  return (
    <div
      className={`${inter.className} ${plusJakartaSans.variable} ${jetBrainsMono.variable} ${styles.page}`}
    >
      <HeroSection />
      <WorkflowStages />
      <UsageModels />
      <EventIntegrity />
      <RatingRules />
      <AdjustmentsExceptions />
      <ReconciliationHandoff />
      <ControlsPermissions />
      <IntegrationReadiness />
      <UsageFAQ />
      <UsageCta />
    </div>
  );
}
