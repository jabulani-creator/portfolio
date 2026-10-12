import {
  LuBlocks,
  LuCircleHelp,
  LuEye,
  LuMessagesSquare,
  LuPenLine,
  LuPlus,
  LuRefreshCw,
  LuScanSearch,
  LuSearch,
} from "react-icons/lu";
import Section from "@/components/ui/Section";

const steps = [
  { name: "Observe", body: "See how the organisation actually runs.", icon: LuEye },
  { name: "Question", body: "Challenge the assumption you arrived with.", icon: LuCircleHelp },
  { name: "Investigate", body: "Follow customers, staff, and the paperwork.", icon: LuSearch },
  { name: "Diagnose", body: "Name the real problem.", icon: LuScanSearch },
  { name: "Design", body: "Shape the experience and the solution.", icon: LuPenLine },
  { name: "Build", body: "Turn it into working software.", icon: LuBlocks },
  { name: "Explain", body: "Make the decisions understandable.", icon: LuMessagesSquare },
  { name: "Improve", body: "Learn from what happens next.", icon: LuRefreshCw },
];

export default function HomeMethodSection() {
  return (
    <Section variant="dark" className="py-12 md:py-16">
      <p className="font-mono text-[10px] uppercase tracking-wide text-white/60">
        How we work
      </p>
      <h2 className="mt-2 text-xl font-bold text-white md:text-2xl">
        Understand. Diagnose. Design. Build. Improve.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
        You do not pick a package. We name the problem, then build the thing that fixes it.
      </p>
      <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <details key={step.name} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <Icon size={16} className="shrink-0 text-white" aria-hidden />
                <span className="font-mono text-[10px] text-white/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-semibold text-white">{step.name}</span>
                <LuPlus
                  size={16}
                  className="shrink-0 text-white/50 transition group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="pb-4 pl-7 text-sm text-white/70">{step.body}</p>
            </details>
          );
        })}
      </div>
      <p className="mx-auto mt-16 max-w-4xl text-balance text-center font-display text-3xl font-bold leading-snug tracking-tight text-white md:text-5xl">
        If people do the same thing repeatedly, the system should probably do it.
      </p>
    </Section>
  );
}
