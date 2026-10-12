/** Home case study copy — visual proof + selected work sections. */
export type HomeCaseTeaser = {
  visualTitle: string;
  cardLine: string;
  selectedHeadline: string;
  selectedBody: string;
  roleLine: string;
  headline: string;
  badge: string;
};

export const HOME_CASE_TEASERS: Record<string, HomeCaseTeaser> = {
  "emmasdale-sda-church": {
    visualTitle: "Church digital platform",
    cardLine:
      "Public website, member experiences, and leadership workflows in one platform.",
    selectedHeadline: "From scattered communication to one digital centre.",
    selectedBody:
      "An SDA church website and digital platform in Lusaka — public site, member experiences, and leadership workflows in one place.",
    roleLine: "Strategy · UX · Full-stack development",
    headline: "Turning scattered church communication into a digital ecosystem.",
    badge: "PLATFORM",
  },
  nikwisa: {
    visualTitle: "Discovery & marketplace platform",
    cardLine: "Connecting people with places, activities, and businesses.",
    selectedHeadline: "Building discovery infrastructure for Zambia.",
    selectedBody:
      "A local discovery platform for Zambia — places, activities, and businesses, with clearer paths to enquire.",
    roleLine: "Product strategy · UX · Full-stack development",
    headline: "A destination business with untapped digital demand.",
    badge: "PLATFORM",
  },
  roadstar: {
    visualTitle: "Driving school platform",
    cardLine: "Courses, fees, and a staff CMS instead of another Facebook thread.",
    selectedHeadline: "From Facebook interest to one enrolment front door.",
    selectedBody:
      "A Lusaka driving school with a public site for class, package, fee, and branch — and a dashboard so the owner can keep that offer current.",
    roleLine: "Strategy · UX · Full-stack development",
    headline: "One place that answers the enrolment questions Facebook never could.",
    badge: "PLATFORM",
  },
};

export const HOME_CASE_STUDY_ORDER = ["emmasdale-sda-church", "nikwisa", "roadstar"] as const;

export function getHomeCaseTeaser(slug: string): HomeCaseTeaser | undefined {
  return HOME_CASE_TEASERS[slug];
}
