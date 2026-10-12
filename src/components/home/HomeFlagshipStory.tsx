import Link from "next/link";
import Image from "next/image";
import Section from "@/components/ui/Section";
import type CaseStudy from "../../../types/CaseStudy";
import { orderHomeCaseStudies } from "@/lib/content/homeCaseStudyOrder";
import { getHomeCaseTeaser } from "@/lib/content/homeCaseStudyTeasers";
import { caseStudyVisual } from "@/lib/content/caseStudyVisual";

type Props = {
  caseStudies: CaseStudy[];
};

export function pickFlagshipStudy(caseStudies: CaseStudy[]): CaseStudy | undefined {
  const ordered = orderHomeCaseStudies(caseStudies);
  return ordered.find((item) => item.featured) ?? ordered[0];
}

export default function HomeFlagshipStory({ caseStudies }: Props) {
  const study = pickFlagshipStudy(caseStudies);
  if (!study) return null;

  const teaser = getHomeCaseTeaser(study.slug);
  const headline =
    teaser?.selectedHeadline ?? study.oneLineThesis ?? study.excerpt ?? study.title;
  const visual = caseStudyVisual(study);

  return (
    <Section className="py-16 md:py-24">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        Selected work
      </p>
      <div className="mt-8 grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Link
          href={`/case-studies/${study.slug}`}
          className="group relative block min-w-0 aspect-[16/10] overflow-hidden rounded-xl border border-cd-border bg-cd-bck2"
        >
          {visual ? (
            <Image
              src={visual.src}
              alt={visual.alt}
              fill
              className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-display text-4xl font-bold text-cd-border">
              {study.title.slice(0, 1)}
            </span>
          )}
        </Link>
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-cd-txt md:text-3xl">
            {study.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cd-shade md:text-lg">{headline}</p>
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
