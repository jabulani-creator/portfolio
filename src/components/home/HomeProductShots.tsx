import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import type CaseStudy from "../../../types/CaseStudy";

type Shot = {
  key: string;
  src: string;
  alt: string;
  title: string;
  href: string;
};

type Props = {
  caseStudies: CaseStudy[];
};

export default function HomeProductShots({ caseStudies }: Props) {
  const shots: Shot[] = [];
  for (const study of caseStudies) {
    for (const [index, row] of (study.whatBuilt ?? []).entries()) {
      if (!row.imageUrl) continue;
      shots.push({
        key: `${study.slug}-${index}`,
        src: row.imageUrl,
        alt: row.imageAlt || row.caption || row.title || study.title,
        title: row.title || study.title,
        href: `/case-studies/${study.slug}`,
      });
      if (shots.length >= 4) break;
    }
    if (shots.length >= 4) break;
  }

  if (!shots.length) {
    for (const study of caseStudies) {
      if (!study.heroImage) continue;
      shots.push({
        key: study.slug,
        src: study.heroImage,
        alt: study.heroImageAlt?.trim() || study.title,
        title: study.title,
        href: `/case-studies/${study.slug}`,
      });
      if (shots.length >= 4) break;
    }
  }
  if (!shots.length) return null;

  return (
    <Section className="py-12 md:py-16">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        The product
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-cd-txt md:text-3xl">
        Systems people actually use
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {shots.map((shot) => (
          <li key={shot.key}>
            <Link href={shot.href} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-cd-border bg-cd-bck2">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.01]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-cd-txt">{shot.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
