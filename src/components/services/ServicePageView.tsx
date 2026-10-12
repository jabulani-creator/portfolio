import Link from "next/link";
import Section from "@/components/ui/Section";
import PageBreadcrumbs from "@/components/seo/PageBreadcrumbs";
import type { ServicePage } from "@/lib/content/services";
import { SERVICES } from "@/lib/content/services";
import type { InsightArticle } from "@/lib/content/insights";

type Props = {
  service: ServicePage;
  insights: InsightArticle[];
};

export default function ServicePageView({ service, insights }: Props) {
  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <Section className="pb-10 pt-10 md:pt-16">
        <PageBreadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]}
        />
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cd-shade">
          {service.index} · Services
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-cd-txt md:text-5xl">
          {service.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg font-medium text-cd-txt">{service.promise}</p>
        <p className="studio-body mt-4 max-w-2xl">{service.definition}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/start-a-project" className="pill-btn w-full text-center sm:w-auto">
            Start a conversation
          </Link>
          {service.slug === "digital-diagnostics" ? (
            <Link
              href="/digital-experience-diagnostic"
              className="pill-btn-outline w-full text-center sm:w-auto"
            >
              The Digital Business Check
            </Link>
          ) : null}
        </div>
      </Section>

      <Section variant="light" className="section-rule border-y border-cd-border">
        <h2 className="font-display text-2xl font-bold text-cd-txt">What this is</h2>
        <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-cd-shade md:text-base">
          {service.explanation.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold text-cd-txt">Principles</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {service.principles.map((principle, index) => (
            <li key={principle.title} className="studio-card">
              <p className="font-mono text-[10px] text-cd-shade">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold text-cd-txt">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cd-shade">{principle.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section variant="light" className="section-rule border-y border-cd-border">
        <h2 className="font-display text-2xl font-bold text-cd-txt">How engagements look</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {service.shapes.map((shape) => (
            <article key={shape.title} className="studio-card">
              <h3 className="font-semibold text-cd-txt">{shape.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cd-shade">{shape.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold text-cd-txt">In the work</h2>
        <p className="mt-3 max-w-2xl text-sm text-cd-shade">
          These case studies show this service in a real organisation — not a feature list.
        </p>
        <ul className="mt-8 space-y-4">
          {service.cases.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/case-studies/${item.slug}`}
                className="group block rounded-lg border border-cd-border p-5 transition hover:border-cd-txt"
              >
                <h3 className="font-semibold text-cd-txt group-hover:underline">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cd-shade">{item.angle}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section variant="light" className="section-rule border-y border-cd-border">
        <h2 className="font-display text-2xl font-bold text-cd-txt">From the notebook</h2>
        <p className="mt-3 max-w-2xl text-sm text-cd-shade">
          Short essays on how we think about this work.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {insights.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/insights/${article.slug}`}
                className="studio-card block h-full transition hover:border-cd-txt"
              >
                <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
                  {article.category}
                </p>
                <h3 className="mt-2 font-semibold text-cd-txt">{article.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cd-shade">{article.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cd-shade">
          Other services
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                className="pill-btn-outline inline-flex"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
