import Link from "next/link";
import {
  LuFingerprint,
  LuMonitorSmartphone,
  LuPlus,
  LuScanSearch,
  LuWorkflow,
  LuZap,
} from "react-icons/lu";
import Section from "@/components/ui/Section";

const services = [
  {
    title: "System reviews",
    href: "/services/digital-diagnostics",
    icon: LuScanSearch,
    points: [
      "Name what is actually broken",
      "Follow the customer and the staff path",
      "Leave with a roadmap, not a guess",
    ],
  },
  {
    title: "Design & branding",
    href: "/services/brand-and-identity",
    icon: LuFingerprint,
    points: [
      "Say who you are in one clear way",
      "Look the same on the web, Google, and WhatsApp",
      "Build trust before the first enquiry",
    ],
  },
  {
    title: "Websites & apps",
    href: "/services/digital-experience",
    icon: LuMonitorSmartphone,
    points: [
      "Help people find you",
      "Make the offer understandable",
      "Give them one obvious next step",
    ],
  },
  {
    title: "Business software",
    href: "/services/business-software",
    icon: LuWorkflow,
    points: [
      "Retire the spreadsheet and the paper chase",
      "Match how the work already happens",
      "Give staff a system they will actually use",
    ],
  },
  {
    title: "Automation & AI",
    href: "/services/automation-and-ai",
    icon: LuZap,
    points: [
      "Find the task people repeat",
      "Let the system run that loop",
      "Keep people for the judgment",
    ],
  },
];

function ServiceBody({
  points,
  href,
}: {
  points: string[];
  href: string;
}) {
  return (
    <>
      <ul className="mt-4 space-y-3 text-base leading-relaxed text-cd-shade">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span aria-hidden className="text-cd-txt">
              ·
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="mt-4 inline-block text-sm font-semibold text-cd-txt underline-offset-4 hover:underline"
      >
        Read more →
      </Link>
    </>
  );
}

export default function HomeWhatIBuildSection() {
  return (
    <Section id="services" variant="default" className="section-rule border-y border-cd-border py-16 md:py-24">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        What we do
      </p>
      <h2 className="mt-3 max-w-2xl text-2xl font-bold leading-snug text-cd-txt md:text-3xl">
        Five ways your work gets easier.
      </h2>

      <div className="mt-6 divide-y divide-cd-border border-y border-cd-border md:hidden">
        {services.map((item) => {
          const Icon = item.icon;
          return (
            <details key={item.title} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
                <Icon size={18} className="shrink-0 text-cd-txt" aria-hidden />
                <span className="flex-1 font-semibold text-cd-txt">{item.title}</span>
                <LuPlus
                  size={16}
                  className="shrink-0 text-cd-shade transition group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <div className="pb-4 pl-7">
                <ServiceBody points={item.points} href={item.href} />
              </div>
            </details>
          );
        })}
      </div>

      <div className="mt-10 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {services.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="studio-card flex flex-col transition hover:-translate-y-0.5 hover:border-cd-txt">
              <Icon size={18} className="text-cd-txt" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-cd-txt">{item.title}</h3>
              <div className="flex-1">
                <ServiceBody points={item.points} href={item.href} />
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
