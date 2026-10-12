import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { buildPageMetadata } from "@/lib/seo";
import { getInsights } from "@/lib/content/queries/insights";
import { getService } from "@/lib/content/services";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Short essays on branding, customer journeys, business software, and automation from Jabulani Digital.",
  path: "/insights",
});

export default async function InsightsPage() {
  const insights = await getInsights();
  return (
    <Section className="pt-16 md:pt-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cd-shade">
        Notebook
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-cd-txt md:text-5xl">
        Insights
      </h1>
      <p className="studio-body mt-4 max-w-2xl">
        How we think about problems — before, during, and after a build. Each note
        sits with the service it belongs to.
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {insights.map((article) => {
          const service = getService(article.serviceSlug);
          return (
            <li key={article.slug}>
              <Link
                href={`/insights/${article.slug}`}
                className="studio-card block h-full transition hover:border-cd-txt"
              >
                <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
                  {article.category}
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-cd-txt">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-cd-shade">{article.summary}</p>
                {service ? (
                  <p className="mt-4 text-xs font-medium text-cd-txt">{service.title}</p>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
