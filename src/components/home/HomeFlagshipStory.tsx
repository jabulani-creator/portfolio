import Link from "next/link";
import Image from "next/image";
import Section from "@/components/ui/Section";
import type CaseStudy from "../../../types/CaseStudy";
import { getHomeCaseTeaser } from "@/lib/content/homeCaseStudyTeasers";

type Props = {
  caseStudies: CaseStudy[];
};

export default function HomeFlagshipStory({ caseStudies }: Props) {
  const study =
    caseStudies.find((item) => item.slug === "emmasdale-sda-church") ??
    caseStudies.find((item) => item.featured) ??
    caseStudies[0];
  if (!study) return null;

  const teaser = getHomeCaseTeaser(study.slug);
  const headline =
    teaser?.selectedHeadline ?? study.oneLineThesis ?? study.excerpt ?? study.title;

  return (
    <Section className="py-12 md:py-16">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        Flagship
      </p>
      <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold text-cd-txt md:text-3xl">
        {headline}
      </h2>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-cd-border bg-cd-bck2">
          {study.heroImage ? (
            <Image
              src={study.heroImage}
              alt={study.heroImageAlt?.trim() || study.title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-cd-shade">
              {study.title}
            </div>
          )}
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
            {study.title}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cd-shade md:text-base">
            {teaser?.selectedBody ||
              study.excerpt ||
              "A real organisation, a real workflow, and a system built around how the work actually happens."}
          </p>
          <Link
            href={`/case-studies/${study.slug}`}
            className="mt-6 inline-block text-sm font-semibold text-cd-txt underline-offset-4 hover:underline"
          >
            Read the case study →
          </Link>
        </div>
      </div>
    </Section>
  );
}
