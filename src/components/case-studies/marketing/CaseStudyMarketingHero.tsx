import Image from "next/image";
import Link from "next/link";
import PageBreadcrumbs from "@/components/seo/PageBreadcrumbs";
import type { PrimaryCta as PrimaryCtaType } from "../../../../types/SiteSettings";
import type CaseStudy from "../../../../types/CaseStudy";
import type { CaseStudyPageModel, CaseStudyWhatBuiltSection } from "../../../../types/CaseStudyV2";

type Props = {
  caseStudy: CaseStudy;
  marketing: CaseStudyPageModel;
  product?: CaseStudyWhatBuiltSection;
  primaryCta?: PrimaryCtaType;
  showSolutionLink?: boolean;
  imageFit?: "contain" | "cover";
};

function shortHeadline(subtitle: string | undefined, thesis: string | undefined, title: string) {
  const candidate = subtitle?.trim();
  if (candidate && candidate.length <= 90) return candidate;
  const line = thesis?.trim();
  if (line && line.length <= 90) return line;
  return title;
}

export default function CaseStudyMarketingHero({
  caseStudy,
  marketing,
  product,
  primaryCta,
  showSolutionLink = false,
  imageFit = "contain",
}: Props) {
  const thesis = caseStudy.oneLineThesis?.trim();
  const headline = shortHeadline(marketing.heroSubtitle, thesis, caseStudy.title);
  const client = caseStudy.clientLabel?.trim();
  const setting = caseStudy.contextSummary?.trim();
  const eyebrow = [client, setting].filter(Boolean).join(" · ") || "Case study";
  const facts = [caseStudy.period?.trim()].filter((fact): fact is string => Boolean(fact));
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Case studies", path: "/case-studies" },
    { name: caseStudy.title, path: `/case-studies/${caseStudy.slug}` },
  ];
  const imageAlt = product?.imageAlt?.trim() || product?.caption?.trim() || product?.title || headline;
  const meta = (
    <>
      {marketing.roleLine.trim() && (
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-cd-shade">{marketing.roleLine}</p>
      )}
      {(facts.length > 0 || caseStudy.liveUrl) && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {facts.map((fact) => (
            <span
              key={fact}
              className="rounded-md border border-cd-border bg-white px-3 py-1.5 text-sm text-cd-shade"
            >
              {fact}
            </span>
          ))}
          {caseStudy.liveUrl && (
            <Link
              href={caseStudy.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn-outline"
            >
              Visit live site ↗
            </Link>
          )}
        </div>
      )}
    </>
  );

  return (
    <header className="bg-cd-bck2 text-cd-txt">
      {product?.imageUrl && (
        <div className="relative min-h-[calc(100dvh-4rem)] md:hidden">
          <Image
            src={product.imageUrl}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-end px-[4.5%] pb-24 pt-8 text-white">
            <PageBreadcrumbs items={crumbs} tone="onDark" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">{eyebrow}</p>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-snug tracking-tight text-white">
              {headline}
            </h1>
            {(primaryCta?.href || showSolutionLink) && (
              <div className="mt-8 flex flex-col gap-3">
                {primaryCta?.href && (
                  <Link href={primaryCta.href} className="pill-btn-inverse w-full text-center">
                    Discuss a similar project
                  </Link>
                )}
                {showSolutionLink && (
                  <a
                    href="#cs-solution"
                    className="inline-flex w-full items-center justify-center rounded-md border border-white px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-white"
                  >
                    Explore the solution
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {product?.imageUrl && <div className="mx-auto w-11/12 max-w-6xl py-8 md:hidden">{meta}</div>}
      <div className={`mx-auto w-11/12 max-w-6xl pb-16 pt-8 md:pb-20 md:pt-14 ${product?.imageUrl ? "hidden md:block" : ""}`}>
        <PageBreadcrumbs items={crumbs} />
        <p className="studio-eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-snug tracking-tight text-cd-txt md:text-5xl">
          {headline}
        </h1>
        {(primaryCta?.href || showSolutionLink) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {primaryCta?.href && (
              <Link href={primaryCta.href} className="pill-btn shrink-0">
                Discuss a similar project
              </Link>
            )}
            {showSolutionLink && (
              <a href="#cs-solution" className="pill-btn-outline shrink-0">
                Explore the solution
              </a>
            )}
          </div>
        )}
        {product?.imageUrl && (
          <figure className="mt-10">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-cd-border bg-white shadow-sm">
              <Image
                src={product.imageUrl}
                alt={imageAlt}
                fill
                className={imageFit === "cover" ? "object-cover object-center" : "object-contain object-top"}
                sizes="(max-width: 1152px) 92vw, 1152px"
              />
            </div>
            {(product.caption?.trim() || product.title?.trim()) && (
              <figcaption className="mt-3 text-sm text-cd-shade">
                {product.caption?.trim() || product.title}
              </figcaption>
            )}
          </figure>
        )}
        {meta}
      </div>
    </header>
  );
}
