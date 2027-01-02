import {
  BillingCollectionsHero,
  ReceivablesSections,
  ReceivablesDetails,
  ReceivablesResources,
  AccountsFaqAndCta,
} from "@/components/accounts-receivable-software";

export default function AccountsRecievableSoftwarePage() {
  return (
    <main>
      <BillingCollectionsHero />
      <ReceivablesSections />
      <ReceivablesDetails />
      <ReceivablesResources />
      <AccountsFaqAndCta />
    </main>
  );
}
