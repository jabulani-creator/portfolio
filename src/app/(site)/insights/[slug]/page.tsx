import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/ui/Section";
import PageBreadcrumbs from "@/components/seo/PageBreadcrumbs";
import { getInsightSlugs } from "@/lib/content/insights";
import { getInsights } from "@/lib/content/queries/insights";
import { getService } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = (await getInsights()).find((item) => item.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article not found",
      description: "This note is not available.",
      path: `/insights/${slug}`,
      robots: { index: false, follow: false },
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
    openGraphType: "article",
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insights = await getInsights();
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  const service = getService(article.serviceSlug);
  const related = insights.filter(
    (item) => item.serviceSlug === article.serviceSlug && item.slug !== article.slug
  );

  return (
    <Section className="pt-10 md:pt-16">
      <PageBreadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
      />
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cd-shade">
        {article.category}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-cd-txt md:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-cd-txt">{article.summary}</p>
      <div className="mt-8 max-w-2xl space-y-4 text-sm leading-relaxed text-cd-shade md:text-base">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
      {service ? (
        <p className="mt-10 text-sm text-cd-txt">
          Part of{" "}
          <Link href={`/services/${service.slug}`} className="font-semibold underline-offset-4 hover:underline">
            {service.title}
          </Link>
          .
        </p>
      ) : null}
      {related.length > 0 ? (
        <div className="mt-12 border-t border-cd-border pt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cd-shade">
            Related
          </h2>
          <ul className="mt-4 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/insights/${item.slug}`} className="text-sm font-medium text-cd-txt hover:underline">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
