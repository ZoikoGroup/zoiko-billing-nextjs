import type { ReactNode } from "react";

import styles from "./payments.module.css";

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

/** Small square-cornered label without a dot. */
export function Tag({
  tone = "blue",
  children,
}: {
  tone?: "blue" | "violet" | "teal" | "plain";
  children: ReactNode;
}) {
  return <span className={`${styles.tag} ${styles[`tag-${tone}`]}`}>{children}</span>;
}

export function DemoTag({ children = "Synthetic" }: { children?: ReactNode }) {
  return <span className={styles.demoTag}>{children}</span>;
}

export function Pending({ children = "Pending approval" }: { children?: ReactNode }) {
  return <span className={styles.pending}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  split = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  /** Places the text to the right of the title on wide screens. */
  split?: boolean;
}) {
  return (
    <div className={split ? styles.headingSplit : undefined}>
      <div>
        <div className={styles.eyebrow}>{eyebrow}</div>
        <h2 className={styles.h2}>{title}</h2>
      </div>
      {text && <p className={styles.lead}>{text}</p>}
    </div>
  );
}
