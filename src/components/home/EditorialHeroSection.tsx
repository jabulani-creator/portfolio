import Link from "next/link";
import Section from "@/components/ui/Section";
import HomeEnquiryForm from "@/components/home/HomeEnquiryForm";
import {
  ContactIntake,
  PrimaryCta as PrimaryCtaType,
} from "../../../types/SiteSettings";

type Props = {
  primaryCta: PrimaryCtaType;
  contact: ContactIntake;
  localTrustLine?: string;
};

const tags = [
  { label: "System reviews", href: "/services/digital-diagnostics" },
  { label: "Design & branding", href: "/services/brand-and-identity" },
  { label: "Websites & apps", href: "/services/digital-experience" },
  { label: "Business software", href: "/services/business-software" },
  { label: "Automation & AI", href: "/services/automation-and-ai" },
];

export default function EditorialHeroSection({
  primaryCta,
  contact,
  localTrustLine,
}: Props) {
  return (
    <Section
      variant="default"
      className="!flex !min-h-[calc(100dvh-4rem)] !flex-col !justify-center !py-8 md:!py-10"
    >
      <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cd-shade">
            Jabulani Digital · Lusaka
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.15] tracking-tight text-cd-txt md:text-5xl lg:text-6xl">
            Digital systems that stop the work from breaking.
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-cd-txt">
            So you can serve more customers, with less of the same task done by hand.
          </p>
          <ul className="mt-8 flex max-w-full flex-wrap gap-3">
            {tags.map((tag) => (
              <li key={tag.href}>
                <Link
                  href={tag.href}
                  className="inline-flex rounded-full border border-cd-border bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-cd-txt"
                >
                  {tag.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden flex-col gap-3 sm:flex-row sm:flex-wrap md:flex">
            <Link href={primaryCta.href || "/start-a-project"} className="pill-btn w-full text-center sm:w-auto">
              {primaryCta.label || "Start a conversation"}
            </Link>
            <Link
              href="/digital-experience-diagnostic"
              className="pill-btn-outline w-full text-center sm:w-auto"
            >
              Request a diagnostic
            </Link>
          </div>
          {localTrustLine ? (
            <p className="mt-6 hidden text-xs text-cd-shade md:block">{localTrustLine}</p>
          ) : (
            <p className="mt-6 hidden text-xs text-cd-shade md:block">
              Based in Lusaka · Working with Zambian businesses and organisations
            </p>
          )}
        </div>
        <div className="hidden lg:block">
          <HomeEnquiryForm contact={contact} />
        </div>
      </div>
    </Section>
  );
}
