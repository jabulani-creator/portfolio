import Link from "next/link";
import Section from "@/components/ui/Section";
import type CaseStudy from "../../../types/CaseStudy";

type Props = {
  caseStudies: CaseStudy[];
};

export default function HomeNameStrip({ caseStudies }: Props) {
  const names = caseStudies.map((study) => study.title).filter(Boolean);
  if (!names.length) return null;

  return (
    <Section variant="light" className="section-rule border-y border-cd-border !py-8">
      <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-cd-shade">
        Organisations we have worked with
      </p>
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {caseStudies.map((study) => (
          <li key={study._id}>
            <Link
              href={`/case-studies/${study.slug}`}
              className="font-display text-lg font-bold text-cd-txt hover:underline"
            >
              {study.title}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
