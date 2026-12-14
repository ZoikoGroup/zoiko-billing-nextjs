import Image from "next/image";
import Link from "next/link";

/** Image folder for this campaign page. */
export const IMG = "/images/holiday-sales-promotions";

/** In-page anchors used by the CTAs. */
export const QUOTE_ANCHOR = "#request-quote";
export const SAVINGS_ANCHOR = "#estimate-savings";

/** Campaign dates (copy only; the promotion terms live in these strings). */
export const QUOTES_CLOSE = "31 Jan 2027";
export const ACCEPTANCE_DEADLINE = "14 Feb 2027";

/** Heading face; the variable is set on the page <main>. */
export const HEADING_FONT = "font-[family-name:var(--font-jakarta)]";

/*
 * globals.css styles h1/h2/p without a cascade layer, so those rules beat
 * Tailwind utilities. Typography on these elements therefore uses `!`.
 */
export const H2 = `!mb-0 !text-[28px] !font-bold !leading-tight !tracking-[-0.01em] text-white sm:!text-4xl sm:!leading-[1.35] ${HEADING_FONT}`;
export const BODY = "!mb-0 !leading-relaxed !text-[#a3b4cf]";

/** Full-bleed decorative background image for a section. */
export function SectionBackground({ src }: { src: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
    </div>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`!mb-0 text-xs font-bold uppercase !leading-5 tracking-[0.14em] !text-[#38d5f5] ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-4 ${centered ? "mx-auto max-w-[760px] items-center text-center" : "max-w-[740px]"}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={H2}>{title}</h2>
      <p className={`${BODY} text-base sm:text-[17px]`}>{intro}</p>
    </div>
  );
}

/** Glass card surface shared by the content cards. */
export const CARD =
  "rounded-2xl border border-[#1d3a63]/80 bg-[#0a1630]/75 shadow-[0_20px_50px_rgba(2,6,20,0.45)] backdrop-blur-sm";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38d5f5]";

export const BUTTON_PRIMARY = `${buttonBase} bg-gradient-to-r from-[#1aa7f2] to-[#2f6bef] text-white shadow-[0_10px_30px_rgba(31,140,240,0.35)] hover:brightness-110`;
export const BUTTON_SECONDARY = `${buttonBase} border border-[#2a3b57] bg-[#0b1426]/90 text-white hover:border-[#38d5f5]/60 hover:bg-[#101d36]`;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${variant === "primary" ? BUTTON_PRIMARY : BUTTON_SECONDARY} ${className}`}>
      {children}
    </Link>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`size-4 shrink-0 ${className}`}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
