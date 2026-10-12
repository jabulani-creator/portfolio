import { LuCheck } from "react-icons/lu";
import type CaseStudy from "../../../../types/CaseStudy";
import type { CaseStudyPageModel } from "../../../../types/CaseStudyV2";
import type { CaseStudyStoryLayer } from "@/lib/content/caseStudyStoryContent";

type Props = {
  caseStudy: CaseStudy;
  marketing: CaseStudyPageModel;
  presentation?: CaseStudyStoryLayer;
};

function listSentence(items: string[]) {
  const clean = items.map((item) => item.trim()).filter(Boolean);
  if (!clean.length) return undefined;
  if (clean.length === 1) return clean[0];
  return `${clean.slice(0, -1).join(", ")} and ${clean[clean.length - 1]}`;
}

export default function CaseStudyGlanceColumns({ caseStudy, marketing, presentation }: Props) {
  const audiences =
    presentation?.glanceAudiences?.filter((card) => card.label && card.items.length) ??
    marketing.experiences.map((column) => ({
      label: column.label,
      title: column.label,
      items: column.items.slice(0, 3),
    }));

  const facts = [
    caseStudy.clientLabel?.trim() ? { label: "Client", value: caseStudy.clientLabel.trim() } : null,
    caseStudy.contextSummary?.trim()
      ? { label: "Sector", value: caseStudy.contextSummary.trim() }
      : null,
    marketing.builtPills.length
      ? { label: "Delivered", value: listSentence(marketing.builtPills.slice(0, 3)) ?? "" }
      : null,
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact?.value));

  if (!facts.length && !audiences.length) return null;

  return (
    <section id="cs-solution" className="bg-cd-bck2">
      <div className="mx-auto w-11/12 max-w-6xl pb-16 md:pb-20">
        <p className="studio-eyebrow">Project at a glance</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-snug tracking-tight text-cd-txt md:text-3xl">
          Who it is for
        </h2>
        {facts.length > 0 && (
          <dl className="mt-8 grid grid-cols-1 overflow-hidden rounded-xl border border-cd-border bg-white lg:grid-cols-3">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-cd-border p-4 last:border-b-0 lg:border-b-0 lg:border-r lg:p-5 lg:last:border-r-0"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-cd-shade">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-base font-semibold text-cd-txt">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {audiences.length > 0 && (
          <ul className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {audiences.map((card) => (
              <li key={card.label} className="rounded-xl border border-cd-border bg-white p-4">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cd-shade">
                  <LuCheck size={14} aria-hidden />
                  {card.label}
                </p>
                <h3 className="mt-3 text-base font-bold leading-snug text-cd-txt">{card.title}</h3>
                <ul className="mt-4 space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-cd-txt">
                      <LuCheck size={14} className="mt-1 shrink-0 text-cd-shade" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
