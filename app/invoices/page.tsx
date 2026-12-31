import type { Metadata } from "next";

import {
  Availability,
  CapabilityOverview,
  DocumentAnatomy,
  Governance,
  InvoiceLifecycle,
  InvoicesCta,
  InvoicesFAQ,
  InvoicesHero,
  MoreInProduct,
  ProductProof,
} from "@/components/invoices";
import styles from "@/components/invoices/invoices.module.css";
import { inter, jetBrainsMono, plusJakartaSans } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Invoices | Zoiko Billing",
  description:
    "Manage invoice preparation, approval, issue, delivery and governed corrections with traceable history.",
};

export default function Page() {
  return (
    <div
      className={`${inter.className} ${plusJakartaSans.variable} ${jetBrainsMono.variable} ${styles.page}`}
    >
      <InvoicesHero />
      <CapabilityOverview />
      <InvoiceLifecycle />
      <DocumentAnatomy />
      <Governance />
      <ProductProof />
      <Availability />
      <InvoicesFAQ />
      <MoreInProduct />
      <InvoicesCta />
    </div>
  );
}
