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

export default function EditorialHeroSection({
  primaryCta,
  contact,
  localTrustLine,
}: Props) {
  return (
    <Section variant="default" className="pt-14 pb-8 md:pt-20 md:pb-10">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cd-shade">
            Jabulani Digital · Lusaka
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-cd-txt md:text-5xl lg:text-6xl">
            We solve business problems with software, design and digital systems.
          </h1>
          <p className="studio-body mt-5 max-w-2xl text-base md:text-lg">
            We help organisations understand where customers, information and internal
            processes are getting stuck — then we design and build digital solutions
            that make things work better.
          </p>
          <p className="mt-5 max-w-2xl text-sm font-medium text-cd-txt md:text-base">
            Get found. Get understood. Serve customers better.
          </p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cd-shade md:text-xs">
            Digital experience · Brand & identity · Business software · Automation & AI · Diagnostics
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
            <p className="mt-6 text-xs text-cd-shade">{localTrustLine}</p>
          ) : (
            <p className="mt-6 text-xs text-cd-shade">
              Based in Lusaka · Working with Zambian businesses and organisations
            </p>
          )}
        </div>
        <HomeEnquiryForm contact={contact} />
      </div>
    </Section>
  );
}
