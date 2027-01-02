"use client";

import React, { useMemo, useState } from "react";
import {
  FileText,
  Undo2,
  Check,
  Search,
  FileSpreadsheet,
  CreditCard,
  BarChart3,
  UserCheck,
  History,
  ShieldCheck,
  SlidersHorizontal,
  Tag,
  Scale,
  CopyCheck,
  Lock,
  Info,
  AlertTriangle,
  X,
  WifiOff,
  HelpCircle,
  Plus,
  Minus,
  ArrowRight,
  Smile,
} from "lucide-react";

interface LifecycleStep {
  readonly label: string;
  readonly description: string;
  readonly state: "open" | "complete" | "exception";
}

interface WorkspaceRecord {
  readonly id: string;
  readonly customer: string;
  readonly day: string;
  readonly sourceInvoice: string;
  readonly reason: string;
  readonly amount: string;
  readonly status:
    | "Issued"
    | "Approved"
    | "Rejected"
    | "Pending approval"
    | "Draft";
  readonly tab: "credit-notes" | "refunds";
}

interface GuardrailItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
  readonly icon:
    | "maker"
    | "thresholds"
    | "reason"
    | "balance"
    | "idempotency"
    | "masked";
}

interface AuditEvent {
  readonly when: string;
  readonly event: string;
  readonly detail: string;
  readonly actorBadge: string;
  readonly actorName: string;
  readonly actorTone: "person" | "system" | "provider";
}

interface FailureState {
  readonly title: string;
  readonly description: string;
  readonly icon:
    | "balance"
    | "denied"
    | "permission"
    | "empty"
    | "network"
    | "unknown";
}

interface FaqEntry {
  readonly id: string;
  readonly question: string;
  readonly general: string;
  readonly zoiko: string;
}

interface RelatedProductItem {
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly statusType: "published" | "approved" | "current";
  readonly statusLabel: string;
  readonly statusNote?: string;
  readonly isCurrent?: boolean;
}

const CREDIT_NOTE_STEPS = [
  {
    label: "Draft",
    description: "Prepared against the original invoice. Editable, not issued.",
    state: "open",
  },
  {
    label: "Pending approval",
    description: "Submitted for review where approval is required.",
    state: "open",
  },
  {
    label: "Approved",
    description:
      "Authorized by a different person, where separation is configured.",
    state: "open",
  },
  {
    label: "Issued",
    description:
      "Final, with a fixed reference. Never erased; corrected only by a new document.",
    state: "complete",
  },
] as const satisfies readonly LifecycleStep[];

const REFUND_STEPS = [
  {
    label: "Requested",
    description:
      "Amount and reason entered against an eligible payment or credit balance.",
    state: "open",
  },
  {
    label: "Pending approval",
    description: "Waiting for an approver where thresholds apply.",
    state: "open",
  },
  {
    label: "Submitted",
    description:
      "Sent to the payment provider once, with a single request reference.",
    state: "open",
  },
  {
    label: "Processing",
    description: "The provider is handling it. No completion time is promised.",
    state: "open",
  },
  {
    label: "Succeeded",
    description:
      "The provider confirmed the refund. Then reconciled to settlement.",
    state: "complete",
  },
] as const satisfies readonly LifecycleStep[];

const WORKSPACE_RECORDS = [
  {
    id: "CN-118",
    customer: "Customer D",
    day: "Day 12",
    sourceInvoice: "INV-2044",
    reason: "Billing error",
    amount: "400.00",
    status: "Issued",
    tab: "credit-notes",
  },
  {
    id: "CN-119",
    customer: "Customer B",
    day: "Day 14",
    sourceInvoice: "INV-2046",
    reason: "Duplicate charge",
    amount: "1,000.00",
    status: "Approved",
    tab: "credit-notes",
  },
  {
    id: "CN-120",
    customer: "Customer E",
    day: "Day 15",
    sourceInvoice: "INV-2048",
    reason: "Pricing correction",
    amount: "220.00",
    status: "Rejected",
    tab: "credit-notes",
  },
  {
    id: "CN-121",
    customer: "Customer A",
    day: "Day 16",
    sourceInvoice: "INV-2050",
    reason: "Partial — returned items",
    amount: "150.00",
    status: "Pending approval",
    tab: "credit-notes",
  },
  {
    id: "CN-122",
    customer: "Customer C",
    day: "Day 17",
    sourceInvoice: "INV-2052",
    reason: "Goodwill",
    amount: "75.00",
    status: "Draft",
    tab: "credit-notes",
  },
  {
    id: "RFD-31",
    customer: "Customer D",
    day: "Day 12",
    sourceInvoice: "PAY-790",
    reason: "Overpayment return",
    amount: "300.00",
    status: "Issued",
    tab: "refunds",
  },
  {
    id: "RFD-32",
    customer: "Customer B",
    day: "Day 14",
    sourceInvoice: "PAY-794",
    reason: "Duplicate settlement",
    amount: "500.00",
    status: "Approved",
    tab: "refunds",
  },
  {
    id: "RFD-33",
    customer: "Customer E",
    day: "Day 15",
    sourceInvoice: "PAY-798",
    reason: "Provider declined",
    amount: "120.00",
    status: "Rejected",
    tab: "refunds",
  },
  {
    id: "RFD-34",
    customer: "Customer A",
    day: "Day 16",
    sourceInvoice: "PAY-802",
    reason: "Partial order return",
    amount: "150.00",
    status: "Pending approval",
    tab: "refunds",
  },
  {
    id: "RFD-35",
    customer: "Customer C",
    day: "Day 17",
    sourceInvoice: "PAY-806",
    reason: "Service credit return",
    amount: "75.00",
    status: "Draft",
    tab: "refunds",
  },
] as const satisfies readonly WorkspaceRecord[];

const GUARDRAILS = [
  {
    id: "maker-checker",
    title: "Maker / checker",
    description:
      "The person who requests a credit or refund is not the person who approves it.",
    badge: "Where configured",
    icon: "maker",
  },
  {
    id: "approval-thresholds",
    title: "Approval thresholds",
    description: "Larger amounts can require approval; smaller ones may not.",
    badge: "Configurable",
    icon: "thresholds",
  },
  {
    id: "reason-codes",
    title: "Reason codes",
    description:
      "Every credit and refund carries a reason, kept with its history.",
    icon: "reason",
  },
  {
    id: "balance-checks",
    title: "Balance checks",
    description:
      "A credit or refund is checked against what is still eligible, in the original currency.",
    icon: "balance",
  },
  {
    id: "one-request",
    title: "One request, one refund",
    description:
      "A repeated or retried submission is treated as the same request, not a second refund.",
    badge: "Designed behavior",
    icon: "idempotency",
  },
  {
    id: "masked-details",
    title: "Masked payment details",
    description: "Card and account details are never shown in full.",
    icon: "masked",
  },
] as const satisfies readonly GuardrailItem[];

const BALANCE_OPTIONS = [
  {
    id: "200",
    label: "Refund 200.00",
    amount: 200,
    outcome:
      "Eligible within remaining 700.00 balance. Would move to approval or submission.",
  },
  {
    id: "700",
    label: "Refund 700.00",
    amount: 700,
    outcome:
      "Uses the full remaining 700.00 balance. No further refund balance remains after this.",
  },
  {
    id: "900",
    label: "Refund 900.00",
    amount: 900,
    outcome:
      "Blocked by balance check — exceeds the remaining 700.00 refundable amount.",
  },
  {
    id: "twice",
    label: "Submit twice",
    amount: 0,
    outcome:
      "Deduplicated — a repeated submission reuses the same request reference.",
  },
] as const;

const AUDIT_STEPS = [
  {
    step: "1",
    title: "Refund request",
    subtitle: "One request reference, reused on any retry",
    pill: "RFD-31",
  },
  {
    step: "2",
    title: "Provider reference",
    subtitle: "Recorded when the provider responds",
    pill: "Example ref",
  },
  {
    step: "3",
    title: "Settlement",
    subtitle: "Matched on Payments & reconciliation",
    pill: "Matched",
  },
  {
    step: "4",
    title: "Ledger entry",
    subtitle: "Linked for downstream accounting",
    pill: "Linked",
  },
] as const;

const AUDIT_EVENTS = [
  {
    when: "Day 10",
    event: "Credit note drafted",
    detail: "CN-118 against INV-2044",
    actorBadge: "Person",
    actorName: "AR specialist",
    actorTone: "person",
  },
  {
    when: "Day 11",
    event: "Approved",
    detail: "Different person from requester",
    actorBadge: "Person",
    actorName: "Controller",
    actorTone: "person",
  },
  {
    when: "Day 12",
    event: "Credit note issued",
    detail: "Reference CN-118 fixed",
    actorBadge: "System",
    actorName: "Billing",
    actorTone: "system",
  },
  {
    when: "Day 12",
    event: "Refund requested",
    detail: "RFD-31 from credit balance",
    actorBadge: "Person",
    actorName: "AR specialist",
    actorTone: "person",
  },
  {
    when: "Day 12",
    event: "Submitted to provider",
    detail: "One request reference",
    actorBadge: "System",
    actorName: "Billing",
    actorTone: "system",
  },
  {
    when: "Day 15",
    event: "Refund succeeded",
    detail: "Provider reference recorded",
    actorBadge: "Provider",
    actorName: "Provider response",
    actorTone: "provider",
  },
  {
    when: "Day 16",
    event: "Matched to settlement",
    detail: "Linked to ledger entry",
    actorBadge: "Person",
    actorName: "Reviewer",
    actorTone: "person",
  },
] as const satisfies readonly AuditEvent[];

const FAILURE_STATES = [
  {
    title: "Insufficient refundable balance",
    description:
      "Submission is blocked. The current balance and its source are shown.",
    icon: "balance",
  },
  {
    title: "Approval denied",
    description: "The request and denial reason are kept. No money moves.",
    icon: "denied",
  },
  {
    title: "Permission denied",
    description:
      "Actions you cannot take are hidden — and blocked on the server.",
    icon: "permission",
  },
  {
    title: "No records",
    description:
      "Explains the filters in use and offers the create action you are allowed.",
    icon: "empty",
  },
  {
    title: "Network error",
    description:
      "Your unsent entry is kept. A retry reuses the same request reference.",
    icon: "network",
  },
  {
    title: "Provider unknown",
    description:
      "Marked “verification required” and re-checked — never resubmitted blindly.",
    icon: "unknown",
  },
] as const satisfies readonly FailureState[];

const FAQ_ENTRIES = [
  {
    id: "what-is-credit-note",
    question: "What is a credit note?",
    general:
      "A document issued against an invoice that reduces the amount the customer owes, without editing the original invoice.",
    zoiko:
      "Credit notes are linked to the original invoice and its lines, and the invoice stays intact. Exact options are confirmed during a demo.",
  },
  {
    id: "how-is-refund-different",
    question: "How is a refund different from a credit note?",
    general:
      "A credit note adjusts what is owed on the ledger; a refund returns money back to the customer.",
    zoiko:
      "Both records stay distinct in Zoiko Billing with their own states, references and audit history.",
  },
  {
    id: "can-be-partial",
    question: "Can a credit note be partial?",
    general:
      "Yes, adjustments can apply to part of an invoice or selected line items.",
    zoiko:
      "Remaining open or eligible balances are recalculated against the original invoice.",
  },
  {
    id: "how-refunds-tracked",
    question: "How are refunds tracked?",
    general:
      "Refunds are tracked from request and approval through provider submission, confirmation and settlement matching.",
    zoiko:
      "Each refund keeps its request reference and provider reference in its timeline.",
  },
  {
    id: "does-credit-note-refund",
    question: "Does issuing a credit note refund the customer?",
    general:
      "No. Issuing a credit note alone does not send cash back to the customer.",
    zoiko:
      "Returning funds is handled as a separate refund workflow with its own controls.",
  },
  {
    id: "how-long-refund",
    question: "How long does a refund take?",
    general:
      "Timelines depend on the payment rail, bank or provider rather than the billing record itself.",
    zoiko:
      "No completion time is promised until the provider confirms the outcome.",
  },
  {
    id: "can-issued-be-changed",
    question: "Can an issued credit note be changed?",
    general:
      "Issued accounting documents are normally kept immutable for auditability.",
    zoiko:
      "Corrections are recorded as new linked documents rather than erasing history.",
  },
] as const satisfies readonly FaqEntry[];

const RELATED_PRODUCTS = [
  {
    step: "01",
    title: "Invoices",
    description: "The original record every credit note links back to.",
    statusType: "published",
    statusLabel: "Published",
    isCurrent: false,
  },
  {
    step: "02",
    title: "Payments & reconciliation",
    description: "Where refunds are matched to settlement.",
    statusType: "approved",
    statusLabel: "Approved",
    statusNote: "web address pending",
    isCurrent: false,
  },
  {
    step: "03",
    title: "Accounts receivable",
    description: "Where applied credits reduce the open amount.",
    statusType: "approved",
    statusLabel: "Approved",
    statusNote: "web address pending",
    isCurrent: false,
  },
  {
    step: "04",
    title: "Credit notes & refunds",
    description: "Adjustments and money returned, kept apart.",
    statusType: "current",
    statusLabel: "You are here",
    isCurrent: true,
  },
] as const satisfies readonly RelatedProductItem[];

const STATUS_FILTERS = [
  "All",
  "Issued",
  "Approved",
  "Rejected",
  "Pending approval",
  "Draft",
] as const;

function renderGuardrailIcon(icon: GuardrailItem["icon"]) {
  switch (icon) {
    case "maker":
      return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
    case "thresholds":
      return <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />;
    case "reason":
      return <Tag className="h-3.5 w-3.5" aria-hidden="true" />;
    case "balance":
      return <Scale className="h-3.5 w-3.5" aria-hidden="true" />;
    case "idempotency":
      return <CopyCheck className="h-3.5 w-3.5" aria-hidden="true" />;
    case "masked":
      return <Lock className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

function renderFailureIcon(icon: FailureState["icon"]) {
  switch (icon) {
    case "balance":
      return (
        <AlertTriangle
          className="h-3.5 w-3.5 text-[#475569]"
          aria-hidden="true"
        />
      );
    case "denied":
      return <X className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />;
    case "permission":
      return <Lock className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />;
    case "empty":
      return (
        <FileText className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
      );
    case "network":
      return (
        <WifiOff className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
      );
    case "unknown":
      return (
        <HelpCircle className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
      );
  }
}

function getRecordStatusClass(status: WorkspaceRecord["status"]) {
  switch (status) {
    case "Issued":
      return "bg-[#e8f7ee] text-[#15803d]";
    case "Approved":
      return "bg-[#e9f0ff] text-[#2563eb]";
    case "Rejected":
      return "bg-[#feecec] text-[#dc2626]";
    case "Pending approval":
      return "bg-[#eef2ff] text-[#4f46e5]";
    case "Draft":
      return "bg-[#f1f5f9] text-[#475569]";
  }
}

export default function CreditNotesAndRefundsSections() {
  const [showCreditExceptions, setShowCreditExceptions] = useState(false);
  const [showRefundExceptions, setShowRefundExceptions] = useState(false);

  const [activeTab, setActiveTab] = useState<"credit-notes" | "refunds">(
    "credit-notes",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatus, setActiveStatus] =
    useState<(typeof STATUS_FILTERS)[number]>("All");
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);

  const [selectedBalanceOption, setSelectedBalanceOption] = useState<
    string | null
  >(null);
  const [openFaqIds, setOpenFaqIds] = useState<readonly string[]>([
    "what-is-credit-note",
  ]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKSPACE_RECORDS.filter((rec) => {
      if (rec.tab !== activeTab) return false;
      if (activeStatus !== "All" && rec.status !== activeStatus) return false;
      if (!q) return true;
      return (
        rec.id.toLowerCase().includes(q) ||
        rec.customer.toLowerCase().includes(q) ||
        rec.sourceInvoice.toLowerCase().includes(q) ||
        rec.reason.toLowerCase().includes(q)
      );
    });
  }, [activeTab, activeStatus, searchQuery]);

  const activeBalanceFeedback = useMemo(
    () =>
      BALANCE_OPTIONS.find((opt) => opt.id === selectedBalanceOption) ?? null,
    [selectedBalanceOption],
  );

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id],
    );
  };

  return (
    <>
      {/* Section A: Lifecycle */}
      <section
        id="lifecycle"
        aria-labelledby="lifecycle-heading"
        className="w-full bg-[#f7f9fd] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#4f46e5]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4f46e5]">
                  LIFECYCLE
                </span>
              </div>
              <h2
                id="lifecycle-heading"
                className="mt-2.5 text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
              >
                Two records, two sets of states.
              </h2>
            </div>
            <p className="max-w-[430px] text-[12.5px] leading-[1.55] text-[#64748b]">
              A credit note is issued; a refund succeeds or fails. Neither state
              ever stands in for the other. Show exception states to see what
              happens when things do not go to plan.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            {/* Credit note row */}
            <div className="rounded-[18px] border border-[#e7ecf5] bg-[#ffffff] p-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#2563eb] text-white">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#0f172a]">
                    Credit note
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreditExceptions((prev) => !prev)}
                  className="rounded-[7px] border border-[#dbe4f6] bg-[#f4f7fe] px-3 py-1.5 text-[11px] font-medium text-[#2563eb] transition-colors hover:bg-[#e8effd]"
                >
                  {showCreditExceptions
                    ? "Hide exception states"
                    : "Show exception states"}
                </button>
              </div>

              <div className="relative mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {CREDIT_NOTE_STEPS.map((step, idx) => (
                  <div key={step.label} className="relative flex flex-col">
                    <div className="flex items-center">
                      {step.state === "complete" ? (
                        <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#16a34a] text-white">
                          <Check
                            className="h-3.5 w-3.5 stroke-[2.5]"
                            aria-hidden="true"
                          />
                        </span>
                      ) : (
                        <span className="relative z-10 h-7 w-7 rounded-full border-[1.75px] border-[#2563eb] bg-white" />
                      )}
                      {idx < CREDIT_NOTE_STEPS.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="ml-2 hidden h-[1.5px] flex-1 bg-[#cfe0fc] lg:block"
                        />
                      )}
                    </div>
                    <p className="mt-3 text-[12.5px] font-semibold text-[#0f172a]">
                      {step.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.45] text-[#64748b]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              {showCreditExceptions && (
                <div className="mt-4 rounded-[10px] border border-[#fde68a] bg-[#fffbeb] px-3.5 py-2.5 text-[11.5px] text-[#92400e]">
                  Exception states: Rejected (returned for revision before
                  issue) or Voided / Superseded by a subsequent credit note.
                </div>
              )}
            </div>

            {/* Refund row */}
            <div className="rounded-[18px] border border-[#e7ecf5] bg-[#ffffff] p-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#2563eb] text-white">
                    <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#0f172a]">
                    Refund
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRefundExceptions((prev) => !prev)}
                  className="rounded-[7px] border border-[#dbe4f6] bg-[#f4f7fe] px-3 py-1.5 text-[11px] font-medium text-[#2563eb] transition-colors hover:bg-[#e8effd]"
                >
                  {showRefundExceptions
                    ? "Hide exception states"
                    : "Show exception states"}
                </button>
              </div>

              <div className="relative mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                {REFUND_STEPS.map((step, idx) => (
                  <div key={step.label} className="relative flex flex-col">
                    <div className="flex items-center">
                      {step.state === "complete" ? (
                        <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#16a34a] text-white">
                          <Check
                            className="h-3.5 w-3.5 stroke-[2.5]"
                            aria-hidden="true"
                          />
                        </span>
                      ) : (
                        <span className="relative z-10 h-7 w-7 rounded-full border-[1.75px] border-[#7c3aed] bg-white" />
                      )}
                      {idx < REFUND_STEPS.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="ml-2 hidden h-[1.5px] flex-1 bg-[#ddd6fe] lg:block"
                        />
                      )}
                    </div>
                    <p className="mt-3 text-[12.5px] font-semibold text-[#0f172a]">
                      {step.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.45] text-[#64748b]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              {showRefundExceptions && (
                <div className="mt-4 rounded-[10px] border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-[11.5px] text-[#991b1b]">
                  Exception states: Approval denied, Provider declined, Network
                  error (retry reuses reference), or Verification required.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Workspace */}
      <section
        id="workspace"
        aria-labelledby="workspace-heading"
        className="w-full bg-white py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#4f46e5]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4f46e5]">
                  WORKSPACE
                </span>
              </div>
              <h2
                id="workspace-heading"
                className="mt-2.5 max-w-[800px] text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
              >
                Find, filter and inspect every record.
              </h2>
            </div>
            <p className="max-w-[430px] text-[12.5px] leading-[1.55] text-[#64748b]">
              Credit notes and refunds live in separate tabs, each with its own
              states. Every record shows its source invoice or payment, its
              lines, its approval and its history.
            </p>
          </div>

          {/* Browser / App Frame */}
          <div className="mt-7 overflow-hidden rounded-[20px] border border-[#e2e8f0] bg-[#ffffff] shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
            {/* Dark Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#092442] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#334e68]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#334e68]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#334e68]" />
                </div>
                <span className="rounded-[6px] bg-[#14375e] px-3 py-1 text-[11px] text-[#cbd5e1]">
                  billing · credit notes &amp; refunds
                </span>
              </div>
              <span className="rounded-[5px] bg-[#fde68a] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#78350f]">
                ILLUSTRATIVE INTERFACE · SYNTHETIC DATA
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Sidebar */}
              <aside className="border-b border-[#eef2f6] bg-[#f8fafc] p-4 lg:col-span-2 lg:border-b-0 lg:border-r">
                <p className="px-2 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#94a3b8]">
                  BILLING
                </p>
                <nav
                  aria-label="Billing sidebar"
                  className="mt-2 space-y-1 text-[11.5px]"
                >
                  <a
                    href="#"
                    data-target="#invoices"
                    className="flex items-center gap-2 rounded-[7px] px-2.5 py-2 text-[#475569] hover:bg-[#eef2f6]"
                  >
                    <FileSpreadsheet
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Invoices</span>
                  </a>
                  <a
                    href="#"
                    data-target="#payments"
                    className="flex items-center gap-2 rounded-[7px] px-2.5 py-2 text-[#475569] hover:bg-[#eef2f6]"
                  >
                    <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Payments</span>
                  </a>
                  <a
                    href="#"
                    data-target="#credit-notes-refunds"
                    className="flex items-center gap-2 rounded-[7px] bg-[#eef3ff] px-2.5 py-2 font-semibold text-[#0f172a]"
                  >
                    <Undo2
                      className="h-3.5 w-3.5 text-[#2563eb]"
                      aria-hidden="true"
                    />
                    <span>Credit notes &amp; refunds</span>
                  </a>
                  <a
                    href="#"
                    data-target="#receivables"
                    className="flex items-center gap-2 rounded-[7px] px-2.5 py-2 text-[#475569] hover:bg-[#eef2f6]"
                  >
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Receivables</span>
                  </a>
                </nav>

                <p className="mt-5 px-2 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#94a3b8]">
                  CONTROLS
                </p>
                <nav
                  aria-label="Controls sidebar"
                  className="mt-2 space-y-1 text-[11.5px]"
                >
                  <a
                    href="#"
                    data-target="#approvals"
                    className="flex items-center gap-2 rounded-[7px] px-2.5 py-2 text-[#475569] hover:bg-[#eef2f6]"
                  >
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Approvals</span>
                  </a>
                  <a
                    href="#"
                    data-target="#history"
                    className="flex items-center gap-2 rounded-[7px] px-2.5 py-2 text-[#475569] hover:bg-[#eef2f6]"
                  >
                    <History className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>History</span>
                  </a>
                </nav>
              </aside>

              {/* Main Workspace Table */}
              <div className="p-5 lg:col-span-10">
                {/* Tabs */}
                <div className="flex items-center gap-5 border-b border-[#eef2f6] text-[12.5px]">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("credit-notes");
                      setSelectedRecordId(null);
                    }}
                    className={`flex items-center gap-1.5 border-b-2 pb-2.5 font-semibold transition-colors ${
                      activeTab === "credit-notes"
                        ? "border-[#2563eb] text-[#0f172a]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172a]"
                    }`}
                  >
                    <span>Credit notes</span>
                    <span className="rounded-full bg-[#e9f0ff] px-1.5 py-0.5 text-[10px] font-semibold text-[#2563eb]">
                      5
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("refunds");
                      setSelectedRecordId(null);
                    }}
                    className={`flex items-center gap-1.5 border-b-2 pb-2.5 font-semibold transition-colors ${
                      activeTab === "refunds"
                        ? "border-[#2563eb] text-[#0f172a]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172a]"
                    }`}
                  >
                    <span>Refunds</span>
                    <span className="rounded-full bg-[#f1f5f9] px-1.5 py-0.5 text-[10px] font-semibold text-[#475569]">
                      5
                    </span>
                  </button>
                </div>

                {/* Search */}
                <div className="mt-4 flex max-w-[290px] items-center gap-2 rounded-[8px] border border-[#e2e8f0] bg-white px-3 py-1.5">
                  <Search
                    className="h-3.5 w-3.5 text-[#94a3b8]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, customer or source"
                    aria-label="Search ID, customer or source"
                    className="w-full bg-transparent text-[11.5px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
                  />
                </div>

                {/* Filter Pills */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {STATUS_FILTERS.map((status) => {
                    const active = activeStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setActiveStatus(status)}
                        className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? "bg-[#0f172a] text-white"
                            : "border border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f8fafc]"
                        }`}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>

                {/* Records Table (no rowspan/colspan) */}
                <div className="mt-4 overflow-x-auto rounded-[12px] border border-[#eef2f6]">
                  <table className="w-full border-collapse text-left text-[11.5px]">
                    <thead>
                      <tr className="border-b border-[#eef2f6] bg-[#fafbfd] text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                        <th className="px-4 py-2.5">
                          {activeTab === "credit-notes"
                            ? "CREDIT NOTE"
                            : "REFUND"}
                        </th>
                        <th className="px-4 py-2.5">CUSTOMER</th>
                        <th className="px-4 py-2.5">SOURCE INVOICE</th>
                        <th className="px-4 py-2.5">REASON</th>
                        <th className="px-4 py-2.5 text-right">AMOUNT</th>
                        <th className="px-4 py-2.5 text-right">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef2f6]">
                      {filteredRecords.map((rec) => {
                        const isSelected = selectedRecordId === rec.id;
                        return (
                          <tr
                            key={rec.id}
                            onClick={() =>
                              setSelectedRecordId((prev) =>
                                prev === rec.id ? null : rec.id,
                              )
                            }
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-[#f3f7ff]"
                                : "bg-white hover:bg-[#f8fafc]"
                            }`}
                          >
                            <td className="px-4 py-3 font-semibold text-[#0f172a]">
                              {rec.id}
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#0f172a]">
                                {rec.customer}
                              </div>
                              <div className="text-[10px] text-[#94a3b8]">
                                {rec.day}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-[#64748b]">
                              {rec.sourceInvoice}
                            </td>
                            <td className="px-4 py-3 text-[#64748b]">
                              {rec.reason}
                            </td>
                            <td className="px-4 py-3 text-right font-semibold text-[#0f172a]">
                              {rec.amount}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${getRecordStatusClass(
                                  rec.status,
                                )}`}
                              >
                                <span className="h-1 w-1 rounded-full bg-current" />
                                {rec.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {selectedRecordId && (
                  <div className="mt-3 rounded-[10px] border border-[#dbe6fd] bg-[#f5f8ff] px-4 py-2.5 text-[11.5px] text-[#1e3a8a]">
                    Selected{" "}
                    <span className="font-semibold">{selectedRecordId}</span> —
                    synthetic record inspection preview (no live mutation).
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[10.5px] text-[#64748b]">
            <Info
              className="h-3.5 w-3.5 shrink-0 text-[#3b82f6]"
              aria-hidden="true"
            />
            <span>
              This is a marketing illustration with synthetic records — not the
              authenticated product. Select a row to open its details; press
              Escape to close.
            </span>
          </div>
        </div>
      </section>

      {/* Section C: Controls & Approvals */}
      <section
        id="controls-approvals"
        aria-labelledby="controls-heading"
        className="w-full bg-[#ffffff] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Photo */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[18px] bg-[#eef2f6]">
                <img
                  src="/images/credit/2.png"
                  alt="Finance specialists reviewing credit and approval documentation"
                  className="h-[340px] w-full object-cover object-top sm:h-[380px]"
                />
              </div>
            </div>

            {/* Right Guardrails */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#4f46e5]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4f46e5]">
                  CONTROLS &amp; APPROVALS
                </span>
              </div>

              <h2
                id="controls-heading"
                className="mt-2.5 text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
              >
                Guardrails before any money moves.
              </h2>

              <p className="mt-2.5 max-w-[540px] text-[12.5px] leading-[1.55] text-[#64748b]">
                Credits and refunds change what customers owe and what leaves
                your account, so the workflow is designed around separation,
                reasons and balance checks.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {GUARDRAILS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[14px] border border-[#edf1f7] bg-[#ffffff] p-4 shadow-[0_3px_12px_rgba(15,23,42,0.03)]"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#eef3ff] text-[#4f46e5]">
                      {renderGuardrailIcon(item.icon)}
                    </span>
                    <h3 className="mt-3 text-[13px] font-semibold text-[#0f172a]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[1.45] text-[#64748b]">
                      {item.description}
                    </p>
                    {"badge" in item && item.badge && (
                      <span className="mt-2.5 inline-block rounded-[5px] bg-[#eef3ff] px-2 py-0.5 text-[9.5px] font-medium text-[#4f46e5]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex items-start gap-1.5 text-[10.5px] text-[#64748b]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3b82f6]"
                  aria-hidden="true"
                />
                <span>
                  These describe how the workflow is designed. Which controls
                  are available for your plan and configuration is confirmed
                  during a demo.
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Balance Check Bar */}
          <div className="mt-10 overflow-hidden rounded-[20px] border border-[#e2e8f0] bg-[#ffffff] shadow-[0_10px_28px_rgba(15,23,42,0.05)] lg:grid lg:grid-cols-12">
            <div className="bg-[#092442] p-6 text-white lg:col-span-5">
              <span className="inline-block rounded-[5px] bg-[#fde68a] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#78350f]">
                DEMONSTRATION · SYNTHETIC
              </span>
              <h3 className="mt-3 text-[16px] font-semibold">
                Try the balance check
              </h3>
              <p className="mt-1 text-[11.5px] leading-[1.5] text-[#cbd5e1]">
                One synthetic payment. Choose a refund amount to see what the
                workflow is designed to do.
              </p>

              <div className="mt-5 space-y-2 text-[11.5px]">
                <div className="flex items-center justify-between rounded-[8px] bg-[#14375e] px-3.5 py-2.5 text-[#cbd5e1]">
                  <span>Original payment · PAY-790</span>
                  <span className="font-semibold text-white">1,000.00</span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-[#14375e] px-3.5 py-2.5 text-[#cbd5e1]">
                  <span>Already refunded</span>
                  <span className="font-semibold text-white">300.00</span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-[#ffffff] px-3.5 py-2.5 text-[#0f172a]">
                  <span className="font-medium">Refundable balance</span>
                  <span className="font-bold">700.00</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 lg:col-span-7">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#64748b]">
                CHOOSE AN AMOUNT
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {BALANCE_OPTIONS.map((opt) => {
                  const selected = selectedBalanceOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedBalanceOption(opt.id)}
                      className={`rounded-[8px] border px-3.5 py-2 text-[11.5px] font-medium transition-colors ${
                        selected
                          ? "border-[#2563eb] bg-[#eef3ff] text-[#1d4ed8]"
                          : "border-[#dce3ef] bg-white text-[#0f172a] hover:bg-[#f8fafc]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-[12px] border border-[#e6ecf6] bg-[#f8faff] px-4 py-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e9f0ff] text-[#2563eb]">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-[#0f172a]">
                    {activeBalanceFeedback
                      ? activeBalanceFeedback.label
                      : "Pick an option"}
                  </p>
                  <p className="text-[11px] text-[#64748b]">
                    {activeBalanceFeedback
                      ? activeBalanceFeedback.outcome
                      : "Nothing is submitted — this only shows the designed outcome."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Reconciliation & Audit (Dark Indigo) */}
      <section
        id="reconciliation-audit"
        aria-labelledby="audit-heading"
        className="w-full bg-[#190f63] py-14 px-6 text-white sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#818cf8]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a5b4fc]">
                  RECONCILIATION &amp; AUDIT
                </span>
              </div>
              <h2
                id="audit-heading"
                className="mt-2.5 max-w-[800px] text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[36px]"
              >
                From request to ledger — traceable at every step.
              </h2>
            </div>
            <p className="max-w-[430px] text-[12.5px] leading-[1.55] text-[#c7d2fe]">
              A refund is not finished when it is sent. It is finished when the
              provider confirms it and it is matched to settlement — and each
              step is recorded.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            {/* Left Diagram + Steps */}
            <div className="lg:col-span-6">
              <div className="relative flex flex-col items-center py-4">
                <div className="flex items-center gap-2 rounded-[10px] bg-white px-3.5 py-2 text-[#0f172a] shadow-md">
                  <Smile
                    className="h-4 w-4 text-[#d97706]"
                    aria-hidden="true"
                  />
                  <div className="text-[10px] leading-tight">
                    <p className="font-semibold">Response unknown?</p>
                    <p className="text-[#b45309]">verify — never resubmit</p>
                  </div>
                </div>

                <div className="relative mt-5 flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 rounded-full border border-white/25 px-5 py-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0f172a]">
                    <Undo2
                      className="h-3.5 w-3.5 text-[#2563eb]"
                      aria-hidden="true"
                    />
                    Refund
                  </span>
                  <span className="rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0f172a]">
                    Provider
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0f172a]">
                    <FileText
                      className="h-3.5 w-3.5 text-[#2563eb]"
                      aria-hidden="true"
                    />
                    Settlement · ledger
                  </span>
                </div>

                <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#a5b4fc]">
                  ILLUSTRATIVE · STEPS VARY BY PROVIDER
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {AUDIT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center justify-between gap-3 rounded-[12px] border border-white/12 bg-white/7 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-white/12 text-[11px] font-semibold text-white">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-[12.5px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#c7d2fe]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#1e3a8a]">
                      {item.pill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right History Card */}
            <div className="rounded-[18px] bg-[#ffffff] p-5 text-[#0f172a] shadow-xl lg:col-span-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#eef2f6] pb-3.5">
                <h3 className="text-[13.5px] font-bold text-[#0f172a]">
                  History · CN-118 &rarr; RFD-31
                </h3>
                <span className="rounded-[5px] bg-[#fef3c7] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#92400e]">
                  SYNTHETIC
                </span>
              </div>

              <div className="divide-y divide-[#f1f5f9]">
                {AUDIT_EVENTS.map((ev, idx) => (
                  <div
                    key={`${ev.when}-${ev.event}-${idx}`}
                    className="grid grid-cols-12 items-center gap-2 py-2.5 text-[11px]"
                  >
                    <span className="col-span-2 text-[#64748b]">{ev.when}</span>
                    <div className="col-span-6">
                      <p className="font-semibold text-[#0f172a]">{ev.event}</p>
                      <p className="text-[10px] text-[#64748b]">{ev.detail}</p>
                    </div>
                    <div className="col-span-4 text-right">
                      <span
                        className={`inline-block rounded-[5px] px-2 py-0.5 text-[9.5px] font-semibold ${
                          ev.actorTone === "person"
                            ? "bg-[#e9f0ff] text-[#2563eb]"
                            : ev.actorTone === "system"
                              ? "bg-[#eef2ff] text-[#4f46e5]"
                              : "bg-[#dcfce7] text-[#15803d]"
                        }`}
                      >
                        {ev.actorBadge}
                      </span>
                      <p className="mt-0.5 text-[10px] text-[#64748b]">
                        {ev.actorName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 border-t border-[#eef2f6] pt-3 text-[10px] leading-[1.45] text-[#64748b]">
                Events are shown in sequence with actor type, time and
                reference. Retention and immutability controls are confirmed for
                your setup during a demo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section E: Failure States */}
      <section
        id="failure-states"
        aria-labelledby="failure-heading"
        className="w-full bg-[#FFFFFF] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="overflow-hidden rounded-[22px] bg-[#eef2f6]">
            <img
              src="/images/credit/3.png"
              alt="Payment terminal and customer checkout interaction"
              className="h-[260px] w-full object-cover object-center sm:h-[340px]"
            />
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#4f46e5]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4f46e5]">
                  WHEN THINGS DO NOT GO TO PLAN
                </span>
              </div>
              <h2
                id="failure-heading"
                className="mt-2.5 max-w-[800px] text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
              >
                Clear states, never a silent failure.
              </h2>
            </div>
            <p className="max-w-[430px] text-[12.5px] leading-[1.55] text-[#64748b]">
              Each problem has a visible state and a safe next step — and none
              of them is ever shown as a completed refund.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FAILURE_STATES.map((item) => (
              <div
                key={item.title}
                className="rounded-[14px] border border-[#e7ecf5] bg-[#ffffff] p-5 shadow-[0_3px_12px_rgba(15,23,42,0.03)]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#f1f5f9]">
                  {renderFailureIcon(item.icon)}
                </span>
                <h3 className="mt-3 text-[13px] font-semibold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] leading-[1.5] text-[#64748b]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section F: FAQ */}
      <section
        id="credit-faq"
        aria-labelledby="credit-faq-heading"
        className="w-full bg-[#f5f7fc] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-[1.5px] w-3.5 bg-[#7c3aed]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7c3aed]">
                  FAQ
                </span>
              </div>
              <h2
                id="credit-faq-heading"
                className="mt-2.5 max-w-[750px] text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
              >
                Questions about credit notes and refunds.
              </h2>
            </div>
            <p className="text-[12px] text-[#64748b]">
              Each answer separates the general concept from what applies in
              Zoiko Billing.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {FAQ_ENTRIES.map((entry) => {
              const isOpen = openFaqIds.includes(entry.id);
              return (
                <div
                  key={entry.id}
                  className="overflow-hidden rounded-[14px] border border-[#e8ecf6] bg-[#ffffff] shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(entry.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13px] font-semibold text-[#0f172a]"
                  >
                    <span>{entry.question}</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 border-t border-[#f1f5f9] md:grid-cols-2">
                      <div className="border-b border-[#f1f5f9] px-5 py-4 md:border-b-0 md:border-r">
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#94a3b8]">
                          IN GENERAL
                        </p>
                        <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#475569]">
                          {entry.general}
                        </p>
                      </div>
                      <div className="bg-[#fafbff] px-5 py-4">
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#7c3aed]">
                          IN ZOIKO BILLING
                        </p>
                        <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#475569]">
                          {entry.zoiko}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section G: Related in Product + Closing Split CTA */}
      <section
        id="related-credit-product"
        aria-labelledby="related-credit-heading"
        className="w-full bg-[#FFFFFF] py-14 px-6 sm:px-10 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex items-center gap-2">
            <span className="h-[1.5px] w-3.5 bg-[#4f46e5]" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4f46e5]">
              BILLING &amp; COLLECTIONS
            </span>
          </div>

          <h2
            id="related-credit-heading"
            className="mt-2.5 text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0c1424] sm:text-[36px]"
          >
            Related in Product.
          </h2>

          <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#e7ecf5] bg-[#ffffff] shadow-[0_4px_14px_rgba(15,23,42,0.03)] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PRODUCTS.map((item, idx) => (
              <a
                key={item.step}
                href="#"
                data-target={`#module-${item.step}`}
                className={`flex flex-col justify-between p-5 transition-colors ${
                  idx < RELATED_PRODUCTS.length - 1
                    ? "border-b border-[#eef2f6] lg:border-b-0 lg:border-r"
                    : ""
                } ${item.statusType === "current" ? "bg-[#eef3fe]" : "bg-white hover:bg-[#f8fafc]"}`}
              >
                <div>
                  <span className="text-[10px] font-medium text-[#64748b]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-[13.5px] font-semibold text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.45] text-[#64748b]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10px]">
                  {item.statusType === "published" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f7ee] px-2.5 py-0.5 font-medium text-[#15803d]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#15803d]" />
                      {item.statusLabel}
                    </span>
                  )}
                  {item.statusType === "approved" && (
                    <>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f7ee] px-2.5 py-0.5 font-medium text-[#15803d]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#15803d]" />
                        {item.statusLabel}
                      </span>
                      {item.statusNote && (
                        <span className="text-[#9a6b16]">
                          &middot; {item.statusNote}
                        </span>
                      )}
                    </>
                  )}
                  {item.statusType === "current" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#dce7fe] px-2.5 py-0.5 font-medium text-[#2563eb]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                      {item.statusLabel}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>

          <p className="mt-3 text-[10.5px] text-[#64748b]">
            Recurring Revenue and Finance Controls pages are pending approval;
            Usage-based billing availability varies.
          </p>

          {/* Split CTA Banner */}
          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#e2e8f0] shadow-[0_14px_32px_rgba(15,23,42,0.08)] lg:grid-cols-12">
            <div className="relative flex min-h-[290px] flex-col justify-end overflow-hidden bg-[#0f2544] p-7 text-white lg:col-span-5">
              <img
                src="/images/credit/4.png"
                alt="Team collaborating on receivables and refunds"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09182e]/95 via-[#0f2544]/65 to-transparent"
              />
              <div className="relative z-10">
                <h3 className="text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                  Adjust with care. Refund with confidence.
                </h3>
                <p className="mt-2.5 text-[11.5px] leading-[1.5] text-[#e2e8f0]">
                  See credit notes, refunds, approvals and reconciliation with
                  our team, using your own invoices and providers.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 bg-[#f2f5fc] p-6 sm:p-8 lg:col-span-7">
              <a
                href="#"
                data-target="#explore-credit-notes"
                className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e5eaf4] bg-white px-5 py-4 transition-colors hover:border-[#cbd5e1]"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#0f172a]">
                    Explore credit notes
                  </p>
                  <p className="text-[11px] text-[#64748b]">
                    Open the workspace on the Credit notes tab
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#"
                data-target="#explore-refunds"
                className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e5eaf4] bg-white px-5 py-4 transition-colors hover:border-[#cbd5e1]"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#0f172a]">
                    Explore refunds
                  </p>
                  <p className="text-[11px] text-[#64748b]">
                    Open the workspace on the Refunds tab
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#"
                data-target="#book-demo"
                className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e5eaf4] bg-white px-5 py-4 transition-colors hover:border-[#cbd5e1]"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#0f172a]">
                    Book a demo
                  </p>
                  <p className="text-[11px] text-[#64748b]">
                    Walk through it with our team
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <div className="mt-1 flex items-start gap-1.5 text-[10px] leading-[1.45] text-[#64748b]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3b82f6]"
                  aria-hidden="true"
                />
                <span>
                  Workflows shown are illustrative. Refund timing depends on the
                  provider; no timeline, eligibility or compliance outcome is
                  guaranteed.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}