import Link from "next/link";
import { LuCircleAlert } from "react-icons/lu";
import Section from "@/components/ui/Section";

const pains = [
  "People keep asking questions that are already on your website.",
  "Enquiries come in, but too few become customers.",
  "Customers cannot find your location, prices, or services.",
  "Staff keep doing by hand what a system could handle.",
  "A new website is on the table, and nobody is sure what it should do.",
];

export default function MirrorPainSection() {
  return (
    <Section variant="default" className="section-rule border-y border-cd-border py-16 md:py-24">
      <h2 className="text-2xl font-bold leading-snug text-cd-txt md:text-3xl">
        Does any of this sound familiar?
      </h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {pains.map((line) => (
          <li
            key={line}
            className="flex gap-4 rounded-xl border border-cd-border bg-white p-6 text-base leading-relaxed text-cd-txt shadow-sm"
          >
            <LuCircleAlert className="mt-0.5 shrink-0 text-cd-txt" size={18} aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm font-semibold text-cd-txt">
        If you recognize the problem,{" "}
        <Link href="/start-a-project" className="underline-offset-4 hover:underline">
          start a conversation
        </Link>
        .
      </p>
    </Section>
  );
}
