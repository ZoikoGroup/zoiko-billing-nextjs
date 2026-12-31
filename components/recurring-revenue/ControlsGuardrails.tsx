"use client";

import React, { useState } from "react";
import {
  UserCheck,
  Lock,
  History,
  Bell,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

interface ControlItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon:
    | "approvals"
    | "permissions"
    | "visibility"
    | "communication"
    | "cancellation";
}

interface ChangeEvent {
  readonly id: string;
  readonly day: string;
  readonly title: string;
  readonly actorBadge: string;
  readonly actorTone: "person" | "system" | "rule";
  readonly actorNote: string;
  readonly statusLabel: string;
  readonly statusTone:
    | "active"
    | "pending"
    | "approved"
    | "notice"
    | "business"
    | "handed";
}

const CONTROLS = [
  {
    id: "approvals",
    title: "Approvals",
    description:
      "Changes such as discounts or mid-term downgrades can route for approval, where configured.",
    icon: "approvals",
  },
  {
    id: "permissions",
    title: "Permissions",
    description:
      "Role-based access limits who can initiate, approve, or schedule subscription modifications.",
    icon: "permissions",
  },
  {
    id: "visibility",
    title: "Change visibility",
    description:
      "Pending edits, effective dates, and approval owners stay visible before renewal runs.",
    icon: "visibility",
  },
  {
    id: "communication",
    title: "Customer communication",
    description:
      "Notices are triggered only when configured and record what terms were communicated.",
    icon: "communication",
  },
  {
    id: "cancellation",
    title: "Clear cancellation",
    description:
      "Cancellation terms, period-end timing, and remaining obligations are shown without hidden steps.",
    icon: "cancellation",
  },
] as const satisfies readonly ControlItem[];

const CHANGE_EVENTS = [
  {
    id: "enrolled",
    day: "Day 1",
    title: "Enrolled on Team plan · annual",
    actorBadge: "Person",
    actorTone: "person",
    actorNote: "Revenue operations",
    statusLabel: "Active",
    statusTone: "active",
  },
  {
    id: "upgrade-requested",
    day: "Day 120",
    title: "Upgrade to Business requested",
    actorBadge: "Person",
    actorTone: "person",
    actorNote: "Account manager",
    statusLabel: "Change pending",
    statusTone: "pending",
  },
  {
    id: "upgrade-approved",
    day: "Day 121",
    title: "Upgrade approved",
    actorBadge: "Person",
    actorTone: "person",
    actorNote: "Finance lead · not the requester",
    statusLabel: "Approved",
    statusTone: "approved",
  },
  {
    id: "customer-notified",
    day: "Day 121",
    title: "Customer notified of new terms",
    actorBadge: "System",
    actorTone: "system",
    actorNote: "Where configured",
    statusLabel: "Notice sent",
    statusTone: "notice",
  },
  {
    id: "change-effective",
    day: "Day 130",
    title: "Change effective",
    actorBadge: "Rule",
    actorTone: "rule",
    actorNote: "Effective-date rule",
    statusLabel: "Active · Business",
    statusTone: "business",
  },
  {
    id: "billing-handoff",
    day: "Day 130",
    title: "Billing handoff",
    actorBadge: "System",
    actorTone: "system",
    actorNote: "To recurring billing and invoices",
    statusLabel: "Handed off",
    statusTone: "handed",
  },
] as const satisfies readonly ChangeEvent[];

function renderControlIcon(icon: ControlItem["icon"]) {
  switch (icon) {
    case "approvals":
      return <UserCheck className="h-4 w-4" aria-hidden="true" />;
    case "permissions":
      return <Lock className="h-4 w-4" aria-hidden="true" />;
    case "visibility":
      return <History className="h-4 w-4" aria-hidden="true" />;
    case "communication":
      return <Bell className="h-4 w-4" aria-hidden="true" />;
    case "cancellation":
      return <X className="h-4 w-4" aria-hidden="true" />;
  }
}

function getActorBadgeClasses(tone: ChangeEvent["actorTone"]) {
  switch (tone) {
    case "person":
      return "bg-[#e9f0ff] text-[#2563eb]";
    case "system":
      return "bg-[#ede9fe] text-[#6d28d9]";
    case "rule":
      return "bg-[#e6f7f2] text-[#0f766e]";
  }
}

function getStatusBadgeClasses(tone: ChangeEvent["statusTone"]) {
  switch (tone) {
    case "active":
      return "bg-[#e7f7ee] text-[#15803d]";
    case "pending":
      return "bg-[#e5f1fd] text-[#1d4ed8]";
    case "approved":
      return "bg-[#e8f0fe] text-[#2563eb]";
    case "notice":
      return "bg-[#f1f5f9] text-[#475569]";
    case "business":
      return "bg-[#e7f7ee] text-[#15803d]";
    case "handed":
      return "bg-[#f1f5f9] text-[#475569]";
  }
}

export default function ControlsGuardrails() {
  const [openIds, setOpenIds] = useState<readonly string[]>(["approvals"]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="controls-guardrails"
      aria-labelledby="controls-guardrails-heading"
      className="relative w-full overflow-hidden bg-[#06182c] py-14 px-6 text-white sm:px-10 lg:px-12"
    >
      {/* Decorative Arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-[340px] w-[340px] rounded-full border-[46px] border-[#0e2d52]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-[290px] w-[290px] rounded-full border-[42px] border-[#0e2d52]/65"
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Pill Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0d2745] px-3 py-1">
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#2563eb] text-[10px] font-bold text-white">
            4
          </span>
          <span className="text-[11px] font-medium text-[#cbd5e1]">
            Controls &amp; guardrails
          </span>
        </div>

        {/* Heading */}
        <h2
          id="controls-guardrails-heading"
          className="mt-4 max-w-[560px] text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px]"
        >
          Change with control.{" "}
          <span className="text-[#3898ff]">Cancel without tricks.</span>
        </h2>

        {/* Subheading */}
        <p className="mt-3 max-w-[560px] text-[13px] leading-[1.55] text-[#9fb3c8]">
          The controls below describe the proposed approach. The actual control
          set is confirmed with Product before it is promised.
        </p>

        {/* Main Grid */}
        <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* Left Accordion Stack */}
          <div className="space-y-3 lg:col-span-5">
            {CONTROLS.map((control) => {
              const isOpen = openIds.includes(control.id);
              return (
                <div
                  key={control.id}
                  className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0d2540]/90 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`control-panel-${control.id}`}
                    onClick={() => toggleItem(control.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3898ff]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#143356] text-[#93c5fd]">
                        {renderControlIcon(control.icon)}
                      </span>
                      <span className="text-[13.5px] font-semibold text-white">
                        {control.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9fb3c8] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`control-panel-${control.id}`}
                      className="px-4 pb-4 pl-[60px] pr-6 text-[12px] leading-[1.55] text-[#b4c6d9]"
                    >
                      {control.description}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Change History Card */}
          <div className="rounded-[20px] border border-[#e5eaf2] bg-[#ffffff] p-5 text-[#0f172a] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-bold leading-[1.25] tracking-[-0.015em] text-[#0f172a]">
                  Change history · SUB-1042
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#64748b]">
                  <span>Customer A (synthetic) · Team</span>
                  <ArrowRight
                    className="h-3 w-3 text-[#94a3b8]"
                    aria-hidden="true"
                  />
                  <span>Business</span>
                </p>
              </div>
              <span className="rounded-[5px] bg-[#fef0c7] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#935a08]">
                ILLUSTRATIVE
              </span>
            </div>

            {/* Timeline List */}
            <div className="relative mt-5 space-y-2.5">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[20px] top-4 w-[1.5px] bg-[#c7dcf7]"
              />

              {CHANGE_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="relative flex flex-col justify-between gap-2.5 rounded-[12px] border border-[#edf1f7] bg-[#fafbfd] px-3 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-full border border-[#bfdbfe] bg-[#eef6ff] text-[9px] font-semibold leading-[1.1] text-[#2563eb]">
                      {ev.day.split(" ").map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </span>

                    <div>
                      <p className="text-[12.5px] font-semibold leading-[1.3] text-[#0f172a]">
                        {ev.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px]">
                        <span
                          className={`rounded-[4px] px-1.5 py-0.5 text-[9.5px] font-semibold ${getActorBadgeClasses(
                            ev.actorTone,
                          )}`}
                        >
                          {ev.actorBadge}
                        </span>
                        <span className="text-[#64748b]">{ev.actorNote}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pl-[52px] sm:pl-0">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap ${getStatusBadgeClasses(
                        ev.statusTone,
                      )}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {ev.statusLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[10.5px] leading-[1.45] text-[#64748b]">
              Synthetic example. Invoice changes are handled by Recurring
              billing and Invoices, which keep their own records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
