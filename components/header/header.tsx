"use client";

import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronDown, Globe, Search } from "lucide-react";

import { inter } from "@/styles/fonts";

import ProductDropdown from "./product-dropdown";
import SolutionsDropdown from "./solutions-dropdown";
import GlobalBillingDropdown from "./global-billing-dropdown";
import IntegrationsDropdown from "./integrations-dropdown";
import ResourcesDropdown from "./resources-dropdown";
import CompanyDropdown from "./company-dropdown";

type DropdownKey =
  | "product"
  | "solutions"
  | "global-billing"
  | "integrations"
  | "resources"
  | "company";

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownKey;
}

const navItems: NavItem[] = [
  {
    label: "Product",
    href: "/product",
    dropdown: "product",
  },
  {
    label: "Solutions",
    href: "/solutions",
    dropdown: "solutions",
  },
  {
    label: "Global Billing",
    href: "/global-billing-header",
    dropdown: "global-billing",
  },
  {
    label: "Integrations",
    href: "/integrations",
    dropdown: "integrations",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Resources",
    href: "/resources",
    dropdown: "resources",
  },
  {
    label: "Company",
    href: "/company",
    dropdown: "company",
  },
];

/* ============================================================= */
/* TOPBAR DATA                                                   */
/* ============================================================= */

const supportLinks = [
  {
    label: "Help Center",
    href: "/help-center",
  },
  {
    label: "Contact Support",
    href: "/contact-support",
  },
  {
    label: "Documentation",
    href: "/documentation",
  },
];

/* ============================================================= */
/* SHARED CLASSES                                                */
/* ============================================================= */

const navLinkClass = `
  inline-flex
  items-center
  gap-1.5
  whitespace-nowrap
  text-[13px]
  font-medium
  !text-slate-800
  transition-colors
  hover:!text-blue-600
  min-[1360px]:text-[15px]
  dark:!text-gray-300
  dark:hover:!text-blue-400
`;

const topBarSelectClass = `
  cursor-pointer
  appearance-none
  bg-transparent
  pr-6
  text-sm
  text-white
  focus:outline-none
  focus-visible:underline
  [&>option]:text-slate-900
`;

/* ============================================================= */
/* US FLAG                                                       */
/* ============================================================= */

function UsFlag() {
  return (
    <svg
      viewBox="0 0 24 18"
      aria-hidden="true"
      className="h-[18px] w-6 rounded-[3px]"
    >
      <path fill="#fff" d="M0 0h24v18H0z" />
      <path
        stroke="#d22f3d"
        strokeWidth="2"
        d="M0 1h24M0 5h24M0 9h24M0 13h24M0 17h24"
      />
      <path fill="#28386f" d="M0 0h12v10H0z" />
      <path
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="0 3"
        d="M2 2h9M3.5 5h7M2 8h9"
      />
    </svg>
  );
}

/* ============================================================= */
/* TOPBAR                                                        */
/* ============================================================= */

function TopBar() {
  return (
    <div className={`${inter.className} w-full bg-[#092442] text-white`}>
      <div
        className="
          mx-auto
          flex
          h-11
          w-full
          max-w-[1440px]
          items-center
          justify-between
          gap-4
          px-4
          text-sm
          sm:px-6
          lg:px-8
        "
      >
        {/* Left */}

        <div className="flex min-w-0 items-center gap-3">
          <Globe className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span className="truncate">
            Global Billing &amp; Invoicing Platform
          </span>
        </div>

        {/* Right */}

        <div className="hidden shrink-0 items-center md:flex">
          {/* Support */}

          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex h-11 items-center gap-2.5 text-white"
            >
              Support
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <ul
              className="
                invisible
                absolute
                right-0
                top-full
                z-[60]
                w-48
                rounded-lg
                border
                border-slate-200
                bg-white
                py-2
                opacity-0
                shadow-xl
                transition
                group-focus-within:visible
                group-focus-within:opacity-100
                group-hover:visible
                group-hover:opacity-100
              "
            >
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="
                      block
                      px-4
                      py-2
                      !text-slate-700
                      hover:bg-slate-50
                      hover:!text-blue-600
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Sales */}

          <Link href="/contact" className="ml-7 !text-white hover:underline">
            Contact Sales
          </Link>

          <span className="mx-6 h-5 w-px bg-white/25" />

          {/* Language */}

          <label className="relative flex items-center gap-2.5">
            <UsFlag />
            <select aria-label="Language" className={topBarSelectClass}>
              <option>English (US)</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-0 h-4 w-4"
              aria-hidden="true"
            />
          </label>

          {/* Currency */}

          <label className="relative ml-7 flex items-center">
            <select aria-label="Currency" className={topBarSelectClass}>
              <option>USD ($)</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-0 h-4 w-4"
              aria-hidden="true"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

interface HeaderNavigationProps {
  onSignIn?: () => void;
  onBookDemo?: () => void;
  onCreateAccount?: () => void;
}

export default function HeaderNavigation({
  onSignIn,
  onBookDemo,
  onCreateAccount,
}: HeaderNavigationProps) {
  return (
    <HeaderNavigationInner
      onSignIn={onSignIn}
      onBookDemo={onBookDemo}
      onCreateAccount={onCreateAccount}
    />
  );
}

function HeaderNavigationInner({
  onSignIn,
  onBookDemo,
  onCreateAccount,
}: HeaderNavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [mobileExpandedDropdown, setMobileExpandedDropdown] =
    useState<DropdownKey | null>(null);

  const [activeDropdown, setActiveDropdown] = useState<DropdownKey | null>(
    null,
  );

  const [mountedDropdown, setMountedDropdown] = useState<DropdownKey | null>(
    null,
  );

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dropdownShellWidth =
    mountedDropdown === "global-billing"
      ? "w-[min(80rem,calc(100vw-24px))]"
      : "w-[min(64rem,calc(100vw-24px))]";

  /* ============================================================= */
  /* DROPDOWN FUNCTIONS                                            */
  /* ============================================================= */

  const openDropdown = (menu: DropdownKey) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    setMountedDropdown(menu);
    setActiveDropdown(menu);
  };

  const clearDropdownTimers = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const closeDropdown = () => {
    clearDropdownTimers();

    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;

      hideTimerRef.current = setTimeout(() => {
        setMountedDropdown(null);
        hideTimerRef.current = null;
      }, 220);
    }, 120);
  };

  const closeDropdownImmediately = () => {
    clearDropdownTimers();

    setActiveDropdown(null);
    setMountedDropdown(null);
  };

  const handleLinkSelection = (event: MouseEvent<HTMLElement>) => {
    const target = event.target;

    if (!(target instanceof Element) || !target.closest("a")) {
      return;
    }

    closeDropdownImmediately();
    setMobileMenuOpen(false);
    setMobileExpandedDropdown(null);
  };

  const toggleMobileDropdown = (menu: DropdownKey) => {
    setMobileExpandedDropdown((current) => (current === menu ? null : menu));
  };

  useEffect(() => {
    return () => {
      clearDropdownTimers();
    };
  }, []);

  /* ============================================================= */
  /* DROPDOWN RENDERING                                            */
  /* ============================================================= */

  const renderDropdown = (key: DropdownKey) => {
    switch (key) {
      case "product":
        return <ProductDropdown />;

      case "solutions":
        return <SolutionsDropdown />;

      case "global-billing":
        return <GlobalBillingDropdown />;

      case "integrations":
        return <IntegrationsDropdown />;

      case "resources":
        return <ResourcesDropdown />;

      case "company":
        return <CompanyDropdown />;

      default:
        return null;
    }
  };

  /* ============================================================= */
  /* JSON-LD STRUCTURED DATA                                       */
  /* ============================================================= */

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id":
          "https://zoikobilling.com/blog/how-billing-software-helps-growing-businesses-manage-invoices-payments/#article",
        headline:
          "How Billing Software Helps Growing Businesses Manage Invoices and Payments",
        description:
          "An enterprise analysis on replacing fragmented spreadsheets with a governed billing platform, featuring multi-currency support, maker-checker approvals, and attributable automation.",
        author: {
          "@type": "Organization",
          name: "Zoiko Billing Editorial Team",
          url: "https://zoikobilling.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Zoiko Group",
          logo: {
            "@type": "ImageObject",
            url: "https://zoikobilling.com/assets/logo.png",
          },
        },
        datePublished: "2026-09-15",
        inLanguage: "en-US",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://zoikobilling.com/blog/how-billing-software-helps-growing-businesses-manage-invoices-payments/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Zoiko Billing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Zoiko Billing is a global billing and invoicing platform designed to unify charges, invoices, payments, outstanding balances, and financial records into one controlled platform across customers, currencies, and entities.",
            },
          },
          {
            "@type": "Question",
            name: "How does multi-currency billing software support global growth?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Multi-currency billing software allows expanding businesses to invoice customers in localized currencies, apply jurisdiction-aware tax rules, and consolidate accounts receivable reporting across global entities.",
            },
          },
        ],
      },
    ],
  };

  /* ============================================================= */
  /* HEADER                                                        */
  /* ============================================================= */

  return (
    <>
      {/* ========================================================= */}
      {/* JSON-LD STRUCTURED DATA                                   */}
      {/* ========================================================= */}

      <Script
        id="zoiko-billing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(structuredData)}
      </Script>

      {/* ========================================================= */}
      {/* TOPBAR                                                    */}
      {/* ========================================================= */}

      <TopBar />

      <header
        className={`
          ${inter.className}
          sticky
          top-0
          z-50
          w-full
          border-b
          border-slate-200
          bg-white
          text-slate-900
          shadow-[0_1px_0_rgba(15,23,42,0.02)]
          dark:border-gray-800
          dark:bg-gray-900
          dark:text-white
        `}
      >
        {/* ======================================================= */}
        {/* HEADER MAIN                                             */}
        {/* ======================================================= */}

        <div
          className="
            relative
            mx-auto
            flex
            h-[84px]
            w-full
            max-w-[1440px]
            items-center
            gap-4
            px-4
            sm:px-6
            xl:pl-8
            xl:pr-6
          "
        >
          {/* ===================================================== */}
          {/* LOGO                                                  */}
          {/* ===================================================== */}

          <Link href="/" className="shrink-0" aria-label="Zoiko Billing Home">
            <Image
              src="/zoiko-billing-log.png"
              alt="Zoiko Billing"
              width={112}
              height={42}
              priority
              className="h-auto w-[112px]"
            />
          </Link>

          {/* ===================================================== */}
          {/* DESKTOP NAVIGATION                                    */}
          {/* ===================================================== */}

          <nav
            className="
              hidden
              flex-1
              items-center
              justify-center
              gap-3.5
              min-[1360px]:gap-5
              xl:flex
            "
            aria-label="Main Navigation"
            onClickCapture={handleLinkSelection}
          >
            {navItems.map((item) => {
              if (item.dropdown) {
                const dropdown = item.dropdown;

                return (
                  <div
                    key={item.label}
                    className="relative flex py-2"
                    onMouseEnter={() => openDropdown(dropdown)}
                    onMouseLeave={closeDropdown}
                  >
                    <Link
                      href={item.href}
                      onFocus={() => openDropdown(dropdown)}
                      className={`${navLinkClass} cursor-default`}
                      aria-haspopup="menu"
                      aria-expanded={activeDropdown === dropdown}
                    >
                      <span>{item.label}</span>

                      <ChevronDown
                        className={`
                          h-4
                          w-4
                          transition-transform
                          duration-200
                          ${activeDropdown === dropdown ? "rotate-180" : ""}
                        `}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={navLinkClass}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* ===================================================== */}
          {/* DESKTOP ACTIONS                                       */}
          {/* ===================================================== */}

          <div className="ml-auto hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="/search"
              aria-label="Search"
              className="
                mr-2
                p-2
                !text-slate-900
                transition-colors
                hover:!text-blue-600
                dark:!text-white
              "
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </Link>

            <Link
              href="https://app.zoikobilling.com"
              onClick={onSignIn}
              className={`${navLinkClass} mr-1`}
            >
              Sign In
            </Link>

            <Link
              href="/book-demo"
              onClick={onBookDemo}
              className="
                flex
                h-[46px]
                shrink-0
                items-center
                whitespace-nowrap
                rounded-[10px]
                border
                border-[#0b1f4d]
                px-4
                text-sm
                font-semibold
                !text-[#0b1f4d]
                transition-colors
                hover:bg-slate-50
                dark:border-gray-300
                dark:!text-gray-100
                dark:hover:bg-gray-800
              "
            >
              Book a Demo
            </Link>

            <Link
              href="https://app.zoikobilling.com/register"
              onClick={onCreateAccount}
              className="
                flex
                h-[46px]
                shrink-0
                items-center
                whitespace-nowrap
                rounded-[10px]
                bg-[#0b50f5]
                px-4
                text-sm
                font-semibold
                !text-white
                transition-colors
                hover:bg-blue-500
              "
            >
              Create Account
            </Link>
          </div>

          {/* ===================================================== */}
          {/* MOBILE MENU BUTTON                                    */}
          {/* ===================================================== */}

          <div className="ml-auto flex items-center xl:hidden">
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen((prev) => {
                  if (prev) {
                    setMobileExpandedDropdown(null);
                  }

                  return !prev;
                })
              }
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="
                rounded-md
                p-2
                text-slate-800
                transition-colors
                hover:text-blue-600
                dark:text-gray-200
              "
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* ===================================================== */}
          {/* DESKTOP DROPDOWN                                      */}
          {/* ===================================================== */}

          {mountedDropdown && (
            <div
              className={`
                absolute
                left-1/2
                top-full
                z-50
                hidden
                ${dropdownShellWidth}
                -translate-x-1/2
                -translate-y-2
                px-0
                xl:block
              `}
              onMouseEnter={() => openDropdown(mountedDropdown)}
              onMouseLeave={closeDropdown}
              onClickCapture={handleLinkSelection}
            >
              <div className="pt-2">
                <div
                  className={`
                    origin-top
                    transition-[opacity,transform]
                    duration-200
                    ease-out
                    ${
                      activeDropdown === mountedDropdown
                        ? "translate-y-0 scale-100 opacity-100"
                        : "-translate-y-2 scale-[0.985] opacity-0"
                    }
                  `}
                >
                  {renderDropdown(mountedDropdown)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ======================================================= */}
        {/* DROPDOWN BACKDROP                                       */}
        {/* ======================================================= */}

        {mountedDropdown && (
          <div
            className={`
              absolute
              inset-x-0
              top-full
              z-40
              hidden
              h-screen
              bg-slate-900/50
              backdrop-blur-sm
              transition-opacity
              duration-200
              xl:block
              ${
                activeDropdown === mountedDropdown ? "opacity-100" : "opacity-0"
              }
            `}
            onMouseEnter={closeDropdown}
            onClick={closeDropdownImmediately}
            aria-hidden="true"
          />
        )}

        {/* ======================================================= */}
        {/* MOBILE MENU                                             */}
        {/* ======================================================= */}

        {mobileMenuOpen && (
          <div
            className="
              max-h-[calc(100dvh-128px)]
              overflow-y-auto
              border-t
              border-slate-200
              bg-white
              px-4
              py-6
              shadow-xl
              sm:px-6
              dark:border-gray-800
              dark:bg-gray-900
              xl:hidden
            "
            onClickCapture={handleLinkSelection}
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="
                    border-b
                    border-slate-100
                    dark:border-gray-800
                  "
                >
                  <div className="flex items-center justify-between py-3">
                    <Link
                      href={item.href}
                      className="
                        text-[15px]
                        font-medium
                        !text-slate-800
                        transition-colors
                        hover:!text-blue-600
                        dark:!text-gray-200
                      "
                    >
                      {item.label}
                    </Link>

                    {item.dropdown && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={mobileExpandedDropdown === item.dropdown}
                        onClick={() =>
                          toggleMobileDropdown(item.dropdown as DropdownKey)
                        }
                        className="
                          p-1
                          text-gray-500
                          dark:text-gray-400
                        "
                      >
                        <ChevronDown
                          className={`
                            h-4
                            w-4
                            transition-transform
                            duration-200
                            ${
                              mobileExpandedDropdown === item.dropdown
                                ? "rotate-180"
                                : ""
                            }
                          `}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {item.dropdown &&
                    mobileExpandedDropdown === item.dropdown && (
                      <div
                        className="
                          -mx-4
                          mb-3
                          overflow-x-auto
                          pb-3
                          sm:-mx-6
                        "
                      >
                        <div className="min-w-[640px] px-4 sm:px-6">
                          {renderDropdown(item.dropdown)}
                        </div>
                      </div>
                    )}
                </div>
              ))}
            </nav>

            {/* Mobile Actions */}

            <div
              className="
                mt-4
                flex
                flex-col
                gap-2.5
                border-t
                border-slate-200
                pt-4
                dark:border-gray-800
              "
            >
              <Link
                href="https://app.zoikobilling.com"
                onClick={onSignIn}
                className="
                  block
                  w-full
                  rounded-md
                  border
                  border-slate-300
                  py-2.5
                  text-center
                  font-medium
                  !text-slate-900
                  transition-colors
                  dark:border-gray-700
                  dark:!text-gray-100
                "
              >
                Sign In
              </Link>

              <Link
                href="/book-demo"
                onClick={onBookDemo}
                className="
                  block
                  w-full
                  rounded-md
                  border
                  border-slate-900
                  py-2.5
                  text-center
                  font-medium
                  !text-slate-900
                  transition-colors
                  dark:border-gray-300
                  dark:!text-gray-100
                "
              >
                Book a Demo
              </Link>

              <Link
                href="/create-account"
                onClick={onCreateAccount}
                className="
                  block
                  w-full
                  rounded-md
                  bg-blue-600
                  py-2.5
                  text-center
                  font-medium
                  !text-white
                  transition-colors
                  hover:bg-blue-500
                "
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
