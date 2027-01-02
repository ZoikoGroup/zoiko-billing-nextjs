import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BarChart3,
  Calendar,
  CreditCard,
  Eye,
  FileBarChart,
  FileText,
  Info,
  LineChart,
  RefreshCw,
  Wallet,
} from "lucide-react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const STATUS = {
  pending: { box: "bg-[#fffaf0] text-[#a86408]", dot: "" },
  varies: { box: "bg-[#f1f4f7] text-[#43556b]", dot: "bg-[#64748b]" },
  published: { box: "bg-[#e7f8ee] text-[#137a46]", dot: "bg-[#16a35a]" },
  approved: { box: "bg-[#e3f6fb] text-[#08708c]", dot: "bg-[#0891b2]" },
} as const;

const MODULES = [
  {
    title: "06 · Recurring billing",
    text: "Generates charges and invoices on a schedule.",
    icon: Calendar,
    badge: "Pending approval",
    status: "pending",
    href: "#",
  },
  {
    title: "07 · Usage-based billing",
    text: "Charges based on measured usage.",
    icon: LineChart,
    badge: "Availability varies",
    status: "varies",
    href: "#",
  },
  {
    title: "01 · Invoices",
    text: "The bills created for each period or change.",
    icon: FileText,
    badge: "Published",
    status: "published",
    href: "#",
  },
  {
    title: "02 · Payments & reconciliation",
    text: "Money received and matched to invoices.",
    icon: Wallet,
    badge: "Approved · address pending",
    status: "approved",
    href: "#",
  },
  {
    title: "08 · Reporting & audit",
    text: "Revenue totals, trends and history.",
    icon: Eye,
    badge: "Pending approval",
    status: "pending",
    href: "#",
  },
] as const;

const TILES = [
  { x: 155, y: 72, icon: Calendar, label: "Recurring billing", href: "#" },
  { x: 174, y: 102, icon: LineChart, label: "Usage-based billing", href: "#" },
  { x: 184, y: 133, icon: FileBarChart, label: "Invoices", href: "#" },
  {
    x: 174,
    y: 164,
    icon: CreditCard,
    label: "Payments and reconciliation",
    href: "#",
  },
  { x: 154, y: 195, icon: BarChart3, label: "Reporting and audit", href: "#" },
] as const;

function Illustration() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="h-auto w-full max-w-[602px]"
      role="group"
      aria-label="Subscription connected to billing modules"
    >
      <g transform="translate(0 -27)">
        <ellipse cx="114" cy="148" rx="103" ry="91" fill="#d5f3fa" />

        <g fill="none" stroke="#2590ad" strokeWidth="0.9" strokeLinecap="round">
          <path d="M105 145H184" />
          <path d="M130 145V92Q130 84.5 138 84.5H155" />
          <path d="M130 145V122Q130 114.5 138 114.5H174" />
          <path d="M130 145V169Q130 176.5 138 176.5H174" />
          <path d="M130 145V200Q130 207.5 138 207.5H154" />
        </g>

        <path
          d="M39 102H87L105 120V183Q105 188 100 188H39Q34 188 34 183V107Q34 102 39 102Z"
          fill="#fff"
          stroke="#0b3556"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M87 102V115Q87 120 92 120H105Z"
          fill="#d9f3fa"
          stroke="#0b3556"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <rect x="43" y="113" width="23" height="24" rx="5" fill="#d5f3fa" />
        <RefreshCw
          x={47}
          y={118}
          width={15}
          height={15}
          color="#0884a6"
          strokeWidth={2.4}
        />

        <g strokeLinecap="round" fill="none">
          <path d="M44 146H79" stroke="#0b3556" strokeWidth="2.4" />
          <path d="M44 154H92M44 160H85" stroke="#8fc4d4" strokeWidth="1.6" />
          <path d="M44 177H56" stroke="#0891b2" strokeWidth="2" />
          <path d="M55 86V92M52 89H58" stroke="#0891b2" strokeWidth="1" />
          <path d="M27 201V207M24 204H30" stroke="#67c5da" strokeWidth="1" />
        </g>
        <circle cx="62" cy="95" r="1.2" fill="#0891b2" />

        {TILES.map(({ x, y, icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="group outline-none"
          >
            <rect
              x={x}
              y={y}
              width="28"
              height="25"
              rx="6"
              fill="#fff"
              stroke="#0b3556"
              strokeWidth="1"
              className="group-focus-visible:stroke-[#0891b2] group-focus-visible:[stroke-width:2]"
            />
            <Icon
              x={x + 6.5}
              y={y + 5}
              width={15}
              height={15}
              color="#0b3556"
              strokeWidth={2}
            />
          </a>
        ))}
      </g>
    </svg>
  );
}

export default function Handoff() {
  return (
    <section
      className={`${font.className} w-full overflow-hidden bg-[linear-gradient(90deg,#e9f9fd_0%,#effbfe_55%,#f4fcfe_100%)] text-[#062a4a]`}
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 lg:min-h-[740px] lg:grid-cols-[minmax(0,602fr)_minmax(0,621fr)] lg:gap-[35px] lg:py-[33px] lg:pl-0 lg:pr-[22px]">
        <div className="flex justify-center">
          <Illustration />
        </div>

        <div className="min-w-0 self-start">
          <a
            href="#"
            className="inline-flex h-[35px] items-center gap-2 rounded-full border border-[#dcf0f6] bg-white pl-[10px] pr-4 text-[13px] font-bold shadow-[0_3px_10px_rgba(8,90,120,0.07)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0891b2]"
          >
            <span className="flex size-[18px] items-center justify-center rounded-full bg-gradient-to-br from-[#38bdf8] to-[#0369a1] text-white">
              <Info className="size-3" strokeWidth={3} />
            </span>
            Integration &amp; handoff
          </a>

          <h3 className="mt-[19px] text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[36px] lg:text-[min(2.8vw,36px)]">
            The subscription hands off.{" "}
            <span className="text-[#0889ad]">Each</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-[#0889ad]">module keeps its own job.</span>
          </h3>

          <p className="mt-[14px] text-[15px] leading-[23px] text-[#4a6078]">
            Subscriptions describe the agreement. Billing, invoices, payments
            and reporting <br className="hidden xl:block" />
            each do their own part — and link only where a page is approved.
          </p>

          <nav aria-label="Billing modules" className="mt-[29px]">
            <ul className="flex flex-col gap-4">
              {MODULES.map(
                ({ title, text, icon: Icon, badge, status, href }) => (
                  <li key={title}>
                    <a
                      href={href}
                      className="flex min-h-[75px] flex-wrap items-center gap-x-3 gap-y-2 rounded-[14px] border border-[#e1f1f6] bg-white py-3 pl-4 pr-4 shadow-[0_4px_14px_rgba(8,90,120,0.05)] transition-colors hover:border-[#9bd8e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:flex-nowrap sm:gap-x-5 sm:pl-6 sm:pr-[18px]"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e4f6fb] text-[#08728f]">
                        <Icon className="size-4" strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-bold leading-5">
                          {title}
                        </span>
                        <span className="mt-[2px] block text-[12.5px] leading-[18px] text-[#52687f]">
                          {text}
                        </span>
                      </span>
                      <span
                        className={`ml-11 inline-flex h-[26px] shrink-0 items-center gap-[6px] rounded-full px-3 text-[11.5px] font-bold sm:ml-0 ${STATUS[status].box}`}
                      >
                        {STATUS[status].dot && (
                          <span
                            className={`size-[6px] rounded-full ${STATUS[status].dot}`}
                          />
                        )}
                        {badge}
                      </span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
