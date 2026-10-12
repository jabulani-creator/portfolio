import Link from "next/link";
import Section from "@/components/ui/Section";
import type { InsightArticle } from "@/lib/content/insights";

type Props = {
  insights: InsightArticle[];
};

export default function HomeInsightsGrid({ insights }: Props) {
  const items = insights.slice(0, 4);
  if (!items.length) return null;

  return (
    <Section variant="light" className="section-rule border-y border-cd-border py-12 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
            Insights
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-cd-txt md:text-3xl">
            How we think about the work
          </h2>
        </div>
        <Link
          href="/insights"
          className="font-mono text-xs uppercase tracking-wide text-cd-shade underline-offset-4 hover:text-cd-txt hover:underline"
        >
          All notes →
        </Link>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/insights/${article.slug}`}
              className="studio-card block h-full transition hover:border-cd-txt"
            >
              <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
                {article.category}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-cd-txt">{article.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cd-shade">{article.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
