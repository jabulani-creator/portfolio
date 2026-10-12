import Link from "next/link";
import Section from "@/components/ui/Section";
import PrimaryCta from "@/components/layout/PrimaryCta";
import { PrimaryCta as PrimaryCtaType } from "../../../types/SiteSettings";

type Props = {
  primaryCta: PrimaryCtaType;
};

export default function HomePhilosophySection({ primaryCta }: Props) {
  return (
    <Section variant="default" className="py-16 md:py-24">
      <h2 className="max-w-2xl text-2xl font-bold leading-snug tracking-tight text-cd-txt md:text-3xl">
        The problem isn&apos;t always the website.
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-cd-shade">
        Sometimes the solution is a website. Sometimes it is a brand, a booking
        system, custom software, or automation. Sometimes it is all of them.
        Diagnose before you build.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="studio-card flex flex-col">
          <h3 className="font-semibold text-cd-txt">Have a problem you want to solve?</h3>
          <p className="mt-4 flex-1 text-base leading-relaxed text-cd-shade">
            Tell us what&apos;s happening. We&apos;ll help you figure out what the
            solution should be.
          </p>
          <PrimaryCta cta={primaryCta} variant="solid" className="mt-6 w-full sm:w-auto" />
        </article>
        <article className="studio-card flex flex-col">
          <h3 className="font-semibold text-cd-txt">Not sure what you need?</h3>
          <p className="mt-4 flex-1 text-base leading-relaxed text-cd-shade">
            Start with a digital diagnostic — journeys, presence, and where work
            is getting stuck — before spending on the wrong build.
          </p>
          <Link
            href="/digital-experience-diagnostic"
            className="pill-btn-outline mt-6 inline-flex w-full justify-center sm:w-auto"
          >
            Request a digital diagnostic
          </Link>
        </article>
      </div>
    </Section>
  );
}
