import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/content/services";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Digital diagnostics, brand and identity, digital experience, business software, and automation — how Jabulani Digital helps organisations in Zambia.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cd-shade">
        Jabulani Digital
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-cd-txt md:text-5xl">
        Services
      </h1>
      <p className="studio-body mt-4 max-w-2xl">
        We diagnose, design, and build. The solution might be a clearer brand, a
        better customer journey, a business system, or automation — sometimes more
        than one.
      </p>
      <ol className="mt-12 space-y-4">
        {SERVICES.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="group grid gap-3 rounded-lg border border-cd-border p-6 transition hover:border-cd-txt md:grid-cols-[4rem_1fr]"
            >
              <p className="font-mono text-xs text-cd-shade">{service.index}</p>
              <div>
                <h2 className="font-display text-2xl font-bold text-cd-txt group-hover:underline">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-cd-txt">{service.promise}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cd-shade">
                  {service.definition}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}
