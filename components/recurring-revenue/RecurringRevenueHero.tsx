import {
  ArrowRight,
  Info,
  Layers,
  Link2,
  Pause,
  Play,
  Repeat,
  RotateCw,
  UserCheck,
} from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const display = "font-[family-name:var(--font-jakarta)]";
const code = "font-[family-name:var(--font-mono-jb)]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]";

const blue = "bg-gradient-to-b from-[#56aee6] to-[#0c7fa6]";
const amber = "bg-gradient-to-b from-[#ffd260] to-[#f2a20d]";

const lifecycle = [
  {
    label: "Plan",
    icon: Layers,
    position: "left-[260px] top-[35px]",
    color: blue,
  },
  {
    label: "Enroll",
    icon: UserCheck,
    position: "left-[454px] top-[176px]",
    color: blue,
  },
  {
    label: "Active",
    icon: Play,
    position: "left-[380px] top-[403px]",
    color: blue,
  },
  {
    label: "Change / renew",
    icon: RotateCw,
    position: "left-[141px] top-[403px]",
    color: blue,
  },
  {
    label: "Pause / end",
    icon: Pause,
    position: "left-[66px] top-[176px]",
    color: amber,
  },
] as const;

const tags = [
  { label: "Lifecycle-first", icon: Repeat },
  { label: "Separate from billing", icon: Link2 },
  { label: "Capabilities proposed", icon: Info },
] as const;

// Centre x, centre y, ring count and phase for each group of contour lines
const contours = [
  [110, 80, 9, 0.4],
  [520, 40, 7, 2.1],
  [820, 330, 12, 4.2],
  [330, 540, 9, 1.3],
  [1130, 140, 9, 3.3],
  [1390, 500, 10, 5.1],
] as const;

function contourPath(cx: number, cy: number, radius: number, phase: number) {
  const points = Array.from({ length: 72 }, (_, i) => {
    const angle = (i / 72) * Math.PI * 2;
    const wave =
      1 +
      0.16 * Math.sin(3 * angle + phase) +
      0.09 * Math.cos(5 * angle - phase);
    const x = cx + Math.cos(angle) * radius * wave * 1.25;
    const y = cy + Math.sin(angle) * radius * wave;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

export default function RecurringRevenueHero() {
  return (
    <section
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} relative isolate flex w-full items-center overflow-hidden bg-[radial-gradient(ellipse_32%_60%_at_80%_8%,rgba(186,238,246,0.75),transparent_75%),radial-gradient(ellipse_30%_45%_at_0%_100%,rgba(232,234,254,0.9),transparent_75%),linear-gradient(180deg,#f1fcfe_0%,#f9fdfe_50%,#fefefe_100%)] font-[family-name:var(--font-inter)] antialiased xl:min-h-[662px]`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 662"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 h-full w-full"
        fill="none"
        stroke="#8fa8d8"
        strokeWidth="1"
        opacity="0.16"
      >
        {contours.map(([cx, cy, rings, phase]) =>
          Array.from({ length: rings }, (_, i) => (
            <path
              key={`${cx}-${i}`}
              d={contourPath(cx, cy, 20 + i * 22, phase + i * 0.07)}
            />
          )),
        )}
      </svg>

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-5 py-14 sm:px-[35px] xl:flex-row xl:justify-between xl:gap-4 xl:py-0 xl:pr-[46px]">
        {/* Content */}
        <div className="w-full max-w-[815px]">
          <p className="inline-flex h-[38px] items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[13px] font-semibold text-[#0e7490] shadow-[0_6px_18px_-6px_rgba(14,116,144,0.25)]">
            <span
              className={`flex h-[23px] w-[23px] items-center justify-center rounded-full text-[11px] font-bold text-white ${blue}`}
            >
              05
            </span>
            Recurring Revenue
          </p>

          <h3
            className={`${display} mt-5 text-[38px] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#0a2342] sm:text-[52px] lg:text-[64px]`}
          >
            <span className="block">Subscription</span>
            <span className="block">management designed for</span>
            <span className="relative isolate block w-fit text-[#0e7490]">
              <span
                aria-hidden="true"
                className="absolute -right-[26px] bottom-[6px] left-[50px] -z-10 hidden h-[13px] rounded-full bg-gradient-to-r from-[#a5e8f3] to-[#c3d4fc] lg:block"
              />
              recurring business models.
            </span>
          </h3>

          <p className="mt-[22px] max-w-[670px] text-[16px] leading-[31px] text-[#475a71] sm:text-[18px]">
            Plans, customer lifecycles and billing coordination — explained
            clearly, with each subscription state kept separate from invoices
            and payments.
          </p>

          <nav
            aria-label="Recurring revenue"
            className="mt-[32px] flex flex-wrap gap-3"
          >
            <a
              href="#"
              className={`flex h-[48px] items-center gap-3 rounded-full bg-[#0a2342] px-[22px] text-[14px] font-semibold text-white hover:bg-[#12325a] ${focus}`}
            >
              Explore how subscriptions work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#"
              className={`flex h-[48px] items-center rounded-full border border-[#cdeaf1] bg-white px-[22px] text-[14px] font-semibold text-[#0a2342] hover:bg-[#f1fcfe] ${focus}`}
            >
              Talk to the team
            </a>
          </nav>

          <ul className="mt-[29px] flex flex-wrap gap-3">
            {tags.map((tag) => (
              <li key={tag.label}>
                <a
                  href="#"
                  className={`flex h-[35px] items-center gap-2 rounded-full border border-[#e4ebf3] bg-white/90 px-[15px] text-[12.5px] font-semibold text-[#0a2342] hover:bg-white ${focus}`}
                >
                  <tag.icon
                    className="h-[15px] w-[15px] text-[#0e94b8]"
                    aria-hidden="true"
                  />
                  {tag.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Lifecycle illustration */}
        <div className="flex h-[333px] w-full max-w-[520px] shrink-0 justify-center min-[440px]:h-[416px] min-[560px]:h-[520px]">
          <div className="relative h-[520px] w-[520px] shrink-0 origin-top scale-[0.64] min-[440px]:scale-[0.8] min-[560px]:scale-100">
            <svg
              viewBox="0 0 520 520"
              className="absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="260"
                cy="239"
                r="205"
                stroke="rgba(125,205,222,0.22)"
                strokeWidth="20"
              />
              <path
                d="M182 428Q260 458 338 428"
                stroke="#f2a20d"
                strokeWidth="3.5"
                strokeDasharray="7 6"
              />
            </svg>

            <Repeat
              className="absolute left-[104px] top-[252px] h-[30px] w-[30px] text-white drop-shadow-[0_0_3px_rgba(14,116,144,0.25)]"
              strokeWidth={1.8}
              aria-hidden="true"
            />

            <div className="absolute left-[139px] top-[118px] h-[242px] w-[242px] overflow-hidden rounded-full border-[8px] border-white bg-white shadow-[0_26px_50px_-14px_rgba(10,35,66,0.35)]">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src="/images/rev/1.png"
                  alt="Two colleagues talking at a desk with a laptop"
                  fill
                  sizes="226px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            <ul>
              {lifecycle.map((step) => (
                <li
                  key={step.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${step.position}`}
                >
                  <a
                    href="#"
                    className={`flex h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full bg-white pl-[8px] pr-[17px] text-[13px] font-bold text-[#0a2342] shadow-[0_12px_28px_-8px_rgba(10,35,66,0.22)] transition-transform hover:-translate-y-0.5 ${focus}`}
                  >
                    <span
                      className={`flex h-[32px] w-[32px] items-center justify-center rounded-full text-white ${step.color}`}
                    >
                      <step.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {step.label}
                  </a>
                </li>
              ))}
            </ul>

            <p
              className={`${code} absolute left-1/2 top-[498px] flex h-[26px] -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-full border border-[#fadc9c] bg-[#fff6dc] px-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#92600a]`}
            >
              Example lifecycle · Illustrative
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
