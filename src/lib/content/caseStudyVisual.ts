import type CaseStudy from "../../../types/CaseStudy";

/** Product screenshot when Sanity has one. Otherwise the case study's main image. */
export function caseStudyVisual(study: CaseStudy): { src: string; alt: string } | null {
  const shot = study.whatBuilt?.find((row) => row.imageUrl);
  if (shot?.imageUrl) {
    return {
      src: shot.imageUrl,
      alt: shot.imageAlt || shot.caption || shot.title || study.title,
    };
  }
  if (study.heroImage) {
    return {
      src: study.heroImage,
      alt: study.heroImageAlt?.trim() || study.title,
    };
  }
  return null;
}
