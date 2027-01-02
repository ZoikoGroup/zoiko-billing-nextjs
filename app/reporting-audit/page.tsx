import type { Metadata } from "next";

import {
  ReportingBody,
  ReportingCta,
  ReportingHero,
} from "@/components/reporting-audit";
import styles from "@/components/reporting-audit/reporting-audit.module.css";
import { inter, jetBrainsMono, plusJakartaSans } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Reporting & Audit | Zoiko Billing",
  description:
    "Explore how billing, collections, recurring revenue and review activity can be organized for finance teams.",
};

export default function Page() {
  return (
    <div
      className={`${inter.className} ${plusJakartaSans.variable} ${jetBrainsMono.variable} ${styles.page}`}
    >
      <ReportingHero />
      <ReportingBody />
      <ReportingCta />
    </div>
  );
}
