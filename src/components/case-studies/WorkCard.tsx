import Link from "next/link";
import Image from "next/image";
import CaseStudy, {
  getCategoryLabel,
  getFirstPrimaryMapOutcome,
} from "../../../types/CaseStudy";
import { caseStudyVisual } from "@/lib/content/caseStudyVisual";

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/** At most three labels: category, one industry, one year. */
function workCardPills(study: CaseStudy): string[] {
  const pills: string[] = [];
  const category = getCategoryLabel(study.category);
  if (category && category !== "Case study") pills.push(category);

  const industry = (study.projectTags ?? "")
    .split("·")
    .map((tag) => tag.trim())
    .find((tag) => tag && !/platform|software|digital/i.test(tag));
  if (industry) pills.push(titleCase(industry));

  const year = study.period?.match(/\d{4}/)?.[0];
  if (year) pills.push(year);

  return pills.slice(0, 3);
}

type Props = {
  caseStudy: CaseStudy;
  size?: "default" | "large";
};

function PlaceholderVisual({ title }: { title: string }) {
  return (
    <div className="flex h-full min-h-[280px] w-full items-end border border-cd-border bg-cd-bck p-8 md:min-h-[360px]">
      <span className="font-mono text-4xl font-bold text-cd-border md:text-6xl">
        {title.slice(0, 1)}
      </span>
    </div>
  );
}

export default function WorkCard({ caseStudy, size = "default" }: Props) {
  const pills = workCardPills(caseStudy);
  const mapOutcome = getFirstPrimaryMapOutcome(caseStudy);
  const highlight =
    caseStudy.outcomeHighlight ??
    (mapOutcome ? mapOutcome.slice(0, 120) : undefined);
  const isLarge = size === "large";
  const visual = caseStudyVisual(caseStudy);
  const isProductShot = Boolean(
    caseStudy.whatBuilt?.some((row) => row.imageUrl && visual?.src === row.imageUrl)
  );

  return (
    <article className="group overflow-hidden rounded-xl border border-cd-border bg-white transition hover:shadow-md">
      <Link href={`/case-studies/${caseStudy.slug}`} className="block">
        <div
          className={`relative bg-cd-bck2 ${
            isLarge ? "aspect-[16/10]" : "aspect-[16/9]"
          }`}
        >
          {visual ? (
            <Image
              src={visual.src}
              alt={visual.alt}
              fill
              className={
                isProductShot
                  ? "object-cover object-top"
                  : "object-cover grayscale transition duration-500 group-hover:grayscale-0"
              }
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          ) : (
            <PlaceholderVisual title={caseStudy.title} />
          )}
        </div>
        <div className="border-t border-cd-border p-6 md:p-8">
          {pills.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {pills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-md border border-cd-border bg-cd-bck2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-cd-shade"
                >
                  {pill}
                </li>
              ))}
            </ul>
          )}
          <h2
            className={`font-bold tracking-tight ${
              pills.length ? "mt-4" : ""
            } ${isLarge ? "text-2xl md:text-3xl" : "text-xl"}`}
          >
            {caseStudy.title}
          </h2>
          {(caseStudy.oneLineThesis || caseStudy.excerpt) && (
            <p className="mt-3 text-sm leading-relaxed text-cd-shade">
              {caseStudy.oneLineThesis ?? caseStudy.excerpt}
            </p>
          )}
          {highlight && (
            <p className="mt-4 font-mono text-xs text-cd-shade">{highlight}</p>
          )}
          <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-wide">
            View case study →
          </span>
        </div>
      </Link>
    </article>
  );
}
