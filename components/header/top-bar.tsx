"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  Activity,
  Check,
  ChevronDown,
  CircleHelp,
  Globe,
  MessageSquare,
} from "lucide-react";

import { CONTACT_SALES_URL } from "./navigation-data";
import styles from "./header.module.css";

const CURRENCIES = [
  { code: "USD", label: "USD ($)" },
  { code: "GBP", label: "GBP (£)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "INR", label: "INR (₹)" },
  { code: "AUD", label: "AUD (A$)" },
];

/* The chosen display currency is a per-browser preference. */
const CURRENCY_KEY = "zoiko-display-currency";
const listeners = new Set<() => void>();
let currentCurrency: string | null = null;

function readCurrency() {
  if (currentCurrency === null) {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(CURRENCY_KEY);
    } catch {
      // Storage can be blocked; fall back to the default.
    }
    currentCurrency = CURRENCIES.some((c) => c.code === stored)
      ? (stored as string)
      : "USD";
  }
  return currentCurrency;
}

function saveCurrency(code: string) {
  currentCurrency = code;
  try {
    window.localStorage.setItem(CURRENCY_KEY, code);
  } catch {
    // The choice still applies until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

function subscribeCurrency(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function Popover({
  id,
  label,
  title,
  icon,
  ariaLabel,
  children,
}: {
  id: string;
  label: string;
  title: string;
  icon?: ReactNode;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={styles.popoverRoot}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.topTrigger}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={ariaLabel}
        onClick={() => setOpen((value) => !value)}
      >
        {icon}
        {label}
        <ChevronDown className={styles.chevron} aria-hidden="true" />
      </button>

      {open && (
        <div
          id={id}
          className={styles.popover}
          role="group"
          aria-label={title}
          onClick={(event) => {
            // Choosing any link or option closes the popover.
            if (!(event.target as Element).closest("a, button")) return;
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div className={styles.popoverTitle}>{title}</div>
          {children}
        </div>
      )}
    </div>
  );
}

export default function TopBar() {
  const currency = useSyncExternalStore(
    subscribeCurrency,
    readCurrency,
    () => "USD",
  );
  const currencyLabel =
    CURRENCIES.find((c) => c.code === currency)?.label ?? "USD ($)";

  return (
    <div className={styles.topBar}>
      <div className={styles.topBarInner}>
        <div className={styles.tagline}>
          <Globe size={15} color="#22b8d6" aria-hidden="true" />
          <span>Global Billing &amp; Invoicing Platform</span>
        </div>

        <div className={styles.utilities}>
          <Popover id="support-popover" label="Support" title="Support">
            <Link
              href="/help-center"
              className={styles.popoverItem}
            >
              <CircleHelp size={17} aria-hidden="true" />
              Help center
            </Link>
            <Link
              href="/contact-support"
              className={styles.popoverItem}
            >
              <MessageSquare size={17} aria-hidden="true" />
              Contact support
            </Link>
            <div className={`${styles.popoverItem} ${styles.gated}`}>
              <Activity size={17} aria-hidden="true" />
              System status
              <span className={styles.popoverBadge}>Not yet published</span>
            </div>
            <p className={styles.popoverNote}>
              Support hours will be shown once verified.
            </p>
          </Popover>

          <Link href={CONTACT_SALES_URL} className={styles.topLink}>
            Contact Sales
          </Link>

          <Popover
            id="language-popover"
            label="English (US)"
            title="Language / region"
            ariaLabel="Language and region: English (US)"
            icon={<Globe size={14} aria-hidden="true" />}
          >
            <button
              type="button"
              className={styles.popoverItem}
              aria-pressed="true"
            >
              English (US)
              <Check size={17} aria-hidden="true" />
            </button>
            <p className={styles.popoverNote}>
              More languages appear only when localized content exists.
              Language does not change tax residence.
            </p>
          </Popover>

          <Popover
            id="currency-popover"
            label={currencyLabel}
            title="Display currency"
            ariaLabel={`Display currency: ${currencyLabel}`}
          >
            {CURRENCIES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={styles.popoverItem}
                aria-pressed={item.code === currency}
                onClick={() => saveCurrency(item.code)}
              >
                {item.label}
                {item.code === currency && (
                  <Check size={17} aria-hidden="true" />
                )}
              </button>
            ))}
            <p className={styles.popoverNote}>
              Display-only estimates. Actual checkout currency is confirmed
              separately; nothing is converted silently.
            </p>
          </Popover>
        </div>
      </div>
    </div>
  );
}
