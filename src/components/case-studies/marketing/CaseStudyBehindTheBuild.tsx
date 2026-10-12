import { LuChevronDown } from "react-icons/lu";
import Section from "@/components/ui/Section";
import type { ReactNode } from "react";

type Group = {
  title: string;
  children: ReactNode;
};

type Props = {
  groups: Group[];
};

export default function CaseStudyBehindTheBuild({ groups }: Props) {
  if (!groups.length) return null;

  return (
    <Section variant="default" id="cs-behind-the-build" className="!py-16 md:!py-20">
      <p className="studio-eyebrow">Behind the build</p>
      <h2 className="mt-3 max-w-3xl font-display text-2xl font-bold tracking-tight text-cd-txt md:text-3xl">
        Research, structure, and build notes
      </h2>
      <p className="studio-body mt-4 max-w-2xl">
        Open a section for the investigation, the structure, or the build notes.
      </p>
      <div className="mt-10 w-full border-t border-cd-border">
        {groups.map((group) => (
          <details key={group.title} className="group w-full border-b border-cd-border">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cd-txt [&::-webkit-details-marker]:hidden">
              <span className="flex-1 text-lg font-semibold text-cd-txt md:text-xl">{group.title}</span>
              <LuChevronDown
                size={18}
                className="shrink-0 text-cd-shade transition-transform duration-200 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="cs-deep w-full pb-4">{group.children}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}
