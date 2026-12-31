import type { ReactNode } from "react";

import styles from "./invoices.module.css";

export type Tone = "green" | "blue" | "amber" | "red" | "gray";

/** Status pill with a leading dot. */
export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`${styles.status} ${styles[tone]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </span>
  );
}

/** Small note pill without a dot. */
export function Note({
  tone = "gray",
  children,
}: {
  tone?: "amber" | "gray";
  children: ReactNode;
}) {
  return (
    <span
      className={`${styles.note} ${tone === "amber" ? styles.noteAmber : styles.noteGray}`}
    >
      {children}
    </span>
  );
}

export function DemoTag({ children = "Demonstration data" }: { children?: ReactNode }) {
  return <span className={styles.demoTag}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  centered?: boolean;
}) {
  return (
    <div className={`${styles.heading} ${centered ? styles.headingCentered : ""}`}>
      <div className={styles.eyebrow}>{eyebrow}</div>
      <h2 className={styles.h2}>{title}</h2>
      <p className={styles.lead}>{text}</p>
    </div>
  );
}
