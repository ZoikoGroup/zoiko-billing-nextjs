"use client";

import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronDown, Menu as MenuIcon, Search } from "lucide-react";

import { inter } from "@/styles/fonts";

import MegaPanel from "./mega-panel";
import MobileDrawer from "./mobile-drawer";
import SearchPanel from "./search-panel";
import TopBar from "./top-bar";
import {
  BOOK_DEMO_URL,
  CREATE_ACCOUNT_URL,
  NAV_ITEMS,
  SIGN_IN_URL,
} from "./navigation-data";
import styles from "./header.module.css";

/** Grace period so brief pointer slips do not close an open dropdown. */
const CLOSE_DELAY_MS = 150;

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

export default function HeaderNavigation() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** A clicked menu stays open when the pointer leaves; a hovered one does not. */
  const pinned = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const showMenu = (key: string, pin: boolean) => {
    cancelClose();
    pinned.current = pin;
    setSearchOpen(false);
    setOpenMenu(key);
  };

  const closeMenu = () => {
    cancelClose();
    pinned.current = false;
    setOpenMenu(null);
  };

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!openMenu && !searchOpen) return;

    const closeAll = () => {
      pinned.current = false;
      setOpenMenu(null);
      setSearchOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (searchOpen) {
        searchButtonRef.current?.focus();
      } else if (headerRef.current?.contains(document.activeElement)) {
        document.getElementById(`nav-tab-${openMenu}`)?.focus();
      }
      closeAll();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, searchOpen]);

  const handleNavClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest("a")) closeMenu();
  };

  return (
    <>
      <Script
        id="zoiko-billing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(structuredData)}
      </Script>

      <div className={`${inter.className} contents`}>
        <TopBar />

        <header ref={headerRef} className={styles.header}>
          <div className={styles.bar}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Zoiko Billing home"
              onClick={closeMenu}
            >
              <Image
                src="/zoiko-billing-log.png"
                alt=""
                width={112}
                height={40}
                priority
                className={styles.logo}
              />
            </Link>

            <nav
              className={styles.nav}
              aria-label="Main navigation"
              onClick={handleNavClick}
            >
              {NAV_ITEMS.map((item) => {
                if (!item.menu) {
                  return (
                    <div key={item.key} className={styles.navEntry}>
                      <Link href={item.href} className={styles.tab}>
                        {item.label}
                      </Link>
                    </div>
                  );
                }

                const open = openMenu === item.key;
                const panelId = `nav-panel-${item.key}`;
                return (
                  <div
                    key={item.key}
                    className={styles.navEntry}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "mouse") return;
                      if (open) cancelClose();
                      else showMenu(item.key, false);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType !== "mouse" || pinned.current) {
                        return;
                      }
                      cancelClose();
                      closeTimer.current = setTimeout(
                        () => setOpenMenu(null),
                        CLOSE_DELAY_MS,
                      );
                    }}
                    onBlur={(event) => {
                      const next = event.relatedTarget;
                      if (open && next && !event.currentTarget.contains(next)) {
                        closeMenu();
                      }
                    }}
                  >
                    <button
                      id={`nav-tab-${item.key}`}
                      type="button"
                      className={styles.tab}
                      aria-expanded={open}
                      aria-controls={open ? panelId : undefined}
                      onClick={() => {
                        if (open && pinned.current) closeMenu();
                        else showMenu(item.key, true);
                      }}
                    >
                      {item.label}
                      <ChevronDown
                        className={styles.chevron}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <MegaPanel id={panelId} item={item} menu={item.menu} />
                    )}
                  </div>
                );
              })}
            </nav>

            <div className={styles.actions}>
              <button
                ref={searchButtonRef}
                type="button"
                className={styles.iconButton}
                aria-label="Search"
                aria-expanded={searchOpen}
                aria-controls={searchOpen ? "site-search" : undefined}
                onClick={() => {
                  closeMenu();
                  setSearchOpen((value) => !value);
                }}
              >
                <Search size={18} aria-hidden="true" />
              </button>
              <Link href={SIGN_IN_URL} className={styles.signIn}>
                Sign In
              </Link>
              <Link href={BOOK_DEMO_URL} className={styles.secondaryButton}>
                Book a Demo
              </Link>
              <Link href={CREATE_ACCOUNT_URL} className={styles.primaryButton}>
                Create Account
              </Link>
              <button
                type="button"
                className={`${styles.iconButton} ${styles.menuButton}`}
                aria-label="Open menu"
                aria-haspopup="dialog"
                onClick={() => {
                  setSearchOpen(false);
                  setDrawerOpen(true);
                }}
              >
                <MenuIcon size={22} aria-hidden="true" />
              </button>
            </div>
          </div>

          {searchOpen && (
            <SearchPanel
              onClose={() => {
                setSearchOpen(false);
                searchButtonRef.current?.focus();
              }}
            />
          )}
          {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
        </header>
      </div>
    </>
  );
}
