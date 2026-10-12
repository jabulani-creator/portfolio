import type { Metadata } from "next";
import { getHomePageContent } from "@/lib/content/queries/home";
import { getDefaultSiteShell } from "@/lib/content/defaults";
import { buildPageMetadata } from "@/lib/seo";
import EditorialHeroSection from "@/components/home/EditorialHeroSection";
import HomeNameStrip from "@/components/home/HomeNameStrip";
import HomeFlagshipStory from "@/components/home/HomeFlagshipStory";
import HomeWhatIBuildSection from "@/components/home/HomeWhatIBuildSection";
import HomeInsightsGrid from "@/components/home/HomeInsightsGrid";
import HomePhilosophySection from "@/components/home/HomePhilosophySection";
import { pickFlagshipStudy } from "@/components/home/HomeFlagshipStory";
import HomeMethodSection from "@/components/home/HomeMethodSection";
import HomeProblemStoriesSection from "@/components/home/HomeProblemStoriesSection";
import InvestigatedBusinessesSection from "@/components/home/InvestigatedBusinessesSection";
import MirrorPainSection from "@/components/home/MirrorPainSection";
import HomeAboutTeaser from "@/components/home/HomeAboutTeaser";
import HomeFinalCtaSection from "@/components/home/HomeFinalCtaSection";
import { getInsights } from "@/lib/content/queries/insights";

export const revalidate = 60;

const HOME_TITLE =
  "Jabulani Digital — Software and digital systems in Lusaka";

const STALE_HOME_TITLES = new Set([
  "Home",
  "Jabulani — Websites, Digital Systems & Automation",
  "Websites, Digital Systems & Automation in Lusaka — Jabulani",
  "Digital Experience Consultant",
  "Get found. Get understood. Serve customers better",
]);

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getHomePageContent();
  const shell = siteSettings ?? getDefaultSiteShell();
  const cmsTitle = shell.seoDefaults?.title?.trim();
  const title =
    cmsTitle && !STALE_HOME_TITLES.has(cmsTitle) ? cmsTitle : HOME_TITLE;

  return buildPageMetadata({
    title,
    description:
      shell.seoDefaults?.description?.trim() ||
      shell.categoryHeadline ||
      "Jabulani Digital helps organisations in Zambia understand problems, then design and build the software and digital systems that solve them.",
    path: "/",
  });
}

export default async function Home() {
  const [{ siteSettings, caseStudies }, insights] = await Promise.all([
    getHomePageContent(),
    getInsights(),
  ]);
  const shell = siteSettings ?? getDefaultSiteShell();
  const primaryCta = {
    label: "Start a conversation",
    href: shell.primaryCta?.href || "/start-a-project",
  };
  const flagship = pickFlagshipStudy(caseStudies);

  return (
    <>
      <EditorialHeroSection
        primaryCta={primaryCta}
        contact={shell.contact}
        localTrustLine={shell.localTrustLine}
      />
      <HomeNameStrip caseStudies={caseStudies} />
      <HomeFlagshipStory caseStudies={caseStudies} />
      <HomeWhatIBuildSection />
      <HomeInsightsGrid insights={insights} />
      <HomeMethodSection />
      <HomePhilosophySection primaryCta={primaryCta} />
      <InvestigatedBusinessesSection
        caseStudies={caseStudies}
        excludeSlug={flagship?.slug}
      />
      <HomeProblemStoriesSection caseStudies={caseStudies} />
      <MirrorPainSection />
      <HomeAboutTeaser />
      <HomeFinalCtaSection primaryCta={primaryCta} contact={shell.contact} />
    </>
  );
}
