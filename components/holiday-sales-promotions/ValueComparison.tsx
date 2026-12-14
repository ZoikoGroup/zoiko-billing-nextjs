import { IMG, SectionBackground, SectionHeader } from "./shared";

const columns = [
  "Zoiko Billing (New Year 2027)",
  "Short-Teaser Invoicing Tools (e.g., FreshBooks)",
  "Basic Free Invoicing Tiers (e.g., Zoho Invoice)",
];

const rows: { criterion: string; values: [string, string, string] }[] = [
  {
    criterion: "Promotional Structure",
    values: [
      "30% off first 6 months (15% effective annual credit on annual commitment)",
      "Steep 3-month introductory cut (~20% annualized equivalent), full price for 9 months",
      "Free basic tier with strict invoice/customer caps; paid upgrades required for scale",
    ],
  },
  {
    criterion: "Subscription & Pro-Rata Automation",
    values: [
      "Built-in recurring schedules, mid-cycle proration & automated renewals",
      "Basic recurring profiles; limited complex proration controls",
      "Manual adjustments needed for multi-tier subscription changes",
    ],
  },
  {
    criterion: "Sales-Led Scoped Onboarding",
    values: [
      "Dedicated quote review & workflow verification before activation",
      "Self-serve setup only on standard tiers",
      "Self-serve documentation; limited direct architecture support",
    ],
  },
  {
    criterion: "Workforce & Payroll Ecosystem",
    values: [
      "Native alignment with ZoikoTime, Zoiko Payroll & Zoiko HR",
      "Requires third-party connectors for payroll and time sync",
      "Separate module licensing required across suite",
    ],
  },
];

export default function ValueComparison() {
  return (
    <section className="relative w-full overflow-hidden bg-[#050720] py-20 lg:py-24">
      <SectionBackground src={`${IMG}/bg-comparison-violet-streams.webp`} />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Full-Year Value Comparison"
          title="Verified Workflows Over Short-Lived Teaser Discounts"
          intro="Short 3-month introductory teasers or capped free tiers often spike in cost once your invoice volume grows. Compare full-year predictability."
        />

        <div className="mt-12 overflow-x-auto rounded-2xl border border-[#1d3a63]/80 bg-[#0b1530]/85 shadow-[0_20px_50px_rgba(2,6,20,0.45)] backdrop-blur-sm">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Zoiko Billing New Year 2027 offer compared with short-teaser and free-tier invoicing tools
            </caption>
            <thead>
              <tr className="text-[11px] font-bold uppercase tracking-[0.08em]">
                <th scope="col" className="w-[17%] bg-[#070d1d] px-5 py-6 text-[#8fa3c0]">
                  Evaluation Criteria
                </th>
                <th scope="col" className="w-[25%] bg-[#0d2a48] px-5 py-6 text-[#38d5f5]">
                  {columns[0]}
                </th>
                <th scope="col" className="bg-[#070d1d] px-5 py-6 text-[#8fa3c0]">
                  {columns[1]}
                </th>
                <th scope="col" className="bg-[#070d1d] px-5 py-6 text-[#8fa3c0]">
                  {columns[2]}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.criterion} className="border-t border-[#1c2a44] align-middle">
                  <th scope="row" className="px-5 py-5 font-semibold leading-6 text-white">
                    {row.criterion}
                  </th>
                  <td className="bg-[#0d2a48]/45 px-5 py-5 font-semibold leading-6 text-white">{row.values[0]}</td>
                  <td className="px-5 py-5 leading-6 text-[#c2cee0]">{row.values[1]}</td>
                  <td className="px-5 py-5 leading-6 text-[#c2cee0]">{row.values[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
