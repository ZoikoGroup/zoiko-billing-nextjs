"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

import { POPULAR_PAGES, SEARCH_PAGES } from "./navigation-data";
import styles from "./header.module.css";

const MAX_RESULTS = 8;

function findPages(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return SEARCH_PAGES.filter((page) => {
    const text = `${page.label} ${page.section} ${page.href}`.toLowerCase();
    return words.every((word) => text.includes(word));
  })
    .sort(
      (a, b) =>
        Number(b.label.toLowerCase().startsWith(words[0])) -
        Number(a.label.toLowerCase().startsWith(words[0])),
    )
    .slice(0, MAX_RESULTS);
}

export default function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = findPages(query);
  const searching = query.trim() !== "";

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div id="site-search" className={styles.searchPanel}>
      <div className={styles.searchInner}>
        <form
          role="search"
          className={styles.searchBox}
          onSubmit={(event) => {
            event.preventDefault();
            if (results.length === 0) return;
            router.push(results[0].href);
            onClose();
          }}
        >
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search public pages"
            aria-label="Search public pages"
            autoComplete="off"
          />
          <button type="button" aria-label="Close search" onClick={onClose}>
            <X size={17} aria-hidden="true" />
          </button>
        </form>

        <div className={styles.searchLabel} role="status">
          {!searching
            ? "Popular pages"
            : results.length > 0
              ? "Matching pages"
              : "No matching pages"}
        </div>

        {searching ? (
          <ul className={styles.searchResults}>
            {results.map((page) => (
              <li key={`${page.label}${page.href}`}>
                <Link href={page.href} onClick={onClose}>
                  {page.label}
                  <span>{page.section}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.pills}>
            {POPULAR_PAGES.map((page) => (
              <Link key={page.label} href={page.href} onClick={onClose}>
                {page.label}
              </Link>
            ))}
          </div>
        )}

        <p className={styles.searchNote}>
          Search covers public pages only — never account or tenant data.
        </p>
      </div>
    </div>
  );
}
