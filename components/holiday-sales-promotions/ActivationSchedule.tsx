import { BODY, CARD, HEADING_FONT, IMG, SectionBackground, SectionHeader } from "./shared";

const steps = [
  {
    tag: "Step 01 • 4–31 Jan 2027",
    title: "Request Quote or Plan Review",
    body: "Submit your monthly invoice volume, entity count, and preferred billing cycle between 4 January and 31 January 2027.",
  },
  {
    tag: "Step 02 • By 14 Feb 2027",
    title: "Approve Commercial Terms",
    body: "Confirm your 12-month commitment and accept your written quote on or before 14 February 2027 to lock in 30% off Months 1–6.",
  },
  {
    tag: "Step 03 • Go Live & Automate",
    title: "Verified Migration & Launch",
    body: "Import existing customer subscriptions, test payment and tax journeys, and launch automated billing with zero disruption.",
  },
];

export default function ActivationSchedule() {
  return (
    <section className="relative w-full overflow-hidden bg-[#020a1c] py-20 lg:py-24">
      <SectionBackground src={`${IMG}/bg-timeline-light-rays.webp`} />
      <div aria-hidden className="absolute inset-0 bg-[#020a1c]/40" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Campaign Timeline"
          title="New Year 2027 B2B Activation Schedule"
          intro="Three straightforward milestones to configure your billing workspace and lock in your 6-month promotional rate."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.tag} className={`${CARD} p-6 sm:p-7`}>
              <span className="inline-flex rounded-md bg-[#12304f] px-2.5 py-1 text-[11px] font-bold text-[#38d5f5]">
                {step.tag}
              </span>
              <h3 className={`mt-4 text-lg font-semibold text-white ${HEADING_FONT}`}>{step.title}</h3>
              <p className={`${BODY} mt-2 text-sm`}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
