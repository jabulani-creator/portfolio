import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/content/services";

export const metadata: Metadata = buildPageMetadata({
  title: "What we do",
  description:
    "System reviews, design and branding, websites and apps, business software, and automation for organisations in Zambia.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cd-shade">
        Jabulani Digital
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-cd-txt md:text-5xl">
        What we do
      </h1>
      <p className="studio-body mt-4 max-w-2xl">
        A clearer offer, a website people can use, software for the real work, or
        less of the same task done by hand. Sometimes you need more than one.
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
