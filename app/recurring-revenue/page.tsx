import {
  RecurringRevenueHero,
  SubscriptionLifecycle,
  SubscriptionCapabilities,
  SubscriptionWorkflow,
  ControlsGuardrails,
  Handoff,
  SubscriptionsFaq,
  SubscriptionScenarios,
} from "@/components/recurring-revenue";

export default function RecurringRevenuePage() {
  return (
    <main>
      <RecurringRevenueHero />
      <SubscriptionLifecycle />
      <SubscriptionCapabilities />
      <SubscriptionWorkflow />
      <ControlsGuardrails />
      <Handoff />
      <SubscriptionsFaq />
      <SubscriptionScenarios />
    </main>
  );
}
