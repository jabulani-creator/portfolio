import { buildRoadstarV2MarketingFields } from "./roadstar-v2-marketing";

/**
 * Roadstar Driving School — Sanity caseStudy document (text only).
 * Spelling: Roadstar (one word).
 *
 * After seed, add in Studio:
 * - Hero image (+ alt)
 * - Story → What I built → Screenshot per row
 * - Problem stories → Card image
 * - SEO if you want a custom title
 * Then publish.
 */

export const ROADSTAR_CASE_STUDY_ID = "caseStudy-roadstar";

export function buildRoadstarCaseStudyDocument(options?: {
  isPublished?: boolean;
}) {
  const isPublished = options?.isPublished ?? false;

  return {
    _id: ROADSTAR_CASE_STUDY_ID,
    _type: "caseStudy" as const,
    title: "Roadstar Driving School",
    slug: { _type: "slug" as const, current: "roadstar" },
    isPublished,
    showOnWebsite: isPublished,
    featured: false,
    category: "software",
    oneLineThesis:
      "From Facebook interest to one enrolment front door — courses, fees, and a staff CMS, with payments and lessons ready underneath.",
    role: "Strategy · UX · Full-stack development",
    context: "Driving school digital platform · Lusaka",
    period: "2026",
    projectTags: "Public site · Staff CMS · Find Your Course · Phased platform",
    clientLabel: "Roadstar Driving School",
    contextSummary: "Driving school · Emmasdale and Thornpark, Lusaka",
    excerpt:
      "Roadstar needed a digital driving school platform in Lusaka, not another brochure. Fees, licence classes, and enrolment lived in Facebook posts, WhatsApp, and several phone numbers.",
    liveUrl: "https://roadstar.jabulani.digital",
    engagementDuration: "Phase 1 demo shipped · production domain still ahead",
    engagementType: "client",
    contextStats: [
      { label: "Live demo", value: "roadstar.jabulani.digital" },
      { label: "Diagnostic", value: "SAVT 4.5 / 12" },
      { label: "Primary line", value: "+260 975 072617" },
    ],
    customerJourney:
      "Discover on Facebook → right licence class → package and fee → branch → enquire",
    observation: `Roadstar Driving School (Emmasdale, Lusaka; second branch Thornpark) had social visibility and an active enrolment line, but no owned website. Fees, licence classes, what was included versus RTSA, and which package suited a beginner lived in posts, chats, and oral answers.

A 21 July 2026 diagnostic scored the public journey SAVT 4.5/12 — severe conversion friction. The owner’s vision went past a website: transparent fees, online payment, credit-based lessons, scheduling, and a learning centre. That reclassified the work from a brochure site to a phased digital driving school.`,
    evidence: `Sources: owner conversation, Facebook and competitor audit, RTSA fee-pathway research, and journey mapping.

There was no owned website, so competitors could publish prices Roadstar could only explain in chat. Seven revenue leaks sat on that gap: no dated price matrix, no package-fit guidance, demand landing on Facebook, fragmented contact, unorganised trust proof, unstructured enquiries, and an unclear professional offer. Staff time went to repeating basics. The owner already needed payments, credits, scheduling, and learning, so Phase 1 had to be the front door of a platform, not a dead-end brochure.

The course ladder was seeded as a draft. Specific fees stay out of this case study until the owner confirms them.`,
    decision: `Three layers, shipped in phases:

Public conversion — courses and fees, Find Your Course, how it works, an RTSA guide, fleet, instructors, locations, FAQs, and enquire or WhatsApp.

Staff content control — login and a CMS for courses, fleet, instructors, branches, RTSA, and FAQs, with draft then approve.

Deferred but real — student portal, payments, lesson booking, and practice papers. The backend is present. Those screens are Phase 2 and later.

Phase 1 captures structured leads and enquiries. It does not register students or take payment. No guaranteed-pass claims.`,
    implementation: `Public site at roadstar.jabulani.digital: catalogue, Find Your Course, fleet and instructors, RTSA guide, locations, and contact leads.

Staff: login into dashboard modules for courses, fleet, instructors, branches, RTSA items, and FAQs.

Stack: Next.js, React, TypeScript, Tailwind, Django and Django REST framework, JWT, Postgres, Docker, Gunicorn, Nginx, and PM2.

Find Your Course asks for experience, class, transmission, branch, and schedule, recommends one package, then continues on WhatsApp or the enquiry form. A price change is an edit and an approval in the dashboard, not a new deploy.

Seeded baseline: draft course ladder pending owner confirmation, fleet vehicles, instructors, FAQs, RTSA rows, and a frozen Emmasdale contact. Thornpark is listed without an invented map pin. Fleet photos are not uploaded yet.`,
    outcome: `Phase 1 covers the core of the diagnosis: no owned front door, opaque packages, mixed RTSA costs, fragmented contact, and no way for the owner to edit the offer. The demo is live. Production still needs the real domain (roadstardriving.co.zm), photos, fee confirmation, and a payment provider when the commerce screens ship.

Next is adoption and Phase 2: named content ownership, consented photos, a leads inbox, payments, and a student portal on the APIs already built.`,
    scopeNote: `Implemented: public site, Find Your Course, structured leads and enquire, staff CMS, JWT roles, and platform APIs for students, commerce, scheduling, and learning. Not in this phase: online checkout, student portal screens, finance and scheduler calendars, learning screens, WhatsApp broadcast, or a native app. Installment policy is still owner-confirmed. Thornpark’s pin is still soft.`,
    outcomeHighlight:
      "Facebook and WhatsApp interest → one site for class, package, fee, branch, and enquiry",
    outcomeMetrics: [
      {
        label: "Diagnostic",
        value: "SAVT 4.5 / 12 before the front door",
        isTarget: false,
      },
      {
        label: "Phase 1",
        value: "Public site and staff CMS live on the demo",
        isTarget: false,
      },
    ],
    clientQuote:
      "Roadstar did not only need a nicer website. They needed one place that answers the enrolment questions Facebook never could — and a system that can grow into payments, lessons, and learning.",
    clientQuoteAttribution: "Project framing from the business diagnostic",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Django",
      "Postgres",
      "Docker",
    ],
    beforeAfter: {
      headline: "Before and after",
      items: [
        {
          label: "Where the offer lived",
          before: "Facebook posts, WhatsApp, and memory.",
          after: "A public site the owner can update.",
        },
        {
          label: "Pricing",
          before: "A different answer every week, tuition mixed with RTSA.",
          after: "School fees and the state pathway kept apart.",
        },
        {
          label: "First conversation",
          before: "Staff re-diagnosed every beginner in chat.",
          after: "Find Your Course recommends a package first.",
        },
      ],
    },
    closingBridge:
      "If your school still closes every enrolment in WhatsApp, the friction is structural — a platform can hold the public offer and the staff workflow without replacing the instructor.",
    seoTitle: "Roadstar Driving School — one enrolment front door",
    seoDescription:
      "How Roadstar Driving School in Lusaka moved from Facebook and WhatsApp to a public site, a staff CMS, and a platform ready for payments and lessons.",
    publishedAt: new Date().toISOString(),
    ...buildRoadstarV2MarketingFields(),
  };
}
