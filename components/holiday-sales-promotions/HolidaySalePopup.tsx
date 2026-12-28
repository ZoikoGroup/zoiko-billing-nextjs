"use client";

import { inter, plusJakartaSans } from "@/styles/fonts";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ACCEPTANCE_DEADLINE, HEADING_FONT, IMG, QUOTES_CLOSE } from "./shared";

const OFFER_HREF = "/holiday-sales-promotions";
const OPEN_DELAY_MS = 1000;
const CLOSE_ANIMATION_MS = 220;
/** Stop showing the popup once quotes close (end of 31 Jan 2027). */
const POPUP_END = Date.parse("2027-02-01T00:00:00Z");

const highlights = [
  { value: "30% OFF", label: "First 6 months of recurring SaaS" },
  { value: "15% Credit", label: "Pro-rata on annual prepaid plans" },
];

/**
 * Holiday Sale popup for the home page.
 *
 * Shown on EVERY visit to "/": on each full page load / refresh, and every time the
 * user navigates back to the home page client-side. Closing it is never remembered
 * (no cookie / storage), so it comes back on the next visit.
 */
export default function HolidaySalePopup() {
  const pathname = usePathname();
  const [visit, setVisit] = useState(0);
  const [lastPath, setLastPath] = useState<string | null>(null);

  // Count each arrival on the home page so the dialog remounts with fresh state
  // (React's "adjust state when a prop changes" pattern; no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (pathname === "/") setVisit((v) => v + 1);
  }

  if (pathname !== "/" || visit === 0) return null;
  return <HolidaySaleDialog key={visit} />;
}

function HolidaySaleDialog() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  // Open after a short delay on every mount (i.e. every home page visit) while the campaign runs.
  useEffect(() => {
    if (Date.now() >= POPUP_END) return;
    const id = window.setTimeout(() => {
      previousFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      previousFocus.current?.focus?.();
    }, CLOSE_ANIMATION_MS);
  }, []);

  // Escape to close, focus trap, and body scroll lock while open (released on unmount too).
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable} fixed inset-0 z-[2147483100] flex items-center justify-center overflow-y-auto p-4 font-[family-name:var(--font-inter)] sm:p-6 ${
        closing ? "bf-popup-out" : ""
      }`}
    >
      {/* Backdrop */}
      <div aria-hidden onClick={close} className="bf-popup-backdrop absolute inset-0 bg-[#010814]/80 backdrop-blur-sm" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-popup-title"
        aria-describedby="holiday-popup-desc"
        className="bf-popup-panel relative my-auto grid w-full max-w-[860px] overflow-hidden rounded-2xl bg-[#030820] text-white shadow-[0_40px_90px_rgba(0,0,0,0.6)] outline outline-1 outline-offset-[-1px] outline-[#1d3a63] md:grid-cols-[1fr_1.05fr]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close Holiday Sale offer"
          className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-[#010814]/70 text-white ring-1 ring-white/20 transition hover:rotate-90 hover:bg-[#38d5f5] hover:text-[#030820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38d5f5]"
        >
          <X aria-hidden className="size-5" />
        </button>

        {/* Visual side */}
        <div className="relative h-44 overflow-hidden bg-[#030820] sm:h-56 md:h-auto md:min-h-[500px]">
          <Image
            src={`${IMG}/hero-new-year-dashboard.webp`}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 420px"
            className="bf-popup-zoom object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030820] via-[#030820]/30 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#030820]/20 md:to-[#030820]" />

          {/* Spinning 30% badge */}
          <div className="absolute bottom-4 right-4 md:bottom-8 md:left-8 md:right-auto">
            <div className="bf-popup-badge relative flex size-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#22c6f2] to-[#2f6bef] text-white shadow-[0_18px_40px_rgba(1,8,20,0.5)] md:size-36">
              <span aria-hidden className="bf-popup-ring absolute inset-[-10px] rounded-full border-2 border-dashed border-[#38d5f5]/70" />
              <span className={`text-[10px] font-bold uppercase tracking-[0.2em] md:text-xs ${HEADING_FONT}`}>Save</span>
              <span className={`text-4xl font-extrabold leading-none md:text-5xl ${HEADING_FONT}`}>30%</span>
              <span className={`text-[10px] font-bold uppercase tracking-[0.2em] md:text-xs ${HEADING_FONT}`}>6 months</span>
            </div>
          </div>

          <p
            aria-hidden
            className="absolute left-4 top-4 rounded-full bg-[#010814]/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7fe6fb] ring-1 ring-[#38d5f5]/40 md:left-6 md:top-6"
          >
            Holiday Sale
          </p>
        </div>

        {/* Content side */}
        <div className="relative flex flex-col gap-5 px-6 pb-7 pt-6 sm:px-8 md:py-10">
          <p className="!mb-0 text-[11px] font-bold uppercase !leading-5 tracking-[0.14em] !text-[#38d5f5] sm:text-xs">
            New Year 2027 offer · Quotes by {QUOTES_CLOSE}
          </p>

          <div>
            <h2
              id="holiday-popup-title"
              className={`!mb-0 !text-[30px] !font-bold !leading-tight !tracking-[-0.01em] text-white sm:!text-4xl ${HEADING_FONT}`}
            >
              Start 2027 with <span className="text-[#4fd8f5]">30% off</span> recurring billing
            </h2>
            <p id="holiday-popup-desc" className="!mb-0 !mt-3 text-[15px] !leading-6 !text-[#a3b4cf]">
              Automated invoicing, subscription renewals and multi-currency tax compliance for new eligible business
              customers.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h.value} className="rounded-xl border border-[#24344f] bg-[#0b1326]/80 px-4 py-3">
                <span className={`block text-2xl font-bold leading-8 text-[#4fd8f5] ${HEADING_FONT}`}>{h.value}</span>
                <span className="block text-[13px] leading-5 text-[#8fa3c0]">{h.label}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={OFFER_HREF}
              onClick={close}
              className="bf-popup-cta group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[#1aa7f2] to-[#2f6bef] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(31,140,240,0.35)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38d5f5]"
            >
              Claim the Holiday offer
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="min-h-11 rounded-lg px-4 text-sm font-medium text-[#a3b4cf] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Maybe later
            </button>
          </div>

          <p className="!mb-0 text-xs !leading-5 !text-[#8193ad]">
            Annual commitment retained. Standard rates apply from Month 7. Excludes merchant processing, tax and payment
            fees. Quotes must be accepted by {ACCEPTANCE_DEADLINE}.
          </p>
        </div>
      </div>
    </div>
  );
}
