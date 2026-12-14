import React from 'react';
import Image from 'next/image';
/* eslint-disable @next/next/no-html-link-for-pages */
// Shared Interface for Footer Link Sections
interface FooterLinkGroup {
  title: string;
  links: FooterLinkItem[];
}

interface FooterLinkItem {
  label: string;
  href: string;
}

const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Platform Overview', href: '/platform-overview' },
      { label: 'Customer Records', href: '/customer-records' },
      { label: 'Automation & Workflows', href: '/automation' },
      { label: 'Roles & Approvals', href: '/roles-and-approvals' },
      { label: 'Reporting & Analytics', href: '/reporting-and-analytics' },
      { label: 'Pricing & Plans', href: '/pricing-and-plans' },
      { label: 'Zoiko Billing + Zoiko One', href: '/zoiko-billing-plus-zoiko-one' },
    ],
  },
  {
    title: 'Billing operations',
    links: [
      { label: 'Invoices & Credit Notes', href: '/invoices' },
      { label: 'Charges & Adjustments', href: '/charges-and-adjustments' },
      { label: 'Billing Schedules', href: '/billing-schedules' },
      { label: 'Documents & Delivery', href: '/documents-and-delivery' },
      { label: 'Accounts Receivable', href: '/accounts-receivable' },
      { label: 'Payments & Reconciliation', href: '/payments-and-reconcilliation' },
      { label: 'Outstanding Balances', href: '/outstanding-balances' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Finance & Accounts Receivable', href: '/finance-and-account-receivable' },
      { label: 'Revenue Operations', href: '/revenue-operations' },
      { label: 'Small Businesses', href: '/small-businesses' },
      { label: 'Professional Services', href: '/professional-services' },
      { label: 'Agencies', href: '/agencies' },
      { label: 'SaaS & Digital Services', href: '/saas-and-digital-services' },
      { label: 'Enterprise Organizations', href: '/enterprise-organizations' },
    ],
  },
  {
    title: 'Global billing',
    links: [
      { label: 'Global Billing Overview', href: '/global-billing' },
      { label: 'Multi-Currency Billing', href: '/multi-currency' },
      { label: 'Multi-Entity Billing', href: '/multi-entity-billing' },
      { label: 'Localized Documents', href: '/localized-documents' },
      { label: 'Entity-Level Controls', href: '/entity-level-controls' },
      { label: 'Jurisdiction Availability', href: '/jurisdiction-availability' },
      { label: 'Supported Languages', href: '/supported-languages' },
      { label: 'Local Payment', href: '/local-payment' },
    ],
  },
  {
    title: 'Integrations',
    links: [
      { label: 'Integrations Directory', href: '/integrations-directory' },
      { label: 'Payment Providers', href: '/payment-providers' },
      { label: 'Accounting & ERP', href: '/accounting-and-erp' },
      { label: 'CRM Platforms', href: '/crm-platforms' },
      { label: 'Banking & Reconciliation', href: '/banking-and-reconciliation' },
      { label: 'Zoiko Ecosystem', href: '/ecosystem' },
      { label: 'Integration Availability', href: '/integration-availability' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'API Overview', href: '/developers-api-overview' },
      { label: 'API Documentation', href: '/developers-api-documentation' },
      { label: 'Authentication', href: '/developers-authentication' },
      { label: 'Webhooks', href: '/developers-webhooks' },
      { label: 'Developer Sandbox', href: '/developer-sandbox' },
      { label: 'SDKs & Examples', href: '/sdks-and-examples' },
      { label: 'Build an Integration', href: '/developers-build-an-integration' },
    ],
  },
 {
  title: 'Resources',
  links: [
    { label: 'Resource Center', href: '/resource-center' },
    { label: 'Billing Guides', href: '/billing-guides' },
    { label: 'Templates', href: '/templates' },
    { label: 'Billing Glossary', href: '/billing-glossary' },
    { label: 'Reports & insights', href: '/reports-and-insights' },
    { label: 'Customer Stories', href: '/customer-stories' },
    { label: 'Webinar & Events', href: '/webinar-and-events' },
    { label: 'Product Updates', href: '/product-updates' },
  ],
},
{
  title: 'Customer support',
  links: [
    { label: 'Help Center', href: '/help-center' },
    { label: 'Documentation', href: '/documentation' },
    { label: 'Contact Support', href: '/contact-support' },
    { label: 'Implementation Guidance', href: '/implementation-guidance' },
    { label: 'Account Access', href: '/account-access' },
    { label: 'Billing Support', href: '/billing-support' },
    { label: 'Integration Support', href: '/integration-support' },
    { label: 'Support Policy', href: '/support-policy' },
  ],
},
{
  title: 'Trust & Security',
  links: [
    { label: 'Security Overview', href: '/security-overview' },
    { label: 'Trust Center', href: '/trust-center' },
    { label: 'System Status', href: '/system-status' },
    { label: 'Privacy & Data Governance', href: '/privacy-and-data-governance' },
    { label: 'Business Continuity', href: '/business-continuity' },
    { label: 'Responsible Disclosure', href: '/responsible-disclosure' },
    { label: 'Security Advisories', href: '/security-advisories' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
},
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Why Zoiko Billing', href: '/why-zoiko-billing' },
      { label: 'Zoiko Group', href: '/zoiko-group' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'Careers', href: '/careers' },
      { label: 'Newsroom', href: '/newsroom' },
      { label: 'Blog', href: '/blog/how-billing-software-helps-growing-businesses-manage-invoices-payments' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Partners & Connect',
    links: [
     
      { label: 'Partner Program', href: '/partner-programme' },
      { label: 'Technology Partners', href: '/technology-partners' },
      { label: 'Become a Partner', href: '/become-a-partner' },
      { label: 'Submit an Integrations', href: '/submit-an-integration' },
      { label: 'Partner Portal', href: '/partner-portal' },
      { label: 'Sales Enquiries', href: '/sales-enquiries' },
    ],
  },
  {
    title: 'Legal Corporate',
    links: [
      { label: 'Terms of User', href: '/terms-of-user' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Cookie Policy', href: '/cookie-policy' },
      { label: 'Acceptable Use Policy', href: 'acceptable-use-policy' },
      { label: 'Data Processing Addendum', href: '/data-processing-addendum' },
      { label: 'Subprocessors', href: '/subprocessors' },
      { label: 'Legal Notices', href: '/legal-notices' },
      { label: 'Sitemap', href: '/sitemap' },
    ],
  },
];

interface SocialLink {
  label: string;
  href: string;
  path: string;
}

const socialLinks: SocialLink[] = [
  {
    label: 'X (Twitter)',
    href: 'https://x.com/ZoikoBilling',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/zoikobilling',
    path: 'M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/zoikobilling/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.414.56.218.96.478 1.38.898.42.42.68.82.898 1.38.165.422.36 1.057.414 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.414 2.227a3.72 3.72 0 0 1-.898 1.38 3.72 3.72 0 0 1-1.38.898c-.422.165-1.057.36-2.227.414-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.414a3.72 3.72 0 0 1-1.38-.898 3.72 3.72 0 0 1-.898-1.38c-.165-.422-.36-1.057-.414-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.414-2.227.218-.56.478-.96.898-1.38.42-.42.82-.68 1.38-.898.422-.165 1.057-.36 2.227-.414 1.266-.058 1.646-.07 4.85-.07M12 0C8.741 0 8.333.014 7.053.072 5.775.13 4.903.333 4.14.63a5.88 5.88 0 0 0-2.126 1.384A5.88 5.88 0 0 0 .63 4.14C.333 4.903.13 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.058 1.278.261 2.15.558 2.913a5.88 5.88 0 0 0 1.384 2.126A5.88 5.88 0 0 0 4.14 23.37c.763.297 1.635.5 2.913.558C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c1.278-.058 2.15-.261 2.913-.558a5.88 5.88 0 0 0 2.126-1.384 5.88 5.88 0 0 0 1.384-2.126c.297-.763.5-1.635.558-2.913.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.278-.261-2.15-.558-2.913a5.88 5.88 0 0 0-1.384-2.126A5.88 5.88 0 0 0 19.86.63C19.097.333 18.225.13 16.947.072 15.667.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/zoikobilling/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@ZoikoBilling',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z',
  },
  {
    label: 'Pinterest',
    href: 'https://www.pinterest.com/zoikobilling/',
    path: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0Z',
  },
];

export default function ZoikoBillingPage() {
  return (
    <div className="min-h-screen bg-sky-950 text-white font-sans selection:bg-cyan-500 selection:text-sky-950">
      
      {/* Hero Banner Section */}
      <section className="relative w-full bg-gradient-to-b from-cyan-500 to-blue-600 overflow-hidden py-16 md:py-24 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-4xl lg:text-4xl font-medium leading-tight tracking-wide font-sans">
              Billing clarity from invoice <br className="hidden sm:inline" />
              to payment.
            </div>
            <p className="!text-white text-lg sm:text-xl font-normal leading-relaxed max-w-2xl font-sans">
              Create invoices, manage charges, track payments, and maintain
              control over outstanding balances.
              <br />
              <br />
              Available as standalone SaaS or as an integrated component of
              Zoiko One.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="/create-account"
                className="px-8 py-3.5 bg-white hover:bg-slate-100 !text-slate-950 font-medium text-lg rounded-xl shadow-md transition-all focus:outline-none"
              >
                Create Account
              </a>
              <a
                href="/book-demo"
                className="px-6 py-3.5 border border-white hover:bg-white/10 !text-white font-medium text-lg rounded-xl shadow-md transition-all focus:outline-none"
              >
                Book Demo
              </a>
            <a
                href="pricing"
                className="px-6 py-3.5 border border-white/50 hover:bg-white/10 text-white font-medium text-lg rounded-xl shadow-md transition-all focus:outline-none"
              >
                View Pricing
            </a>  
            </div>
          </div>

          {/* Hero Image Right */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/images/Frame 23.png"
              alt="Zoiko Billing Interface Preview"
              className="w-full max-w-lg h-auto rounded-2xl shadow-2xl object-cover border border-white/20"
            />
          </div>
        </div>
      </section>

      {/* Navigation Directory Links */}
      <section className="max-w-7xl mx-auto px-6 lg:px-16 py-16 space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {footerLinkGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-sky-300 text-sm font-semibold font-mono uppercase tracking-wider border-b border-sky-800/60 pb-2">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`block py-0.5 text-sm font-normal leading-relaxed transition-colors ${
                        link.label === 'Platform Overview'
                          ? 'text-white hover:text-cyan-300'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Corporate Headquarters Information */}
        <div className="border-t border-white/20 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="w-36 h-20 bg-white rounded-2xl flex items-center justify-center p-3 shadow-md">
                <a href="/" className="shrink-0" aria-label="Zoiko Billing Home">
          <Image
            src="/images/zoikobilling-logo-svg 1.png"
            alt="Zoiko Billing"
            width={132}
            height={40}
            priority
            className="h-auto w-[112px] sm:w-[122px]"
          />
        </a>
            </div>
            <p className="text-white/60 text-base leading-relaxed max-w-sm">
              Governed billing operations for invoices, charges, payments,
              reconciliation, and outstanding balances.
            </p>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Zoiko Billing on ${social.label}`}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Headquarters Addresses */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h4 className="text-cyan-400 text-sm font-semibold font-mono uppercase tracking-wider">
                Headquarters
              </h4>
              <p className="text-neutral-300 text-base leading-relaxed">
                1401 21st Street, Suite R <br />
                Sacramento, California, <br />
                United States
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-cyan-400 text-sm font-semibold font-mono uppercase tracking-wider">
                European Headquarters
              </h4>
              <p className="text-neutral-300 text-base leading-relaxed">
                167-169 Great Portland Street 5th Floor, <br />
                London W1W 5PF United Kingdom
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer Banner */}
      <footer className="w-full bg-slate-900 border-t border-white/10 py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Top Line Corporate Notes */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-slate-400 text-sm">
            <span className="font-semibold text-slate-200">Zoiko Tech Inc.</span>
            <span>·</span>
            <span>Developer and operator of Zoiko Billing.</span>
            <span>·</span>
            <span>A Zoiko Group company.</span>
          </div>

          {/* Bottom Copyright & Legal Settings */}
          <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-slate-400">
            <p className="text-center lg:text-left">
              © 2026 Zoiko Billing Inc. All rights reserved. Zoiko Billing is a
              product of Zoiko Tech Inc., part of Zoiko Group.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#privacy" className="hover:text-slate-200 transition-colors">
                Privacy Policy
              </a>
              <span>·</span>
              <a href="#terms" className="hover:text-slate-200 transition-colors">
                Website Terms
              </a>
              <span>·</span>
              <a href="#cookies" className="hover:text-slate-200 transition-colors">
                Cookie Policy
              </a>
              <span>·</span>
              <button type="button" className="hover:text-slate-200 transition-colors">
                Cookie Settings
              </button>
              <span>·</span>
              <a href="#accessibility" className="hover:text-slate-200 transition-colors">
                Accessibility
              </a>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-2">
              <span>Language:</span>
              <select className="bg-slate-800 text-slate-200 text-xs rounded-lg px-3 py-1.5 border border-white/15 focus:outline-none">
                <option>English (United States)</option>
              </select>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
