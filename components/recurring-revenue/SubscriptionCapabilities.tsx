import { Eye, History, LayoutGrid, Link2, RotateCw, Users } from "lucide-react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

const display = "font-[family-name:var(--font-jakarta)]";
const code = "font-[family-name:var(--font-mono-jb)]";
const blue = "bg-gradient-to-b from-[#62b0ee] to-[#0c7fa6]";

const capabilities = [
  {
    title: "Plans",
    text: "Describe what you offer — plan, term and price basis — in one place.",
    icon: LayoutGrid,
  },
  {
    title: "Lifecycle changes",
    text: "Upgrades, downgrades, pauses, renewals and cancellations as distinct, named steps.",
    icon: RotateCw,
  },
  {
    title: "Billing handoffs",
    text: "Subscription changes hand off to recurring billing and invoices, which keep their own records.",
    icon: Link2,
  },
  {
    title: "Oversight",
    text: "See which subscriptions are active, changing or ending, and why.",
    icon: Eye,
  },
  {
    title: "Customer context",
    text: "Each subscription sits with its customer, plan and history.",
    icon: Users,
  },
  {
    title: "Audit visibility",
    text: "Who changed what, when, and from which effective date.",
    icon: History,
  },
] as const;

export default function SubscriptionCapabilities() {
  return (
    <section
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} w-full bg-[#ffffff] pb-14 pt-[21px] font-[family-name:var(--font-inter)] text-[#092745] antialiased`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-[46px]">
        <header className="text-center">
          <p className="inline-flex h-[37px] items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[13px] font-semibold text-[#0e7490] shadow-[0_4px_18px_-4px_rgba(14,116,144,0.22)]">
            <span
              className={`flex h-[22px] w-[22px] items-center justify-center rounded-full text-[11px] font-bold text-white ${blue}`}
            >
              2
            </span>
            Core capabilities
          </p>
          <h2
            className={`${display} mx-auto mt-[17px] max-w-[700px] text-[32px] font-extrabold leading-[1.14] tracking-[-0.025em] sm:text-[44px]`}
          >
            Six things the subscription layer{" "}
            <span className="text-[#0891b2]">keeps in order.</span>
          </h2>
          <p className="mx-auto mt-[17px] max-w-[670px] text-[17px] leading-[29px] text-[#6b7588]">
            Each capability is a proposal until it is confirmed with Product —
            so every card says so.
          </p>
        </header>

        <ul className="mt-[53px] grid gap-x-[22px] gap-y-5 md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((item, index) => (
            <li key={item.title}>
              <a
                href="#"
                className="relative flex h-full min-h-[256px] flex-col overflow-hidden rounded-[28px] border border-[#edf1f5] bg-white px-7 p-7 shadow-[0_16px_34px_-16px_rgba(9,39,69,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e94b8]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[45px] -top-[45px] h-[160px] w-[160px] rounded-full bg-[radial-gradient(circle,rgba(190,238,246,0.85)_0%,rgba(190,238,246,0.35)_45%,transparent_70%)]"
                />
                <span
                  className={`${code} absolute right-7 top-[30px] text-[13px] font-bold text-[#8cc3d3]`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className={`flex h-[52px] w-[52px] items-center justify-center rounded-full text-white shadow-[0_10px_18px_-6px_rgba(12,127,166,0.5)] ${blue}`}
                >
                  <item.icon className="h-[19px] w-[19px]" aria-hidden="true" />
                </span>
                <h3
                  className={`${display} mt-[19px] text-[20px] font-bold leading-7 tracking-[-0.015em]`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[370px] text-[14.5px] leading-6 text-[#6b7588]">
                  {item.text}
                </p>

                <div className="mt-auto pt-4">
                  <span className="inline-flex h-[28px] items-center gap-2 rounded-full bg-[#ebfafd] px-[11px] text-[12px] font-semibold text-[#0e7490]">
                    <span
                      aria-hidden="true"
                      className="h-[10px] w-[10px] rounded-full border-2 border-current"
                    />
                    Proposed · confirm with our team
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
