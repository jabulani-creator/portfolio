import type CaseStudy from "../../../types/CaseStudy";
import type { PrimaryCta as PrimaryCtaType } from "../../../types/SiteSettings";
import {
  getContentBlocksForPlacement,
  getEvidenceMediaForSection,
  getInvestigationNarrative,
  getTestimonialDisplay,
  NarrativeAnchor,
} from "../../../types/CaseStudy";
import { migrateCaseStudyV1ToV2 } from "@/lib/content/migrateCaseStudyV1ToV2";
import { toCaseStudyPageModel, hasDeepDiveContent } from "@/lib/content/toCaseStudyPageModel";
import type { CaseStudyPageModel } from "../../../types/CaseStudyV2";
import CaseStudyMarketingHero from "@/components/case-studies/marketing/CaseStudyMarketingHero";
import CaseStudyGlanceColumns from "@/components/case-studies/marketing/CaseStudyGlanceColumns";
import CaseStudyChallengeSection from "@/components/case-studies/marketing/CaseStudyChallengeSection";
import CaseStudyExperiencesTable from "@/components/case-studies/marketing/CaseStudyExperiencesTable";
import CaseStudyWhatBuiltSection from "@/components/case-studies/marketing/CaseStudyWhatBuiltSection";
import CaseStudyApproachSection from "@/components/case-studies/marketing/CaseStudyApproachSection";
import CaseStudyFeaturedQuote from "@/components/case-studies/marketing/CaseStudyFeaturedQuote";
import CaseStudyBehindTheBuild from "@/components/case-studies/marketing/CaseStudyBehindTheBuild";
import SimilarProblemCta from "@/components/case-studies/story/SimilarProblemCta";
import EvidenceMediaSection from "@/components/case-studies/EvidenceMediaSection";
import NarrativeSection from "@/components/case-studies/NarrativeSection";
import InvestigationDetailSection from "@/components/case-studies/InvestigationDetailSection";
import WorkflowsSection from "@/components/case-studies/WorkflowsSection";
import ScopeNoteSection from "@/components/case-studies/ScopeNoteSection";
import TechnologyRoleSection from "@/components/case-studies/TechnologyRoleSection";
import CaseStudyContentBlocks from "@/components/case-studies/CaseStudyContentBlocks";
import SystemBlueprintSection from "@/components/case-studies/story/SystemBlueprintSection";
import {
  buildStoryLayerFromCaseStudy,
  deepDiveToStoryLayer,
  getCaseStudyStoryLayer,
} from "@/lib/content/caseStudyStoryContent";

type Props = {
  slug: string;
  caseStudy: CaseStudy;
  primaryCta: PrimaryCtaType;
  nextCaseStudy: CaseStudy | null;
};

function SectionEvidence({
  caseStudy,
  anchor,
}: {
  caseStudy: CaseStudy;
  anchor: NarrativeAnchor;
}) {
  const items = getEvidenceMediaForSection(caseStudy.evidenceMedia, anchor);
  return items.length ? <EvidenceMediaSection items={items} /> : null;
}

export default function CaseStudyMarketingView({
  slug,
  caseStudy,
  primaryCta,
  nextCaseStudy,
}: Props) {
  const marketing: CaseStudyPageModel = toCaseStudyPageModel(caseStudy);
  const presentation = getCaseStudyStoryLayer(slug);
  const v2 = migrateCaseStudyV1ToV2(caseStudy);
  const story = hasDeepDiveContent(caseStudy)
    ? deepDiveToStoryLayer(v2.deepDive!)
    : buildStoryLayerFromCaseStudy(slug, caseStudy);
  const testimonial = getTestimonialDisplay(caseStudy);
  const measured = (caseStudy.outcomeMetrics ?? []).filter(
    (metric) => metric.isTarget === false && /\d/.test(metric.value ?? "")
  );

  const blocksScope = getContentBlocksForPlacement(caseStudy.contentBlocks, "scope");
  const blocksQuote = getContentBlocksForPlacement(caseStudy.contentBlocks, "quote");

  const productShots = marketing.whatBuilt.filter((row) => row.imageUrl);
  const heroShot = productShots[0];
  const moreShots = productShots.slice(1);
  const pageImage = caseStudy.heroImage
    ? { imageUrl: caseStudy.heroImage, imageAlt: caseStudy.heroImageAlt }
    : heroShot;

  const discovery = Boolean(
    getInvestigationNarrative(caseStudy) || caseStudy.investigation
  );
  const architecture = Boolean(story.blueprintMonospace || caseStudy.techStack?.length);
  const build = Boolean(
    caseStudy.workflows?.length || caseStudy.scopeNote || blocksScope.length
  );

  const groups = [
    discovery
      ? {
          title: "Discovery and research",
          children: (
            <>
              {getInvestigationNarrative(caseStudy) && (
                <NarrativeSection
                  label="How we investigated"
                  body={getInvestigationNarrative(caseStudy)}
                  step={2}
                  variant="light"
                />
              )}
              <InvestigationDetailSection investigation={caseStudy.investigation} />
              <SectionEvidence caseStudy={caseStudy} anchor="evidence" />
            </>
          ),
        }
      : null,
    architecture
      ? {
          title: "Architecture and design decisions",
          children: (
            <>
              <SystemBlueprintSection story={story} />
              <TechnologyRoleSection techStack={caseStudy.techStack} role={caseStudy.role} />
            </>
          ),
        }
      : null,
    build
      ? {
          title: "Implementation",
          children: (
            <>
              <WorkflowsSection workflows={caseStudy.workflows} />
              <CaseStudyContentBlocks blocks={blocksScope} />
              {caseStudy.scopeNote && <ScopeNoteSection note={caseStudy.scopeNote} />}
            </>
          ),
        }
      : null,
  ].flatMap((group) => (group ? [group] : []));

  return (
    <>
      <CaseStudyMarketingHero
        caseStudy={caseStudy}
        marketing={marketing}
        product={pageImage}
        imageFit={caseStudy.heroImage ? "cover" : "contain"}
        primaryCta={primaryCta}
        showSolutionLink={marketing.experiences.length > 0 || Boolean(presentation.glanceAudiences?.length)}
      />
      <CaseStudyGlanceColumns
        caseStudy={caseStudy}
        marketing={marketing}
        presentation={presentation}
      />
      {measured.length > 0 && (
        <section className="bg-cd-bck2">
          <div className="mx-auto w-11/12 max-w-6xl pb-16">
            <p className="studio-eyebrow">Measured</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {measured.slice(0, 3).map((metric) => (
                <li key={metric.label ?? metric.value} className="rounded-xl border border-cd-border bg-white p-6">
                  <p className="font-display text-3xl font-bold text-cd-txt">{metric.value}</p>
                  {metric.label && <p className="mt-2 text-sm text-cd-shade">{metric.label}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CaseStudyChallengeSection caseStudy={caseStudy} presentation={presentation} />
      {marketing.experiences.length > 0 && !presentation.glanceAudiences?.length && (
        <CaseStudyExperiencesTable marketing={marketing} />
      )}
      {testimonial && (
        <CaseStudyFeaturedQuote
          quote={testimonial.quote}
          attribution={testimonial.attribution}
        />
      )}
      {marketing.approachSteps.length > 0 && <CaseStudyApproachSection marketing={marketing} />}
      {moreShots.length > 0 && <CaseStudyWhatBuiltSection blocks={moreShots} />}
      <CaseStudyBehindTheBuild groups={groups} />
      <CaseStudyContentBlocks blocks={blocksQuote} />
      <SimilarProblemCta primaryCta={primaryCta} next={nextCaseStudy} />
    </>
  );
}
