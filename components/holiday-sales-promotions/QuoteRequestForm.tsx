"use client";

import { useState } from "react";

import { BUTTON_PRIMARY, Eyebrow, H2, IMG, QUOTE_ANCHOR, SectionBackground } from "./shared";

const FIELD =
  "mt-2 block w-full rounded-lg border border-[#26344d] bg-[#050a17] px-4 py-3 text-[15px] text-white placeholder:text-[#5f7190] focus:border-[#38d5f5] focus:outline-none focus:ring-2 focus:ring-[#38d5f5]/30";
const LABEL = "block text-sm font-semibold text-white";

const markets = ["United Kingdom (GBP / VAT)", "United States (USD / Sales Tax)", "UK & US (Multi-Currency)"];
const tiers = ["Growth (30% off first 6 months)", "Business (30% off first 6 months)", "Enterprise (Sales-led scope)"];
const schedules = ["Monthly Billing on Annual Term (30% off Mo 1–6)", "Annual Prepaid (15% Pro-Rata Credit)"];

function Select({ id, label, options, defaultValue }: { id: string; label: string; options: string[]; defaultValue: string }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label} <span aria-hidden>*</span>
      </label>
      <select id={id} name={id} required defaultValue={defaultValue} className={`${FIELD} cursor-pointer`}>
        {options.map((option) => (
          <option key={option} value={option} className="bg-[#0b1426]">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function QuoteRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id={QUOTE_ANCHOR.slice(1)}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#050b2a] py-20 lg:py-28"
    >
      <SectionBackground src={`${IMG}/bg-quote-form-light-streams.webp`} />
      <div aria-hidden className="absolute inset-0 bg-[#050b2a]/35" />

      <div className="relative mx-auto w-full max-w-[784px] px-5 sm:px-8">
        <div className="rounded-3xl border border-[#1f4a73] bg-[#0a1430]/90 p-6 shadow-[0_30px_70px_rgba(2,6,20,0.55)] backdrop-blur-md sm:p-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Start 2027 Connected</Eyebrow>
            <h2 className={H2}>Request Your Zoiko Billing Quote</h2>
            <p className="!mb-0 max-w-[600px] text-[15px] !leading-6 !text-[#a3b4cf]">
              Receive a transparent commercial breakdown showing your 30% 6-month discount (or 15% annual prepaid
              credit) and Month 7+ renewal rate.
            </p>
          </div>

          {submitted ? (
            <div role="status" className="mt-10 rounded-2xl border border-[#34d399]/40 bg-[#0c2a24]/60 p-6 text-center">
              <p className="!mb-0 text-lg font-semibold !leading-7 !text-white">Thank you — your quote request is in.</p>
              <p className="!mb-0 !mt-2 text-sm !leading-6 !text-[#b8c5d9]">
                Our team will send your written New Year 2027 commercial breakdown to your work email. Quotes must be
                accepted by 14 Feb 2027 to secure the promotional rate.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 text-sm font-semibold text-[#38d5f5] underline-offset-2 hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form
              className="mt-10 grid gap-5 sm:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div>
                <label htmlFor="quote-name" className={LABEL}>
                  Full Name <span aria-hidden>*</span>
                </label>
                <input id="quote-name" name="fullName" required autoComplete="name" placeholder="e.g. Sarah Jenkins" className={FIELD} />
              </div>
              <div>
                <label htmlFor="quote-email" className={LABEL}>
                  Work Email <span aria-hidden>*</span>
                </label>
                <input
                  id="quote-email"
                  name="workEmail"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="sarah@company.com"
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="quote-company" className={LABEL}>
                  Company Name <span aria-hidden>*</span>
                </label>
                <input
                  id="quote-company"
                  name="companyName"
                  required
                  autoComplete="organization"
                  placeholder="Company Ltd / Inc."
                  className={FIELD}
                />
              </div>
              <Select id="quote-market" label="Primary Billing Market" options={markets} defaultValue={markets[0]} />
              <Select id="quote-tier" label="Preferred Plan Tier" options={tiers} defaultValue={tiers[1]} />
              <Select id="quote-schedule" label="Payment Schedule Preference" options={schedules} defaultValue={schedules[0]} />

              <div className="sm:col-span-2">
                <label htmlFor="quote-notes" className={LABEL}>
                  Current Billing Volume &amp; Workflow Notes
                </label>
                <textarea
                  id="quote-notes"
                  name="notes"
                  rows={3}
                  placeholder="Tell us your approximate monthly invoice count, currency needs, or if you also use ZoikoTime / Zoiko Payroll..."
                  className={`${FIELD} resize-y`}
                />
              </div>

              <label className="flex gap-3 text-xs leading-5 text-[#a3b4cf] sm:col-span-2">
                <input type="checkbox" name="terms" required className="mt-0.5 size-4 shrink-0 accent-[#38d5f5]" />
                <span>
                  I understand this New Year 2027 promotion applies to new eligible business customers on a 12-month
                  commitment (quotes issued by 31 Jan 2027, accepted by 14 Feb 2027), excludes payment processing fees
                  and taxes, and renews at standard rates from Month 7.
                </span>
              </label>

              <button type="submit" className={`${BUTTON_PRIMARY} w-full sm:col-span-2`}>
                Submit Quote Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
