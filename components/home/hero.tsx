import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Globe,
  Link as LinkIcon,
  ReceiptText,
  Repeat,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

import { inter, plusJakartaSans } from '@/styles/fonts';

interface HeroSectionProps {
  onBookDemo?: () => void;
  onSeeItInAction?: () => void;
}

const keyFeatures: { icon: LucideIcon; lines: [string, string] }[] = [
  { icon: ReceiptText, lines: ['Invoicing &', 'payment'] },
  { icon: ShieldCheck, lines: ['Tax &', 'Compliance'] },
  { icon: Repeat, lines: ['Subscription &', 'Recurring Billing'] },
  { icon: Globe, lines: ['Multi entity &', 'multi Currency'] },
  { icon: LinkIcon, lines: ['Integrated with', 'ZoikoSuite HR & Payroll'] },
];

/*
 * From `xl` up this is a full-bleed 1440x632 banner: copy on the left, photo on
 * the right, wave along the bottom. `--u` is one design pixel at the current
 * viewport width, so everything scales together and the copy never runs into
 * the photo. Below `xl` the copy stacks above the photo.
 *
 * The `!` modifiers are needed because globals.css styles h1/p/a outside any
 * cascade layer, which beats Tailwind utilities.
 */
export default function HeroSection({
  onBookDemo,
  onSeeItInAction,
}: HeroSectionProps) {
  return (
    <section
      className={`${plusJakartaSans.className} relative w-full overflow-hidden bg-[#edf8fe] [--u:calc(100vw/1440)] xl:aspect-[1440/632]`}
    >
      <div className="relative z-10 px-4 pb-8 pt-10 sm:px-8 xl:w-[calc(620*var(--u))] xl:px-[calc(32*var(--u))] xl:pb-0 xl:pt-[calc(54*var(--u))]">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5">
          <span className="h-0.5 w-[18px] shrink-0 bg-blue-700" />
          <span className="text-[11px] font-medium uppercase leading-[18px] tracking-[0.12em] text-blue-700 xl:text-[length:max(10px,calc(11.5*var(--u)))]">
            Global billing and invoicing platform
          </span>
        </div>

        {/* Headline */}
        <h1 className="!mb-0 !mt-5 !text-[clamp(2.5rem,11vw,4rem)] font-bold !leading-[0.98] !tracking-[-0.022em] text-[#0b1f1c] xl:!mt-[calc(26*var(--u))] xl:!text-[length:calc(64*var(--u))]">
          Every invoice
          <span className="block text-[#155eef]">
            Every payment
            <br />
            one clear view.
          </span>
        </h1>

        {/* Description */}
        <p className="!mb-0 !mt-5 max-w-[528px] text-base !leading-[1.77] !text-slate-600 xl:!mt-[calc(14*var(--u))] xl:w-[calc(520*var(--u))] xl:max-w-none xl:text-[length:max(12.5px,calc(16.5*var(--u)))]">
          Zoiko Billing brings charges, invoices, payments, outstanding
          balances, and financial records into one controlled platform—across
          every customer, currency, entity, and market you operate.
        </p>

        {/* Calls to action */}
        <div className="mt-6 flex flex-wrap gap-4 xl:mt-[calc(14*var(--u))] xl:gap-[calc(16*var(--u))]">
          <Link
            href="/book-demo"
            onClick={onBookDemo}
            className="inline-flex h-11 items-center gap-4 rounded-[10px] bg-blue-600 px-4 text-[15px] !text-white transition-colors hover:bg-blue-500 xl:h-[max(30px,calc(34*var(--u)))] xl:text-[length:max(12.5px,calc(15*var(--u)))]"
          >
            Book a Demo
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </Link>

          <Link
            href="#see-it-in-action"
            onClick={onSeeItInAction}
            className="inline-flex h-11 items-center gap-2.5 rounded-[10px] border border-blue-700 px-5 text-[15px] !text-blue-700 transition-colors hover:bg-blue-50 xl:h-[max(30px,calc(34*var(--u)))] xl:text-[length:max(12.5px,calc(15*var(--u)))]"
          >
            See It in Action
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </Link>
        </div>

        {/* Key features */}
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-5 xl:mt-[calc(33*var(--u))] xl:flex xl:w-[calc(574*var(--u))] xl:justify-between xl:gap-0 xl:pl-[calc(14*var(--u))]">
          {keyFeatures.map(({ icon: Icon, lines }) => (
            <li
              key={lines[0]}
              className="flex flex-col items-center gap-2 text-center text-xs font-semibold leading-[1.55] text-slate-600 last:col-span-2 sm:last:col-span-1 xl:text-[length:calc(11.5*var(--u))]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#dbe7fd] text-blue-600 xl:h-[calc(35*var(--u))] xl:w-[calc(35*var(--u))]">
                <Icon className="h-[60%] w-[60%]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="xl:whitespace-nowrap">
                {lines[0]}
                <br />
                {lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Photo */}
      <div className="relative ml-auto w-full max-w-[760px] xl:absolute xl:right-0 xl:top-0 xl:w-[calc(956*var(--u))] xl:max-w-none">
        <Image
          src="/images/home/zoiko-billing-dashboard-team.webp"
          alt="Two colleagues at a laptop beside a Zoiko Billing dashboard showing invoiced totals, payments received, outstanding balance and recent invoices"
          width={956}
          height={632}
          preload
          className="block h-auto w-full"
        />

        <div
          className={`${inter.className} absolute left-[23.8%] top-[71.5%] flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-black shadow-sm xl:gap-[calc(11*var(--u))] xl:px-[calc(11*var(--u))] xl:py-[calc(4*var(--u))]`}
        >
          <LinkIcon
            className="h-4 w-4 shrink-0 text-blue-700 xl:h-[calc(19*var(--u))] xl:w-[calc(19*var(--u))]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-[9px] font-semibold leading-[1.35] xl:text-[length:calc(10*var(--u))]">
            <span className="block text-[0.8em] font-normal">Connected with</span>
            ZoikoSuite - HR - Payroll
          </span>
        </div>
      </div>

      {/* Wave: drawn in the banner's own 1440x632 coordinates */}
      <svg
        viewBox="0 480 1440 152"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[16vw] w-full sm:h-[10.6vw] xl:h-auto"
      >
        <defs>
          <linearGradient id="hero-wave-left" x2="0" y2="1">
            <stop stopColor="#03a4fb" />
            <stop offset="1" stopColor="#028efc" />
          </linearGradient>
          <linearGradient id="hero-wave-mid">
            <stop stopColor="#10a6fe" />
            <stop offset=".25" stopColor="#5eb8fc" />
            <stop offset="1" stopColor="#3a9bfd" />
          </linearGradient>
          <linearGradient id="hero-wave-cyan">
            <stop stopColor="#0a6dfb" />
            <stop offset=".5" stopColor="#0498fc" />
            <stop offset="1" stopColor="#03c0fc" />
          </linearGradient>
          <linearGradient id="hero-wave-dark" x2="0" y2="1">
            <stop stopColor="#0240be" />
            <stop offset="1" stopColor="#024cd0" />
          </linearGradient>
        </defs>
        <path
          fill="url(#hero-wave-left)"
          d="M0 566C13 571 53 585 80 593C107 601 133 607 160 612C187 617 209 621 240 624C271 627 328 631 345 632H0Z"
        />
        <path
          fill="#b2e6fb"
          d="M510 632C525 629 558 622 600 613C642 604 707 588 760 579C813 570 867 565 920 560C973 555 1033 551 1080 548C1127 545 1180 542 1200 541V632Z"
        />
        <path
          fill="url(#hero-wave-mid)"
          d="M510 632C525 629 558 622 600 615C642 608 707 595 760 588C813 581 867 578 920 574C973 570 1053 564 1080 562V632Z"
        />
        <path
          fill="url(#hero-wave-cyan)"
          d="M740 632C757 630 810 625 840 620C870 616 880 615 920 605C960 596 1027 577 1080 563C1133 549 1193 530 1240 519C1287 508 1327 502 1360 497C1393 492 1427 491 1440 490V632Z"
        />
        <path
          fill="none"
          stroke="#a5e4fd"
          strokeWidth="1.5"
          d="M740 632C757 630 810 625 840 620C870 616 880 615 920 605C960 596 1027 577 1080 563"
        />
        <path
          fill="url(#hero-wave-dark)"
          d="M825 632C841 630 878 627 920 619C963 611 1027 596 1080 585C1133 574 1193 561 1240 553C1287 546 1327 542 1360 540C1393 538 1427 539 1440 539V632Z"
        />
      </svg>
    </section>
  );
}
