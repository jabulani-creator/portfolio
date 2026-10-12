import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import ProseContent from "@/components/ui/ProseContent";
import { getAboutContent } from "@/lib/content/queries/about";
import { getSiteSettings } from "@/lib/content/queries/site";
import {
  getDefaultSiteShell,
  resolveFounderProfile,
} from "@/lib/content/defaults";
import AdvantageBlock from "@/components/about/AdvantageBlock";
import AboutCta from "@/components/about/AboutCta";
import FounderIntro from "@/components/about/FounderIntro";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Jabulani Digital is based in Lusaka. We help organisations understand a problem, then design and build the digital system that solves it.",
  path: "/about",
});

export default async function AboutPage() {
  const [profile, siteSettings] = await Promise.all([
    getAboutContent(),
    getSiteSettings(),
  ]);

  const data = resolveFounderProfile(profile);
  const shell = siteSettings ?? getDefaultSiteShell();
  const primaryCta = {
    label: "Start a conversation",
    href: shell.primaryCta?.href || "/start-a-project",
  };

  return (
    <>
      <FounderIntro profile={data} />

      <Section variant="light">
        <div className="grid gap-6 md:grid-cols-2">
          <AdvantageBlock
            title="How we look at a problem"
            body={data.investigationAdvantage}
          />
          <AdvantageBlock
            title="How we build"
            body={data.implementationAdvantage}
          />
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-bold text-cd-txt">
          Background
        </h2>
        <p className="mt-4 leading-relaxed text-cd-shade">
          {data.credibilityCopy}
        </p>
        {data.body && data.body.length > 0 && (
          <div className="mt-6">
            <ProseContent value={data.body} />
          </div>
        )}
      </Section>

      <AboutCta primaryCta={primaryCta} />
    </>
  );
}
