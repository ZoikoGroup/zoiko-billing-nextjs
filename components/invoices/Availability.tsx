import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CircleDollarSign,
  Info,
  Layers2,
  Plug,
  Scale,
  Settings,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "./shared";
import styles from "./invoices.module.css";

const conditions: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Layers2, title: "Plan", text: "Some features are included only in certain plans." },
  { icon: Building2, title: "Entity", text: "Issuers, numbering and settings can differ by entity." },
  { icon: CircleDollarSign, title: "Currency", text: "Supported invoice currencies vary." },
  { icon: Plug, title: "Provider", text: "Delivery and payment options depend on connected providers." },
  { icon: Scale, title: "Jurisdiction", text: "Tax and e-invoicing rules differ by country." },
  { icon: Settings, title: "Configuration", text: "Approval and numbering follow your setup." },
];

export default function Availability() {
  return (
    <section className={`${styles.section} ${styles.fade}`}>
      <div className={`${styles.container} ${styles.availabilityGrid}`}>
        <div className={styles.availabilityVisual}>
          <Image
            src="/images/invoices/global-markets-night.webp"
            alt="City lights across several countries seen from space at night"
            width={579}
            height={419}
            className={styles.availabilityImage}
          />
          <p className={styles.availabilityNote}>
            <Info size={18} aria-hidden="true" />
            <span>
              Capabilities on this page are subject to the conditions{" "}
              <span className={styles.wideOnly}>on the right</span>
              <span className={styles.stackedOnly}>below</span>.
            </span>
          </p>
        </div>

        <div>
          <SectionHeading
            eyebrow="Availability"
            title={
              <>
                What you get depends <br className={styles.wideBreak} />
                on how you are set up.
              </>
            }
            text="Invoice features vary by these conditions. Pricing and Global Billing give the definitive picture for your account."
          />
          <div className={styles.conditions}>
            {conditions.map(({ icon: Icon, title, text }) => (
              <article key={title} className={styles.condition}>
                <span className={`${styles.icon} ${styles.iconSmall}`}>
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className={styles.h4}>{title}</h3>
                <p className={styles.small}>{text}</p>
              </article>
            ))}
          </div>
          <div className={styles.actions}>
            <Link href="/pricing" className={`${styles.button} ${styles.primary}`}>
              View pricing
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/global-billing-header"
              className={`${styles.button} ${styles.secondary}`}
            >
              Explore Global Billing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
