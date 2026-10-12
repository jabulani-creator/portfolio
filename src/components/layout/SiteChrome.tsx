import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MobileBookBar from "@/components/layout/MobileBookBar";
import type SiteSettings from "../../../types/SiteSettings";

type Shell = Pick<
  SiteSettings,
  | "siteTitle"
  | "navigation"
  | "primaryCta"
  | "footerCopy"
  | "contact"
  | "localTrustLine"
  | "operatingSince"
>;

type Props = {
  shell: Shell;
  children: React.ReactNode;
};

export default function SiteChrome({ shell, children }: Props) {
  return (
    <>
      <SiteHeader
        siteTitle={shell.siteTitle}
        navigation={shell.navigation}
        primaryCta={shell.primaryCta}
      />
      <main className="flex-1 pb-16 pt-16 md:pb-0">
        {children}
      </main>
      <SiteFooter
        siteTitle={shell.siteTitle}
        footerCopy={shell.footerCopy}
        contact={shell.contact}
        primaryCta={shell.primaryCta}
        localTrustLine={shell.localTrustLine}
        operatingSince={shell.operatingSince}
      />
      <MobileBookBar primaryCta={shell.primaryCta} />
    </>
  );
}
