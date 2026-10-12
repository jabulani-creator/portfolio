import Link from "next/link";
import Section from "@/components/ui/Section";
import type { InsightArticle } from "@/lib/content/insights";

type Props = {
  insights: InsightArticle[];
};

export default function HomeInsightsGrid({ insights }: Props) {
  const items = insights.slice(0, 8);
  if (!items.length) return null;

  return (
    <Section variant="default" className="section-rule border-y border-cd-border py-16 md:py-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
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
      <p className="mb-3 font-mono text-[10px] uppercase tracking-wide text-cd-shade md:hidden">
        Swipe
      </p>
      <ul className="flex w-full min-w-0 max-w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
        {items.map((article) => (
          <li
            key={article.slug}
            className="w-[85%] shrink-0 snap-start md:w-auto md:min-w-0 md:shrink"
          >
            <Link
              href={`/insights/${article.slug}`}
              className="studio-card block h-full break-words transition hover:border-cd-txt"
            >
              <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
                {article.category}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug text-cd-txt">{article.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-cd-shade">{article.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
