import { LuCheck } from "react-icons/lu";
import type CaseStudy from "../../../../types/CaseStudy";
import type { CaseStudyStoryLayer } from "@/lib/content/caseStudyStoryContent";
import { getPublicStoryThreads } from "@/lib/content/toCaseStudyPageModel";
import { CaseStudyMarketingSection } from "./caseStudyMarketingSection";

type Card = {
  key: string;
  title: string;
  tags: string[];
  before?: string;
  now?: string;
};

type Props = {
  caseStudy: CaseStudy;
  presentation?: CaseStudyStoryLayer;
};

function oneSentence(text?: string) {
  const value = text?.trim();
  if (!value) return undefined;
  const end = value.search(/[.!?](\s|$)/);
  if (end === -1) return value;
  return value.slice(0, end + 1);
}

function cardsFromThreads(caseStudy: CaseStudy): Card[] {
  return getPublicStoryThreads(caseStudy)
    .filter((thread) => thread.placement !== "archiveOnly")
    .map((thread) => ({
      key: thread.threadKey || thread.title || thread.description || "friction",
      title: thread.title?.trim() || "What was in the way",
      tags: thread.cardEyebrow?.trim() ? [thread.cardEyebrow.trim()] : [],
      before: oneSentence(thread.description),
      now: oneSentence(thread.solution?.outcome),
      priority: thread.priority ?? 99,
    }))
    .filter((point) => point.title && point.before)
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 4)
    .map(({ priority: _priority, ...card }) => card);
}

export default function CaseStudyChallengeSection({ caseStudy, presentation }: Props) {
  const designed = presentation?.challengeCards?.filter((card) => card.title && card.before) ?? [];
  const points: Card[] = designed.length
    ? designed.map((card) => ({
        key: card.title,
        title: card.title,
        tags: card.tags,
        before: card.before,
        now: card.now,
      }))
    : cardsFromThreads(caseStudy);

  if (!points.length) return null;

  const title = presentation?.challengeTitle?.trim() || "What was getting in the way";
  const intro = presentation?.challengeIntro?.trim();

  return (
    <CaseStudyMarketingSection id="cs-challenge" eyebrow="The challenge" title={title} intro={intro}>
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {points.map((point, index) => (
          <li
            key={point.key}
            className="flex h-full flex-col rounded-xl border border-cd-border bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-xs text-cd-shade">{String(index + 1).padStart(2, "0")}</p>
              {point.tags.length > 0 && (
                <ul className="flex flex-wrap justify-end gap-1.5">
                  {point.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-cd-border px-2 py-0.5 text-xs font-medium text-cd-txt"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <h3 className="mt-3 text-base font-bold leading-snug text-cd-txt">{point.title}</h3>
            {point.before && (
              <>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-cd-shade">
                  Before
                </p>
                <p className="mt-2 text-sm leading-relaxed text-cd-shade">{point.before}</p>
              </>
            )}
            {point.now && (
              <div className="mt-auto pt-4">
                <div className="rounded-md bg-cd-bck2 p-4">
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cd-txt">
                    <LuCheck size={14} aria-hidden />
                    Now
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cd-txt">{point.now}</p>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </CaseStudyMarketingSection>
  );
}
