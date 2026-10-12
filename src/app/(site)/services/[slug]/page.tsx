import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "@/components/services/ServicePageView";
import { getService, getServiceSlugs } from "@/lib/content/services";
import { getInsights } from "@/lib/content/queries/insights";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service not found",
      description: "This service page is not available.",
      path: `/services/${slug}`,
      robots: { index: false, follow: false },
    });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const insights = (await getInsights()).filter(
    (article) => article.serviceSlug === service.slug
  );
  return <ServicePageView service={service} insights={insights} />;
}
