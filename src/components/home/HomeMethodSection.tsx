import Section from "@/components/ui/Section";

const steps = [
  { name: "Observe", body: "Understand the organisation." },
  { name: "Question", body: "Challenge assumptions." },
  { name: "Investigate", body: "Research customers, processes and context." },
  { name: "Diagnose", body: "Find the actual problem." },
  { name: "Design", body: "Design the experience and the solution." },
  { name: "Build", body: "Turn it into working software." },
  { name: "Explain", body: "Make the decisions understandable." },
  { name: "Improve", body: "Learn from what happens next." },
];

export default function HomeMethodSection() {
  return (
    <Section variant="light" className="section-rule border-y border-cd-border py-12 md:py-14">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        How we work
      </p>
      <h2 className="mt-2 text-xl font-bold text-cd-txt md:text-2xl">
        Understand. Diagnose. Design. Build. Improve.
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-cd-shade">
        We don&apos;t take an order and start coding. We find the problem, then
        design and build the thing that actually fixes it.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.name} className="rounded-lg border border-cd-border bg-white p-4">
            <p className="font-mono text-[10px] text-cd-shade">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 font-semibold text-cd-txt">{step.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-cd-shade">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-2xl text-sm font-medium text-cd-txt">
        If people do the same thing repeatedly, the system should probably do it.
      </p>
    </Section>
  );
}
