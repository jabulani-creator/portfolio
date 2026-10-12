import type { CaseStudyPageModel } from "../../../../types/CaseStudyV2";
import { CaseStudyMarketingSection } from "./caseStudyMarketingSection";

type Props = {
  marketing: CaseStudyPageModel;
};

export default function CaseStudyBeforeAfterBand({ marketing }: Props) {
  const rows = marketing.whatChanged
    .map((row) => ({ before: row.before.trim(), after: row.after.trim() }))
    .filter((row) => row.before && row.after)
    .slice(0, 3);

  if (!rows.length) return null;

  return (
    <CaseStudyMarketingSection eyebrow="The shift" title="Before and after">
      <ul className="divide-y divide-cd-border overflow-hidden rounded-xl border border-cd-border bg-white">
        {rows.map((row) => (
          <li key={row.before} className="grid gap-4 p-6 md:grid-cols-2 md:gap-10 md:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cd-shade">Before</p>
              <p className="mt-2 text-base leading-relaxed text-cd-shade">{row.before}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cd-txt">Delivered</p>
              <p className="mt-2 text-base leading-relaxed text-cd-txt">{row.after}</p>
            </div>
          </li>
        ))}
      </ul>
    </CaseStudyMarketingSection>
  );
}
