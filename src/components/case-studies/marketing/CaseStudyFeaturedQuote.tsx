import Section from "@/components/ui/Section";

type Props = {
  quote: string;
  attribution?: string;
};

export default function CaseStudyFeaturedQuote({ quote, attribution }: Props) {
  return (
    <Section variant="default" className="!py-10 md:!py-14">
      <blockquote className="max-w-2xl border-l border-cd-border pl-6">
        <p className="text-lg leading-relaxed text-cd-txt">&ldquo;{quote}&rdquo;</p>
        {attribution && <footer className="mt-4 text-sm text-cd-shade">{attribution}</footer>}
      </blockquote>
    </Section>
  );
}
