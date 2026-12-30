import Image from "next/image";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const inter = Inter({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

type LinkItem = [label: string, href: string];

interface LinkGroup {
  title: string;
  links: LinkItem[];
}

const linkGroups: LinkGroup[] = [
  {
    title: "Product",
    links: [
      ["Platform Overview", "/platform-overview"],
      ["Customer Records", "/customer-records"],
      ["Automation & Workflows", "/automation"],
      ["Roles & Permissions", "/roles-and-approvals"],
      ["Reporting & Analytics", "/reporting-and-analytics"],
      ["Pricing & Plans", "/pricing-and-plans"],
      ["Zoiko Billing + Zoiko One", "/zoiko-billing-plus-zoiko-one"],
    ],
  },
  {
    title: "Billing Operations",
    links: [
      ["Invoices & Credit Notes", "/invoices"],
      ["Charges & Adjustments", "/charges-and-adjustments"],
      ["Billing Schedules", "/billing-schedules"],
      ["Documents & Delivery", "/documents-and-delivery"],
      ["Accounts Receivable", "/accounts-receivable"],
      ["Payments & Reconciliation", "/payments-and-reconcilliation"],
      ["Outstanding Balances", "/outstanding-balances"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Finance & Accounts Receivable", "/finance-and-account-receivable"],
      ["Revenue Operations", "/revenue-operations"],
      ["Small Businesses", "/small-businesses"],
      ["Professional Services", "/professional-services"],
      ["Agencies", "/agencies"],
      ["SaaS & Digital Services", "/saas-and-digital-services"],
      ["Enterprise Organizations", "/enterprise-organizations"],
    ],
  },
  {
    title: "Global Billing",
    links: [
      ["Global Billing Overview", "/global-billing"],
      ["Multi-Currency Billing", "/multi-currency"],
      ["Multi-Entity Billing", "/multi-entity-billing"],
      ["Localized Documents", "/localized-documents"],
      ["Entity-Level Controls", "/entity-level-controls"],
      ["Jurisdiction Readiness", "/jurisdiction-availability"],
      ["Supported Languages", "/supported-languages"],
      ["Local Payment Methods", "/local-payment"],
    ],
  },
  {
    title: "Integrations",
    links: [
      ["Integrations Directory", "/integrations-directory"],
      ["Payment Providers", "/payment-providers"],
      ["Accounting & ERP", "/accounting-and-erp"],
      ["CRM Platforms", "/crm-platforms"],
      ["Banking & Reconciliation", "/banking-and-reconciliation"],
      ["Zoiko Ecosystem", "/ecosystem"],
      ["Integration Availability", "/integration-availability"],
    ],
  },
  {
    title: "Developers",
    links: [
      ["API Overview", "/developers-api-overview"],
      ["API Documentation", "/developers-api-documentation"],
      ["Authentication", "/developers-authentication"],
      ["Webhooks", "/developers-webhooks"],
      ["Developer Sandbox", "/developer-sandbox"],
      ["SDKs & Examples", "/sdks-and-examples"],
      ["Build an Integration", "/developers-build-an-integration"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Resource Center", "/resource-center"],
      ["Billing Guides", "/billing-guides"],
      ["Templates", "/templates"],
      ["Billing Glossary", "/billing-glossary"],
      ["Reports & Insights", "/reports-and-insights"],
      ["Customer Stories", "/customer-stories"],
      ["Webinars & Events", "/webinar-and-events"],
      ["Product Updates", "/product-updates"],
    ],
  },
  {
    title: "Customer Support",
    links: [
      ["Help Center", "/help-center"],
      ["Documentation", "/documentation"],
      ["Contact Support", "/contact-support"],
      ["Implementation Guidance", "/implementation-guidance"],
      ["Account Access", "/account-access"],
      ["Billing Support", "/billing-support"],
      ["Integration Support", "/integration-support"],
      ["Support Policy", "/support-policy"],
    ],
  },
  {
    title: "Trust & Security",
    links: [
      ["Security Overview", "/security-overview"],
      ["Trust Center", "/trust-center"],
      ["System Status", "/system-status"],
      ["Privacy & Data Governance", "/privacy-and-data-governance"],
      ["Business Continuity", "/business-continuity"],
      ["Responsible Disclosure", "/responsible-disclosure"],
      ["Security Advisories", "/security-advisories"],
      ["Accessibility", "/accessibility"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Why Zoiko Billing", "/why-zoiko-billing"],
      ["Zoiko Group", "/zoiko-group"],
      ["Leadership", "/leadership"],
      ["Careers", "/careers"],
      ["Newsroom", "/newsroom"],
      [
        "Blog",
        "/blog/how-billing-software-helps-growing-businesses-manage-invoices-payments",
      ],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Partners & Connect",
    links: [
      ["Partner Program", "/partner-programme"],
      ["Technology Partners", "/technology-partners"],
      ["Become a Partner", "/become-a-partner"],
      ["Submit an Integration", "/submit-an-integration"],
      ["Partner Portal", "/partner-portal"],
      ["Sales Enquiries", "/sales-enquiries"],
    ],
  },
  {
    title: "Legal & Corporate",
    links: [
      ["Terms of Use", "/terms-of-user"],
      ["Privacy Policy", "/privacy-policy"],
      ["Cookie Policy", "/cookie-policy"],
      ["Acceptable Use Policy", "/acceptable-use-policy"],
      ["Data Processing Addendum", "/data-processing-addendum"],
      ["Subprocessors", "/subprocessors"],
      ["Legal Notices", "/legal-notices"],
      ["Sitemap", "/sitemap"],
    ],
  },
];

const offices = [
  {
    title: "Headquarters",
    lines: [
      "1401 21st Street, Suite R,",
      "Sacramento, California,",
      "United States",
    ],
  },
  {
    title: "European Headquarters",
    lines: [
      "167–169 Great Portland Street,",
      "5th Floor,",
      "London W1W 5PF,",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road,",
      "II Stage, Hoysala Nagar,",
      "Indiranagar, Bengaluru North,",
      "Bengaluru, Karnataka 560038,",
      "India",
    ],
  },
  {
    title: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street,",
      "Sandhurst, Sandton,",
      "Johannesburg, Gauteng 2196,",
      "South Africa",
    ],
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zoikobilling/",
    Icon: FaLinkedinIn,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ZoikoBilling",
    Icon: FaYoutube,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/ZoikoBilling",
    Icon: FaXTwitter,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zoikobilling",
    Icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/zoikobilling/",
    Icon: FaInstagram,
  },
];

const legalLinks: LinkItem[] = [
  ["Privacy Policy", "/privacy-policy"],
  ["Website Terms", "/terms-of-user"],
  ["Cookie Policy", "/cookie-policy"],
  ["Cookie Settings", "/cookie-policy#settings"],
  ["Accessibility", "/accessibility"],
];

const container = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 xl:px-[50px]";

export default function Footer() {
  return (
    <footer
      className={`${inter.className} w-full overflow-hidden !bg-[#020f35] !pt-0 text-white`}
    >
      {/* CTA banner */}
      <section className="relative overflow-hidden border-b border-[#3d8fe0]/70 bg-[linear-gradient(90deg,#0560b8_0%,#04205a_12%,#03143f_35%,#041a52_70%,#0a3fae_100%)]">
        <svg
          viewBox="0 0 400 131"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 top-0 h-full w-[260px] sm:w-[400px]"
        >
          <defs>
            <linearGradient id="footer-cta-wave" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#0a4fe0" stopOpacity="0" />
              <stop offset=".5" stopColor="#0a6cff" />
              <stop offset="1" stopColor="#12e4ff" />
            </linearGradient>
          </defs>
          <path
            d="M0 131C180 128 310 88 400 14V72C330 112 220 131 90 131Z"
            fill="url(#footer-cta-wave)"
          />
          <path
            d="M90 131C230 128 330 108 400 72V131Z"
            fill="#0a4fe0"
            fillOpacity=".55"
          />
        </svg>

        <div
          className={`${container} relative flex min-h-[131px] flex-col items-start justify-between gap-6 py-7 lg:flex-row lg:items-center`}
        >
          <div className="flex min-w-0 items-center">
            <svg
              viewBox="0 0 48 52"
              fill="none"
              stroke="#22b8f5"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="hidden h-[52px] w-12 shrink-0 sm:block"
            >
              <path d="M22 48H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h24l9 9v12" />
              <path d="M30 3v9h9M11 15h12M11 23h20M11 31h13M11 39h9" />
              <circle cx="35" cy="39" r="11" />
              <path d="m30 39 4 4 7-7" />
            </svg>
            <span className="mx-[33px] hidden h-[62px] w-px shrink-0 bg-white/60 sm:block" />
            <div className="min-w-0">
              <h2
                className={`${jakarta.className} !m-0 !text-2xl !font-bold !leading-9 !tracking-[-0.02em] !text-white sm:!text-[32px] xl:whitespace-nowrap`}
              >
                Ready for billing clarity at global scale?
              </h2>
              <p className="!m-0 !mt-1.5 !text-sm !leading-5 !text-white sm:!text-[15px]">
                Streamline invoices, payments, tax, and financial operations
                across every entity and market.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-[17px]">
            <a
              href="/book-demo"
              className="flex h-[50px] w-[185px] items-center justify-center gap-3 rounded-lg bg-white text-sm font-semibold !text-[#0b1f4d] shadow-md transition-colors hover:bg-slate-100"
            >
              Book a Demo <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/create-account"
              className="flex h-[50px] w-[181px] items-center justify-center rounded-lg bg-[#1f6bff] text-sm font-semibold !text-white shadow-md transition-colors hover:bg-[#3a7dff]"
            >
              Create Account
            </a>
          </div>
        </div>
      </section>

      <div className="relative bg-[linear-gradient(180deg,#020c2e_0%,#021240_60%,#03205f_100%)]">
        {/* Link directory */}
        <nav
          aria-label="Footer"
          className={`${container} grid grid-cols-2 gap-x-[34px] gap-y-9 pb-8 pt-9 lg:gap-y-7 lg:pb-6 lg:pt-7 md:grid-cols-3 lg:grid-cols-6`}
        >
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3
                className={`${jakarta.className} border-b-2 border-[#0b8fd0] pb-[11px] text-[13px] font-bold uppercase leading-5 tracking-[0.02em]`}
              >
                {group.title}
              </h3>
              <ul className="mt-3.5 space-y-3 lg:space-y-1.5">
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="block text-sm leading-5 !text-[#eef3ff] transition-colors hover:!text-[#22b8f5]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={container}>
          {/* Brand and offices */}
          <div className="grid grid-cols-1 gap-y-8 border-t border-white/60 py-[22px] sm:grid-cols-2 xl:grid-cols-[250px_0.85fr_1fr_1.1fr_1.1fr]">
            <div>
              <Link
                href="/"
                aria-label="Zoiko Billing Home"
                className="inline-block"
              >
                <Image
                  src="/logo-light.png"
                  alt="Zoiko Billing"
                  width={178}
                  height={61}
                  priority
                  className="h-auto w-[178px]"
                />
              </Link>
              <p className="mt-3 !mb-0 max-w-[240px] text-sm !leading-[21px] !text-white">
                Global billing and invoicing for invoices, charges, payments,
                reconciliation, and outstanding balances.
              </p>
            </div>

            {offices.map((office) => (
              <div
                key={office.title}
                className="border-white/60 sm:border-l sm:pl-5"
              >
                <h4
                  className={`${jakarta.className} flex items-center gap-2 text-[13px] font-bold uppercase leading-[18px] xl:whitespace-nowrap xl:text-xs min-[1400px]:text-[13px]`}
                >
                  <MapPin
                    className="h-[18px] w-[18px] shrink-0 text-[#22b8f5]"
                    aria-hidden="true"
                  />
                  {office.title}
                </h4>
                <address className="mt-3 text-sm not-italic leading-[21px] text-white">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ))}
          </div>

          {/* Company line */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/60 py-4">
            <span className={`${jakarta.className} text-base font-bold`}>
              Zoiko Tech Inc.
            </span>
            <span className="hidden h-4 w-px bg-white/80 sm:block" />
            <p className="!m-0 text-[13px] !leading-5 !text-white">
              Developer and operator of Zoiko Billing, a Zoiko Group company.
            </p>
          </div>

          {/* Copyright, legal, language and socials */}
          <div className="flex flex-col items-start justify-between gap-5 border-t border-white/60 pb-[72px] pt-5 text-[13px] text-white xl:flex-row xl:items-center">
            <div className="flex flex-wrap items-center gap-y-2">
              <p className="!mb-0 mr-6 !leading-5 !text-white">
                © 2026 Zoiko Billing. All rights reserved.
              </p>
              <ul className="flex flex-wrap items-center gap-y-2">
                {legalLinks.map(([label, href], index) => (
                  <li
                    key={label}
                    className={
                      index ? "ml-3.5 border-l border-white/60 pl-3.5" : ""
                    }
                  >
                    <a
                      href={href}
                      className="transition-colors hover:!text-[#22b8f5]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 xl:shrink-0 xl:flex-nowrap">
              <div className="flex items-center gap-3">
                <label htmlFor="footer-language">Language:</label>
                <div className="relative">
                  <select
                    id="footer-language"
                    className="h-10 w-[210px] appearance-none rounded-md border border-white/70 bg-[#03184d] pl-4 pr-9 text-[13px] text-white focus:outline-none focus:ring-2 focus:ring-[#22b8f5]"
                  >
                    <option>English (United States)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-white" />
                </div>
              </div>
              <div className="flex gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Zoiko Billing on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-white/70 transition-colors hover:border-[#22b8f5] hover:!text-[#22b8f5]"
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom waves */}
        <svg
          viewBox="0 0 1600 40"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full"
        >
          <path d="M0 6C180 4 330 22 480 40H0Z" fill="#0a56d8" />
          <path d="M0 6C180 4 330 22 480 40" stroke="#16b4ff" strokeWidth="2" />
          <path d="M1010 40C1200 30 1420 24 1600 4V40Z" fill="#0a56d8" />
          <path d="M1010 40C1200 30 1420 24 1600 4" stroke="#16b4ff" strokeWidth="2" />
        </svg>
      </div>
    </footer>
  );
}
