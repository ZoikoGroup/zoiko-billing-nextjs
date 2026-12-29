import Image from "next/image";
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
      ["Zoiko Billing + ZoikoSuite", "/zoiko-billing-plus-zoiko-one"],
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
    title: ["Headquarters"],
    lines: [
      "1401 21st Street, Suite R,",
      "Sacramento, California,",
      "United States",
    ],
  },
  {
    title: ["European", "Headquarters"],
    lines: [
      "167–169 Great Portland",
      "Street, 5th Floor, London",
      "W1W 5PF, United Kingdom",
    ],
  },
  {
    title: ["Pan-Asian", "Headquarters"],
    lines: [
      "No. 17, 2nd Floor, 7th Main",
      "Road, II Stage, Hoysala",
      "Nagar, Indiranagar,",
      "Bengaluru North, Bengaluru,",
      "Karnataka 560038, India",
    ],
  },
  {
    title: ["Pan-African", "Headquarters"],
    lines: [
      "9th Floor, 5th Street,",
      "Sandhurst, Sandton,",
      "Johannesburg, Gauteng",
      "2196, South Africa",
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

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-[60px]";

export default function Footer() {
  return (
    <footer
      className={`${inter.className} w-full overflow-hidden bg-[#08173c] text-white`}
    >
      {/* CTA banner */}
      <section className="relative overflow-hidden border-b border-[#1d4b8f]/60 bg-[linear-gradient(90deg,#016bc0_0%,#061d48_10%,#061d48_35%,#0c275e_65%,#153f8c_100%)]">
        <svg
          viewBox="0 0 400 131"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 top-0 h-full w-[400px]"
        >
          <path
            d="M80 131C210 110 310 65 400 0"
            stroke="#3b8cff"
            strokeOpacity=".7"
            strokeWidth="2"
          />
          <path
            d="M120 131C240 112 330 80 400 26"
            stroke="#4aa3ff"
            strokeOpacity=".5"
            strokeWidth="3"
          />
          <path
            d="M180 131C280 115 350 95 400 55"
            stroke="#2f75e8"
            strokeOpacity=".45"
          />
        </svg>

        <div
          className={`${container} relative flex min-h-[131px] flex-col items-start justify-between gap-6 py-7 lg:flex-row lg:items-center`}
        >
          <div className="flex min-w-0 items-center">
            <svg
              viewBox="0 0 48 52"
              fill="none"
              stroke="#35b7f5"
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
            <span className="mx-[33px] hidden h-[62px] w-px shrink-0 bg-white/15 sm:block" />
            <div className="min-w-0">
              <h2
                className={`${jakarta.className} !m-0 !text-2xl !font-bold !leading-9 !tracking-[-0.02em] !text-white sm:!text-[32px] xl:whitespace-nowrap`}
              >
                Ready for billing clarity at global scale?
              </h2>
              <p className="!m-0 !mt-1.5 !text-sm !leading-5 !text-[#d5def0] sm:!text-[15px]">
                Streamline invoices, payments, and financial operations across
                your entities and markets.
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

      <div className="bg-[radial-gradient(ellipse_at_50%_25%,#0a1e49_0%,#08173c_55%,#071433_100%)]">
        {/* Link directory */}
        <nav
          aria-label="Footer"
          className={`${container} grid grid-cols-2 gap-x-[34px] gap-y-9 pb-8 pt-11 md:grid-cols-3 lg:grid-cols-6`}
        >
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3
                className={`${jakarta.className} border-b-2 border-[#1c3f7c] pb-[11px] text-[13px] font-bold uppercase leading-5 tracking-[0.02em]`}
              >
                {group.title}
              </h3>
              <ul className="mt-[18px] space-y-3">
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="block text-sm leading-5 text-[#c3cde4] transition-colors hover:text-white"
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
          <div className="grid grid-cols-1 gap-y-8 border-t border-white/30 py-[18px] sm:grid-cols-2 xl:grid-cols-[298px_repeat(4,minmax(0,1fr))]">
            <div className="sm:col-auto">
              <a
                href="/"
                aria-label="Zoiko Billing Home"
                className="inline-block"
              >
                <Image
                  src="/logo-light.png"
                  alt="Zoiko Billing"
                  width={164}
                  height={60}
                  priority
                  className="h-auto w-[164px]"
                />
              </a>
              <p className="mt-4 max-w-[240px] text-sm leading-[23px] text-[#c3cde4]">
                Global billing and invoicing for invoices, charges, payments,
                reconciliation, and outstanding balances.
              </p>
            </div>

            {offices.map((office) => (
              <div
                key={office.title.join(" ")}
                className="flex gap-2.5 border-white/30 sm:border-l sm:pl-6"
              >
                <MapPin className="mt-px h-[17px] w-[17px] shrink-0 text-[#35b7f5]" />
                <div>
                  <h4
                    className={`${jakarta.className} text-[13px] font-bold uppercase leading-[18px]`}
                  >
                    {office.title.map((part) => (
                      <span key={part} className="block">
                        {part}
                      </span>
                    ))}
                  </h4>
                  <address className="-ml-[27px] mt-3.5 text-sm not-italic leading-[23px] text-[#c3cde4]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            ))}
          </div>

          {/* Company line and socials */}
          <div className="flex flex-col items-start justify-between gap-5 border-t border-white/30 py-[21px] md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2">
              <span className={`${jakarta.className} text-base font-bold`}>
                Zoiko Tech Inc.
              </span>
              <span className="hidden h-6 w-px bg-white/25 sm:block" />
              <p className="text-[13px] text-[#aab6d3]">
                Zoiko Tech Inc. develops and operates Zoiko Billing, a Zoiko
                Group company.
              </p>
            </div>
            <div className="flex gap-[11px]">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Zoiko Billing on ${label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-[#3a5a96] bg-[#0b1f4d]/60 transition-colors hover:border-[#35b7f5] hover:text-[#35b7f5]"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright, legal and language */}
          <div className="flex flex-col items-start justify-between gap-5 border-t border-white/20 pb-[52px] pt-[27px] text-[13px] text-[#aab6d3] lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-y-2">
              <p className="mr-6">
                © 2026 Zoiko Tech Inc. All rights reserved.
              </p>
              <ul className="flex flex-wrap items-center gap-y-2">
                {legalLinks.map(([label, href], index) => (
                  <li
                    key={label}
                    className={
                      index ? "ml-3.5 border-l border-white/20 pl-3.5" : ""
                    }
                  >
                    <a
                      href={href}
                      className="transition-colors hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="footer-language">Language:</label>
              <div className="relative">
                <select
                  id="footer-language"
                  className="h-10 w-[192px] appearance-none rounded-md border border-[#3a5a96] bg-[#0b1f4d] pl-4 pr-9 text-[13px] text-white focus:outline-none focus:ring-2 focus:ring-[#35b7f5]"
                >
                  <option>English (United States)</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
