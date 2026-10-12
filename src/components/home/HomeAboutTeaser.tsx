import Link from "next/link";
import Section from "@/components/ui/Section";

export default function HomeAboutTeaser() {
  return (
    <Section variant="default" className="py-12 md:py-14">
      <p className="font-mono text-[10px] uppercase tracking-wide text-cd-shade">
        The firm
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-cd-txt">
        Jabulani Digital
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cd-shade md:text-base">
        Jabulani is a software engineer and digital problem solver based in Lusaka.
        The business is Jabulani Digital — software, design, and customer experience,
        used to diagnose problems and build the systems that solve them.
      </p>
      <Link
        href="/about"
        className="mt-6 inline-block text-sm font-semibold text-cd-txt underline-offset-4 hover:underline"
      >
        About the firm →
      </Link>
    </Section>
  );
}
