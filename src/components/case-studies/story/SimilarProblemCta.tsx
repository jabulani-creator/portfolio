import Section from "@/components/ui/Section";
import PrimaryCta from "@/components/layout/PrimaryCta";
import Link from "next/link";
import { PrimaryCta as PrimaryCtaType } from "../../../../types/SiteSettings";
import CaseStudy from "../../../../types/CaseStudy";

type Props = {
  primaryCta: PrimaryCtaType;
  next?: CaseStudy | null;
};

export default function SimilarProblemCta({ primaryCta, next }: Props) {
  return (
    <Section variant="default" className="section-rule pb-28 md:pb-20">
      <div className="rounded-2xl bg-cd-txt px-8 py-14 text-center text-white md:px-16">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Have a similar problem in your organisation?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70">
          Whether you need a better public website, clearer communication, or a digital system
          that supports how the organisation works, let&apos;s discuss what is not working and
          what a practical solution could look like.
        </p>
        <div className="mt-8 flex justify-center">
          <PrimaryCta
            cta={{ ...primaryCta, label: "Discuss your project" }}
            variant="inverse"
          />
        </div>
        {next && (
          <Link
            href={`/case-studies/${next.slug}`}
            className="mt-8 inline-block font-mono text-xs uppercase tracking-wide text-white/60 hover:text-white"
          >
            Next case study → {next.title}
          </Link>
        )}
      </div>
    </Section>
  );
}
