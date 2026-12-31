"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

const steps: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

/** Selection, ARIA wiring and arrow-key movement for a set of tabs sharing one panel. */
export function useTabs(count: number) {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    let next: number;
    if (event.key in steps) next = (active + steps[event.key] + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return {
    active,
    tabProps: (index: number) => ({
      ref: (node: HTMLButtonElement | null) => {
        tabs.current[index] = node;
      },
      type: "button" as const,
      role: "tab",
      id: `${id}-tab-${index}`,
      "aria-selected": index === active,
      "aria-controls": `${id}-panel`,
      tabIndex: index === active ? 0 : -1,
      onClick: () => setActive(index),
      onKeyDown,
    }),
    panelProps: {
      role: "tabpanel",
      id: `${id}-panel`,
      "aria-labelledby": `${id}-tab-${active}`,
      tabIndex: 0,
    },
  };
}
