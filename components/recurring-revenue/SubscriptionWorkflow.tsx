import { Eye, History, Layers, RotateCw, UserCheck } from "lucide-react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const display = "font-[family-name:var(--font-jakarta)]";

const steps = [
  {
    title: "Define",
    text: "Set up plans with their term and price basis.",
    owner: "Product · Finance",
    depends: "Approved pricing and terms",
    icon: Layers,
    iconX: 101,
    badgeX: 76,
  },
  {
    title: "Enroll",
    text: "Put a customer on a plan with a start date.",
    owner: "Revenue operations",
    depends: "Customer record and agreed plan",
    icon: UserCheck,
    iconX: 251,
    badgeX: 226,
  },
  {
    title: "Monitor",
    text: "Watch active, changing and ending subscriptions.",
    owner: "Finance · RevOps",
    depends: "Status and billing handoff visibility",
    icon: Eye,
    iconX: 402,
    badgeX: 376,
  },
  {
    title: "Adjust",
    text: "Upgrade, downgrade, pause or renew from an effective date.",
    owner: "RevOps, with approval where configured",
    depends: "Change policy and customer notice",
    icon: RotateCw,
    iconX: 552,
    badgeX: 527,
  },
  {
    title: "Review",
    text: "Check changes against invoices and payments.",
    owner: "Finance",
    depends: "Invoices and payments in their own modules",
    icon: History,
    iconX: 703,
    badgeX: 677,
  },
] as const;

const arcs = [
  "M130 232Q177 213 224 232",
  "M281 232Q328 213 375 232",
  "M431 232Q478 213 525 232",
  "M581 232Q628 213 675 232",
];

export default function SubscriptionWorkflow() {
  return (
    <section
      className={`${inter.variable} ${jakarta.variable} w-full bg-[linear-gradient(180deg,#ffffff_0%,#f9feff_55%,#f3fcfe_100%)] pb-[25px] pt-[48px] font-[family-name:var(--font-inter)] text-[#092745] antialiased`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-[25px]">
        <header className="text-center">
          <p className="inline-flex h-[37px] items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[13px] font-semibold text-[#0e7490] shadow-[0_4px_18px_-4px_rgba(14,116,144,0.22)]">
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-gradient-to-b from-[#62b0ee] to-[#0c7fa6] text-[11px] font-bold text-white">
              3
            </span>
            How it works
          </p>
          <h2
            className={`${display} mx-auto mt-[19px] max-w-[700px] text-[32px] font-extrabold leading-[1.16] tracking-[-0.025em] sm:text-[45px]`}
          >
            Define, enroll, monitor,{" "}
            <span className="text-[#0891b2]">adjust, review.</span>
          </h2>
          <p className="mx-auto mt-[17px] max-w-[670px] text-[17px] leading-[30px] text-[#6b7588]">
            Five steps, each with an owner and a dependency — from defining a
            plan to checking changes against invoices and payments.
          </p>
        </header>

        {/* Process illustration */}
        <svg
          viewBox="14 200 776 82"
          className="mt-[57px] hidden w-full lg:block"
          aria-hidden="true"
        >
          <path
            d="M58 258H744L761 276H43Z"
            fill="none"
            stroke="#4b5563"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          <g fill="#092745" opacity="0.15">
            <path d="M81 236q2-14 18-15h11q12 1 12 15z" />
            <rect x="232" y="221" width="39" height="11" rx="5.5" />
            <path d="M382 236q2-14 18-15h11q12 1 12 15z" />
            <path d="M532 236q2-14 18-15h11q12 1 12 15z" />
            <path d="M683 236q2-14 18-15h11q12 1 12 15z" />
          </g>

          {arcs.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="#1173d4"
              strokeWidth="1.2"
            />
          ))}
          <g fill="#1173d4">
            {[224, 375, 525, 675].map((x) => (
              <path key={x} d={`M${x + 1} 232.5l-6.5-.3 2.6-5z`} />
            ))}
          </g>

          {steps.map((step, index) => (
            <g key={step.title}>
              <circle cx={step.badgeX} cy="214" r="8" fill="#092745" />
              <text
                x={step.badgeX}
                y="216.5"
                textAnchor="middle"
                fontSize="7"
                fontWeight="700"
                fill="#fff"
              >
                {index + 1}
              </text>
              <step.icon
                x={step.iconX - 9}
                y={229}
                width={18}
                height={18}
                color={step.title === "Monitor" ? "#1f5eff" : "#111827"}
                strokeWidth={1.7}
              />
            </g>
          ))}
        </svg>

        {/* Step cards */}
        <ol className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[29px] lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title}>
              <a
                href="#"
                className="flex h-full min-h-[305px] flex-col rounded-[22px] border border-[#e3f1f5] bg-white px-[22px] pb-[22px] pt-[23px] shadow-[0_10px_24px_-18px_rgba(9,39,69,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e94b8]"
              >
                <h3
                  className={`${display} text-[20px] font-bold leading-7 tracking-[-0.01em]`}
                >
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[23px] text-[#6b7588]">
                  {step.text}
                </p>

                <dl className="mt-auto pt-6">
                  <div className="border-t border-[#e8eef3] pt-3">
                    <dt className="text-[11px] font-bold uppercase leading-4 tracking-[0.1em] text-[#0e7490]">
                      Owner
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[21px] text-[#1c2f45]">
                      {step.owner}
                    </dd>
                  </div>
                  <div className="mt-2">
                    <dt className="text-[11px] font-bold uppercase leading-4 tracking-[0.1em] text-[#0e7490]">
                      Depends on
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[21px] text-[#1c2f45]">
                      {step.depends}
                    </dd>
                  </div>
                </dl>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
