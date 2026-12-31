"use client";

import {
  Check,
  Clock,
  LoaderCircle,
  Lock,
  TriangleAlert,
  Unplug,
  type LucideIcon,
} from "lucide-react";

import { DemoTag, type Tone } from "./shared";
import { useTabs } from "./useTabs";
import styles from "./payments.module.css";

const states: {
  name: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  text: string;
  next: string;
}[] = [
  {
    name: "Current",
    icon: Check,
    tone: "green",
    title: "Provider feed current",
    text: "Last updated 09:42 (example) · Source: connected provider (example).",
    next: "No action needed.",
  },
  {
    name: "Loading",
    icon: LoaderCircle,
    tone: "blue",
    title: "Loading payment outcomes",
    text: "Checking the connected provider (example). No outcome is shown yet.",
    next: "Wait for loading to finish.",
  },
  {
    name: "Stale data",
    icon: TriangleAlert,
    tone: "amber",
    title: "Data may be out of date",
    text: "Last updated yesterday 17:05 (example) · Source: connected provider (example).",
    next: "Refresh before relying on these outcomes.",
  },
  {
    name: "Unavailable",
    icon: Unplug,
    tone: "red",
    title: "Provider feed unavailable",
    text: "The connected provider (example) cannot be reached. Outcomes are unknown, not failed.",
    next: "Check the connection, then try again.",
  },
  {
    name: "Permission denied",
    icon: Lock,
    tone: "gray",
    title: "You do not have access",
    text: "Your role does not include payment outcomes for this entity (example).",
    next: "Ask an administrator for access.",
  },
  {
    name: "Timeout",
    icon: Clock,
    tone: "amber",
    title: "The request timed out",
    text: "No response from the connected provider (example). The outcome is not confirmed.",
    next: "Try again. Do not assume the payment failed or succeeded.",
  },
];

export default function DataStates() {
  const { active, tabProps, panelProps } = useTabs(states.length);
  const { icon: Icon, tone, title, text, next } = states[active];

  return (
    <div className={styles.dataStates}>
      <div className={styles.dataStatesIntro}>
        <div className={`${styles.eyebrow} ${styles.eyebrowQuiet}`}>Data states</div>
        <h3>A broken connection never looks like success.</h3>
        <p className={styles.small}>
          Choose a state to see how it is shown. Each one carries a label, a source or
          time where it applies, and a next action.
        </p>
        <div role="tablist" aria-label="Data states" className={styles.dataTabs}>
          {states.map(({ name }, index) => (
            <button key={name} {...tabProps(index)} className={styles.dataTab}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.dataStatesDemo}>
        <div {...panelProps} className={styles.dataWindow}>
          <div className={styles.dataWindowBar}>
            <span className={styles.windowDots} aria-hidden="true" />
            <b>Payment outcomes · example entity</b>
            <DemoTag>Demonstration</DemoTag>
          </div>
          <div className={styles.dataWindowBody}>
            <span className={`${styles.icon} ${styles[tone]}`}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <div>
              <h4 className={styles.h4}>{title}</h4>
              <p className={styles.small}>{text}</p>
            </div>
            <p className={styles.dataNext}>
              <b>Next action:</b> {next}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
