import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import { getHowIWorkContent } from "@/lib/content/queries/howIWork";
import { getSiteSettings } from "@/lib/content/queries/site";
import {
  getDefaultSiteShell,
  resolveHowIWorkContent,
} from "@/lib/content/defaults";
import ProcessStepsList from "@/components/how-i-work/ProcessStepsList";
import ScopeBoundary from "@/components/how-i-work/ScopeBoundary";
import BuildFollowOn from "@/components/how-i-work/BuildFollowOn";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How we work",
  description:
    "Jabulani Digital observes, diagnoses, designs, and builds. We do not start from a package menu.",
  path: "/how-i-work",
});

export default async function HowIWorkPage() {
  const [content, siteSettings] = await Promise.all([
    getHowIWorkContent(),
    getSiteSettings(),
  ]);

  const data = resolveHowIWorkContent(content);
  const shell = siteSettings ?? getDefaultSiteShell();
  const primaryCta = {
    label: "Start a conversation",
    href: shell.primaryCta?.href || "/start-a-project",
  };

  return (
    <>
      <Section className="pt-12 md:pt-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-cd-cta">
          Process
        </p>
        <h1 className="mt-3 text-3xl font-bold text-cd-txt md:text-4xl">
          How we work
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-cd-shade">{data.intro}</p>
      </Section>
      <ProcessStepsList steps={data.processSteps} />
      <ScopeBoundary line={data.scopeBoundaryLine} />
      <BuildFollowOn
        summary={data.buildFollowOnSummary}
        primaryCta={primaryCta}
      />
    </>
  );
}
