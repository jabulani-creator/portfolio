import Link from "next/link";
import Section from "@/components/ui/Section";

const services = [
  {
    index: "01",
    title: "Digital diagnostics",
    body: "Before you build, understand what is actually broken — customer journeys, websites, processes, and where information gets stuck.",
    outcome: "Findings, recommendations, and a roadmap.",
    href: "/services/digital-diagnostics",
    link: "About diagnostics",
  },
  {
    index: "02",
    title: "Brand & digital identity",
    body: "A brand people can recognise and trust — positioning, visual identity, and how the organisation shows up on the web, Google, and WhatsApp.",
    outcome: "Launch or rebrand as a system, not a logo.",
    href: "/services/brand-and-identity",
    link: "About brand and identity",
  },
  {
    index: "03",
    title: "Digital experience",
    body: "Websites and journeys that help people find the organisation, understand the offer, and take the next step.",
    outcome: "A digital front door, not a brochure.",
    href: "/services/digital-experience",
    link: "About digital experience",
  },
  {
    index: "04",
    title: "Business software",
    body: "When spreadsheets, WhatsApp and paper are no longer enough, we build the system around how the organisation actually works.",
    outcome: "Portals, dashboards, registration, reporting, workflows.",
    href: "/services/business-software",
    link: "About business software",
  },
  {
    index: "05",
    title: "Automation & AI",
    body: "If people repeatedly do the same thing, we ask whether the system should do it instead — notifications, reporting, enquiry, and document work.",
    outcome: "Less repetitive work. Clearer service.",
    href: "/services/automation-and-ai",
    link: "About automation and AI",
  },
];

export default function HomeWhatIBuildSection() {
  return (
    <Section id="services" variant="light" className="section-rule border-y border-cd-border py-12 md:py-16">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        What we do
      </p>
      <h2 className="mt-2 max-w-2xl text-xl font-bold text-cd-txt md:text-2xl">
        Five ways we help an organisation work better.
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((item) => (
          <article key={item.title} className="studio-card flex flex-col">
            <p className="font-mono text-[10px] text-cd-shade">{item.index}</p>
            <h3 className="mt-2 text-sm font-bold text-cd-txt">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-cd-shade">{item.body}</p>
            <p className="mt-3 text-xs font-medium text-cd-txt">{item.outcome}</p>
            <Link
              href={item.href}
              className="mt-4 text-sm font-semibold text-cd-txt underline-offset-4 hover:underline"
            >
              {item.link} →
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
