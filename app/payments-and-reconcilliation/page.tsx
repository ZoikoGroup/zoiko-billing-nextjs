import type { Metadata } from "next";

import {
  ControlsAudit,
  ExceptionQueue,
  IntegrationHandoffs,
  MatchEvidence,
  OutcomeStates,
  PaymentsCta,
  PaymentsHero,
  PaymentsInProduct,
  PaymentsQuestions,
  PreciseLanguage,
  ReconciliationSteps,
  UseCases,
} from "@/components/payments-and-reconcilliation";
import styles from "@/components/payments-and-reconcilliation/payments.module.css";
import { inter, jetBrainsMono, plusJakartaSans } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Payments & Reconciliation | Zoiko Billing",
  description:
    "Track payment outcomes against invoices, identify unmatched receipts, and keep exceptions visible in one controlled billing workflow.",
};

export default function Page() {
  return (
    <div
      className={`${inter.className} ${plusJakartaSans.variable} ${jetBrainsMono.variable} ${styles.page}`}
    >
      <PaymentsHero />
      <PreciseLanguage />
      <ReconciliationSteps />
      <OutcomeStates />
      <ExceptionQueue />
      <ControlsAudit />
      <IntegrationHandoffs />
      <UseCases />
      <PaymentsQuestions />
      <PaymentsInProduct />
      <PaymentsCta />
      <MatchEvidence />
    </div>
  );
}
