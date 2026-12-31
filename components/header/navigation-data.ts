import {
  BookOpen,
  Briefcase,
  Building2,
  FileText,
  Layers,
  LayoutGrid,
  Lock,
  Map as MapIcon,
  Plug,
  Repeat,
  Rocket,
  Scale,
  Shield,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SIGN_IN_URL = "https://app.zoikobilling.com";
export const CREATE_ACCOUNT_URL = "https://app.zoikobilling.com/register";
export const BOOK_DEMO_URL = "/book-demo";
export const CONTACT_SALES_URL = "/sales-enquiries";

export type MenuLink = {
  label: string;
  /** Leave out until the page is released: the item then shows as "Not yet available". */
  href?: string;
  note?: string;
};

export type MenuGroup = {
  title: string;
  icon: LucideIcon;
  links: MenuLink[];
};

export type Menu = {
  summary: string;
  groups: MenuGroup[];
  feature: {
    image: string;
    title: string;
    text: string;
    cta: string;
    href: string;
  };
};

export type NavItem = {
  key: string;
  label: string;
  href: string;
  menu?: Menu;
};

export const NAV_ITEMS: NavItem[] = [
  {
    key: "product",
    label: "Product",
    href: "/product",
    menu: {
      summary:
        "Everything you need to invoice, collect and report — in one platform.",
      groups: [
        {
          title: "Billing & collections",
          icon: FileText,
          links: [
            { label: "Invoices", href: "/invoices" },
            {
              label: "Payments & reconciliation",
              href: "/payments-and-reconcilliation",
            },
            { label: "Accounts receivable", href: "/accounts-receivable" },
            { label: "Credit notes & refunds", href: "/invoices" },
          ],
        },
        {
          title: "Recurring revenue",
          icon: Repeat,
          links: [
            { label: "Subscriptions", href: "/saas-and-digital-services" },
            { label: "Recurring billing", href: "/billing-schedules" },
            {
              label: "Usage-based billing",
              href: "/charges-and-adjustments",
              note: "Availability varies",
            },
          ],
        },
        {
          title: "Finance controls",
          icon: Shield,
          links: [
            { label: "Reporting & audit", href: "/reporting-and-analytics" },
            { label: "Multi-entity controls", href: "/entity-level-controls" },
            { label: "Roles & permissions", href: "/roles-and-approvals" },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/product.webp",
        title: "Product tour",
        text: "See how invoices, payments and reporting connect.",
        cta: "See It in Action",
        href: "/demo-library",
      },
    },
  },
  {
    key: "solutions",
    label: "Solutions",
    href: "/solutions",
    menu: {
      summary: "Ways teams of every size use Zoiko Billing.",
      groups: [
        {
          title: "By team",
          icon: Users,
          links: [
            { label: "Finance teams", href: "/finance-and-account-receivable" },
            { label: "Operations", href: "/revenue-operations" },
            {
              label: "Founders & small businesses",
              href: "/founders-and-owners",
            },
          ],
        },
        {
          title: "By use case",
          icon: Target,
          links: [
            { label: "Global invoicing", href: "/global-billing" },
            {
              label: "Subscription businesses",
              href: "/saas-and-digital-services",
            },
            { label: "Multi-company groups", href: "/multi-entity-billing" },
          ],
        },
        {
          title: "By industry",
          icon: LayoutGrid,
          links: [
            { label: "SaaS & technology", href: "/saas-and-digital-services" },
            { label: "Professional services", href: "/professional-services" },
            { label: "Agencies", href: "/agencies" },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/solutions.webp",
        title: "Not sure where to start?",
        text: "Tell our team how you bill today and what you need next.",
        cta: "Contact Sales",
        href: CONTACT_SALES_URL,
      },
    },
  },
  {
    key: "global-billing",
    label: "Global Billing",
    href: "/global-billing-header",
    menu: {
      summary: "Bill across currencies, entities and markets.",
      groups: [
        {
          title: "International operations",
          icon: MapIcon,
          links: [
            { label: "Multi-currency billing", href: "/multi-currency" },
            { label: "Multi-entity operations", href: "/multi-entity-billing" },
            { label: "Localized invoices", href: "/localized-documents" },
          ],
        },
        {
          title: "Taxes & compliance",
          icon: Scale,
          links: [
            { label: "Tax overview", href: "/indirect-tax" },
            { label: "UK VAT" },
            { label: "Australia GST" },
            { label: "India GST" },
          ],
        },
        {
          title: "Trust & transparency",
          icon: Lock,
          links: [
            { label: "Data protection", href: "/privacy-and-data-governance" },
            { label: "Audit trails", href: "/strengthen-auditability" },
            { label: "Supported countries", href: "/supported-countries" },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/global-billing.webp",
        title: "Country tax packs",
        text: "Released country by country. Each page shows its current status before you rely on it.",
        cta: "Tax overview",
        href: "/indirect-tax",
      },
    },
  },
  {
    key: "integrations",
    label: "Integrations",
    href: "/integrations",
    menu: {
      summary: "Connect billing to the tools and teams around it.",
      groups: [
        {
          title: "Zoiko ecosystem",
          icon: Layers,
          links: [
            { label: "ZoikoSuite", href: "/ecosystem" },
            { label: "Zoiko HR", href: "/ecosystem" },
            { label: "Zoiko Payroll", href: "/ecosystem" },
          ],
        },
        {
          title: "Financial connections",
          icon: Plug,
          links: [
            { label: "Stripe" },
            { label: "Accounting exports", href: "/accounting-and-erp" },
            { label: "API & webhooks" },
          ],
        },
        {
          title: "Enablement",
          icon: Wrench,
          links: [
            { label: "Integration directory", href: "/integrations-directory" },
            {
              label: "Implementation services",
              href: "/implementation-guidance",
            },
            { label: "Developer documentation" },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/integrations.webp",
        title: "Zoiko ecosystem",
        text: "ZoikoSuite, Zoiko HR and Zoiko Payroll pathways. Live status is confirmed on each integration page.",
        cta: "Integration directory",
        href: "/integrations-directory",
      },
    },
  },
  { key: "pricing", label: "Pricing", href: "/pricing" },
  {
    key: "resources",
    label: "Resources",
    href: "/resources",
    menu: {
      summary: "Guides, help and evidence for your evaluation.",
      groups: [
        {
          title: "Learn",
          icon: BookOpen,
          links: [
            { label: "Guides", href: "/billing-guides" },
            { label: "Blog & insights", href: "/blog" },
            { label: "Global billing glossary", href: "/billing-glossary" },
          ],
        },
        {
          title: "Get started",
          icon: Rocket,
          links: [
            { label: "Product tour", href: "/demo-library" },
            { label: "Help center", href: "/help-center" },
            { label: "Documentation" },
          ],
        },
        {
          title: "Evidence",
          icon: Shield,
          links: [
            { label: "Security", href: "/security-overview" },
            { label: "Legal & privacy", href: "/legal-notices" },
            { label: "Status" },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/resources.webp",
        title: "Help center",
        text: "Answers about invoicing, payments and account setup.",
        cta: "Visit the help center",
        href: "/help-center",
      },
    },
  },
  {
    key: "company",
    label: "Company",
    href: "/company",
    menu: {
      summary: "Who we are and how to work with us.",
      groups: [
        {
          title: "About Zoiko",
          icon: Building2,
          links: [
            { label: "About us", href: "/about" },
            { label: "Group ecosystem", href: "/zoiko-group" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          title: "Work with us",
          icon: Briefcase,
          links: [
            { label: "Contact Sales", href: CONTACT_SALES_URL },
            { label: "Partners" },
            { label: "Careers" },
          ],
        },
        {
          title: "Governance",
          icon: Scale,
          links: [
            { label: "Privacy policy", href: "/privacy-policy" },
            { label: "Terms", href: "/terms-of-user" },
            {
              label: "Cookie settings",
              href: "/cookie-policy#consent-settings",
            },
          ],
        },
      ],
      feature: {
        image: "/images/dropdown/company.webp",
        title: "Part of the Zoiko group",
        text: "Zoiko Billing works alongside other Zoiko products.",
        cta: "Group ecosystem",
        href: "/zoiko-group",
      },
    },
  },
];

export const POPULAR_PAGES = [
  { label: "Invoices", href: "/invoices" },
  { label: "Subscriptions", href: "/saas-and-digital-services" },
  { label: "Multi-currency billing", href: "/multi-currency" },
  { label: "Pricing", href: "/pricing" },
  { label: "Help center", href: "/help-center" },
];

export type SearchPage = { label: string; href: string; section: string };

/** Released public pages that are not linked from a menu but should be findable. */
const EXTRA_SEARCH_PAGES: SearchPage[] = [
  { label: "Platform overview", href: "/platform-overview", section: "Product" },
  { label: "Customer records", href: "/customer-records", section: "Product" },
  { label: "Automation & workflows", href: "/automation", section: "Product" },
  { label: "Charges & adjustments", href: "/charges-and-adjustments", section: "Product" },
  { label: "Billing schedules", href: "/billing-schedules", section: "Product" },
  { label: "Documents & delivery", href: "/documents-and-delivery", section: "Product" },
  { label: "Outstanding balances", href: "/outstanding-balances", section: "Product" },
  { label: "Find your solution", href: "/find-your-solution", section: "Solutions" },
  { label: "Small businesses", href: "/small-businesses", section: "Solutions" },
  { label: "Enterprise organizations", href: "/enterprise-organizations", section: "Solutions" },
  { label: "Developers & IT", href: "/developers-and-it", section: "Solutions" },
  { label: "Standardise billing control", href: "/standardise-billing-control", section: "Solutions" },
  { label: "Global capabilities", href: "/global-capabilities", section: "Global Billing" },
  { label: "Global billing guide", href: "/global-billing-guide", section: "Global Billing" },
  { label: "Multi-entity guide", href: "/multi-entity-guide", section: "Global Billing" },
  { label: "Tax & compliance guide", href: "/tax-compliance-guide", section: "Global Billing" },
  { label: "FX management", href: "/fx-management", section: "Global Billing" },
  { label: "Currency control", href: "/currency-control", section: "Global Billing" },
  { label: "Multi-currency pricing", href: "/multi-currency-pricing", section: "Global Billing" },
  { label: "Inter-entity billing", href: "/inter-entity-billing", section: "Global Billing" },
  { label: "Local payment methods", href: "/local-payment-methods", section: "Global Billing" },
  { label: "Local compliance", href: "/local-compliance", section: "Global Billing" },
  { label: "Tax configuration", href: "/tax-configuration", section: "Global Billing" },
  { label: "Jurisdiction availability", href: "/jurisdiction-availability", section: "Global Billing" },
  { label: "Supported languages", href: "/supported-languages", section: "Global Billing" },
  { label: "Payment providers", href: "/payment-providers", section: "Integrations" },
  { label: "CRM platforms", href: "/crm-platforms", section: "Integrations" },
  { label: "Banking & reconciliation", href: "/banking-and-reconciliation", section: "Integrations" },
  { label: "Integration availability", href: "/integration-availability", section: "Integrations" },
  { label: "Integration support", href: "/integration-support", section: "Integrations" },
  { label: "Resource center", href: "/resource-center", section: "Resources" },
  { label: "Templates", href: "/templates", section: "Resources" },
  { label: "Reports & insights", href: "/reports-and-insights", section: "Resources" },
  { label: "Customer stories", href: "/customer-stories", section: "Resources" },
  { label: "Webinars & events", href: "/webinar-and-events", section: "Resources" },
  { label: "Product updates", href: "/product-updates", section: "Resources" },
  { label: "Contact support", href: "/contact-support", section: "Support" },
  { label: "Billing support", href: "/billing-support", section: "Support" },
  { label: "Account access", href: "/account-access", section: "Support" },
  { label: "Trust center", href: "/trust-center", section: "Resources" },
  { label: "Accessibility", href: "/accessibility", section: "Company" },
  { label: "Why Zoiko Billing", href: "/why-zoiko-billing", section: "Company" },
  { label: "Leadership", href: "/leadership", section: "Company" },
  { label: "Newsroom", href: "/newsroom", section: "Company" },
  { label: "Book a demo", href: BOOK_DEMO_URL, section: "Company" },
];

export const SEARCH_PAGES: SearchPage[] = (() => {
  const pages: SearchPage[] = [];
  for (const item of NAV_ITEMS) {
    pages.push({
      label: item.menu ? `${item.label} overview` : item.label,
      href: item.href,
      section: item.label,
    });
    for (const group of item.menu?.groups ?? []) {
      for (const link of group.links) {
        if (link.href) {
          pages.push({ label: link.label, href: link.href, section: item.label });
        }
      }
    }
  }
  pages.push(...EXTRA_SEARCH_PAGES);

  const seen = new Set<string>();
  return pages.filter((page) => {
    const id = `${page.label.toLowerCase()}|${page.href}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
})();
