import { groq } from "next-sanity";
import { sanityClient } from "../client";
import { INSIGHTS, type InsightArticle } from "../insights";

const insightProjection = groq`{
  title,
  "slug": slug.current,
  summary,
  category,
  serviceSlug,
  body
}`;

function fromCms(doc: {
  title?: string;
  slug?: string;
  summary?: string;
  category?: string;
  serviceSlug?: string;
  body?: string;
}): InsightArticle | null {
  if (!doc.slug || !doc.title) return null;
  const paragraphs = (doc.body ?? "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  return {
    slug: doc.slug,
    title: doc.title,
    summary: doc.summary?.trim() || "",
    category: doc.category?.trim() || "Insight",
    serviceSlug: doc.serviceSlug?.trim() || "",
    paragraphs: paragraphs.length ? paragraphs : [doc.summary?.trim() || doc.title],
  };
}

/** Published Sanity notes override the same slug. Code essays remain until you publish replacements. */
export async function getInsights(): Promise<InsightArticle[]> {
  const fromSanity = await sanityClient.fetch<
    { title?: string; slug?: string; summary?: string; category?: string; serviceSlug?: string; body?: string }[]
  >(groq`*[_type == "insight" && isPublished == true] | order(_updatedAt desc)${insightProjection}`);

  const bySlug = new Map(INSIGHTS.map((article) => [article.slug, article]));
  for (const doc of fromSanity ?? []) {
    const article = fromCms(doc);
    if (article) bySlug.set(article.slug, article);
  }
  return [...bySlug.values()];
}
