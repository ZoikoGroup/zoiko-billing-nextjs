"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, ChevronDown, X } from "lucide-react";

import {
  BOOK_DEMO_URL,
  CREATE_ACCOUNT_URL,
  NAV_ITEMS,
  SIGN_IN_URL,
} from "./navigation-data";
import styles from "./header.module.css";

/**
 * Mounted only while open. The native modal dialog keeps focus inside the
 * drawer, closes on Escape and returns focus to the "Open menu" button.
 */
export default function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    closeRef.current?.focus();

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // The drawer does not exist at desktop widths.
    const desktop = window.matchMedia("(min-width: 1180px)");
    const onChange = () => desktop.matches && dialog.close();
    desktop.addEventListener("change", onChange);

    return () => {
      desktop.removeEventListener("change", onChange);
      root.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as Element;
    if (target === event.currentTarget || target.closest("a")) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-label="Menu"
      onClick={handleClick}
      onClose={(event) => {
        // Ignore the queued event from a cleanup that was followed by a re-open.
        if (!event.currentTarget.open) onClose();
      }}
    >
      <div className={styles.drawerFrame}>
        <div className={styles.drawerHead}>
          <Link href="/" aria-label="Zoiko Billing home">
            <Image
              src="/zoiko-billing-log.png"
              alt=""
              width={112}
              height={40}
              className={styles.logo}
            />
          </Link>
          <button
            ref={closeRef}
            type="button"
            className={styles.drawerClose}
            aria-label="Close menu"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.drawerBody} aria-label="Mobile">
          {NAV_ITEMS.map((item) => {
            if (!item.menu) {
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={styles.drawerTab}
                >
                  {item.label}
                </Link>
              );
            }

            const open = expanded === item.key;
            const sectionId = `drawer-${item.key}`;
            return (
              <div key={item.key}>
                <button
                  type="button"
                  className={styles.drawerTab}
                  aria-expanded={open}
                  aria-controls={open ? sectionId : undefined}
                  onClick={() => setExpanded(open ? null : item.key)}
                >
                  {item.label}
                  <ChevronDown className={styles.chevron} aria-hidden="true" />
                </button>

                {open && (
                  <div id={sectionId} className={styles.drawerSection}>
                    <Link
                      href={item.href}
                      className={`${styles.drawerLink} ${styles.drawerOverview}`}
                      aria-label={`${item.label} overview`}
                    >
                      Overview
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {item.menu.groups.map((group) => (
                      <div key={group.title}>
                        <div className={styles.drawerGroup}>{group.title}</div>
                        {group.links.map((link) =>
                          link.href ? (
                            <Link
                              key={link.label}
                              href={link.href}
                              className={styles.drawerLink}
                            >
                              {link.label}
                              {link.note && (
                                <span className={styles.linkNote}>
                                  {link.note}
                                </span>
                              )}
                            </Link>
                          ) : (
                            <span
                              key={link.label}
                              className={`${styles.drawerLink} ${styles.gated}`}
                            >
                              {link.label}
                              <span className={styles.gatedNote}>
                                Not yet available
                              </span>
                            </span>
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className={styles.drawerFoot}>
          <Link href={BOOK_DEMO_URL} className={styles.primaryButton}>
            Book a Demo
          </Link>
          <Link href={CREATE_ACCOUNT_URL} className={styles.secondaryButton}>
            Create Account
          </Link>
          <Link href={SIGN_IN_URL} className={styles.drawerSignIn}>
            Sign In
          </Link>
        </div>
      </div>
    </dialog>
  );
}
