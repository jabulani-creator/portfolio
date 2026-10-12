/** Sanity-shaped Story fields for Roadstar (text only — screenshots added in Studio). */
export function buildRoadstarV2MarketingFields() {
  return {
    layout: "marketing" as const,
    useMarketingPageLayout: true,
    marketingPage: {
      roleLine:
        "Driving school digital platform · Strategy · UX · Full-stack development",
      heroContext:
        "Roadstar needed a digital driving school platform in Lusaka — not another brochure site. Fees, licence classes, branch details, and enrolment lived across Facebook posts, WhatsApp threads, multiple phone numbers, and the office.",
      opportunity:
        "Create one mobile-friendly platform that turns social interest into the right licence class, a clear package and cost, a branch, and an enquiry — and give the owner a place to keep that truth current.",
    },
    heroSubtitle: "From Facebook interest to one enrolment front door.",
    deliverables: ["Public website", "Staff CMS", "Platform foundation"],
    challenge: {
      headline: "Interest was visible — but there was no digital centre for enrolment.",
      signals: [
        "Facebook",
        "WhatsApp",
        "Multiple phone numbers",
        "Walk-ins",
        "Third-party directories",
        "No owned website",
      ],
    },
    featuresSectionTitle: "One platform. Two experiences live. More built underneath.",
    platformColumns: [
      {
        _type: "object" as const,
        label: "Public",
        items: [
          "Courses & fees",
          "Find Your Course",
          "Fleet",
          "Instructors",
          "Locations",
          "RTSA & licensing",
          "FAQs",
          "Contact / WhatsApp",
        ],
      },
      {
        _type: "object" as const,
        label: "Staff",
        items: [
          "Courses",
          "Fleet",
          "Instructors",
          "Branches",
          "RTSA content",
          "FAQs",
          "Publish / approve",
        ],
      },
      {
        _type: "object" as const,
        label: "Ready later",
        items: [
          "Students",
          "Payments & credits",
          "Lesson scheduling",
          "Practice papers",
        ],
      },
    ],
    whatBuilt: [
      {
        _type: "object" as const,
        title: "Public website",
        body: "Courses, fees, Find Your Course, fleet, instructors, locations, an RTSA guide, and a way to enquire. Prospects land on one site: class, package, fee, branch, then Enquire or WhatsApp.",
      },
      {
        _type: "object" as const,
        title: "Staff CMS",
        body: "Owner-editable catalogue for courses, fleet, instructors, branches, FAQs, and RTSA content. Draft, then approve. Changing a price no longer means updating posts, oral answers, and memory.",
      },
      {
        _type: "object" as const,
        title: "Find Your Course",
        body: "A guided selector — experience, class, transmission, branch, schedule — that recommends one package before WhatsApp. It qualifies the enquiry. It is not a booking engine.",
      },
      {
        _type: "object" as const,
        title: "Platform foundation",
        body: "Django APIs for leads, students, commerce, scheduling, and learning are seeded. Student, payment, and lesson screens are next. Phase 1 captures structured leads and enquiries, not student registration.",
      },
    ],
    storyBeforeAfter: {
      headline: "Before and after",
      items: [
        {
          _type: "object" as const,
          before: "No Roadstar website; the offer trapped in Facebook posts and chats",
          after: "Live public site with courses, fees, fleet, and locations",
        },
        {
          _type: "object" as const,
          before: "“How much?” answered differently every week",
          after: "A dated course catalogue the owner can update in the CMS",
        },
        {
          _type: "object" as const,
          before: "Tuition mixed with RTSA and medical costs in people’s heads",
          after: "Roadstar fees separated from RTSA pathway guidance",
        },
        {
          _type: "object" as const,
          before: "Multiple phone numbers in circulation",
          after: "One primary line: +260 975 072617",
        },
        {
          _type: "object" as const,
          before: "Staff diagnose every beginner chat from scratch",
          after: "Find Your Course recommends a package before WhatsApp",
        },
      ],
    },
    approach: {
      intro:
        "The interesting part wasn't building pages — it was figuring out that Roadstar needed a phased platform, not a static brochure.",
      steps: [
        {
          _type: "object" as const,
          name: "Investigate",
          detail: "Stakeholders · Facebook · competitors · RTSA · journeys",
        },
        {
          _type: "object" as const,
          name: "Diagnose",
          detail: "Seven revenue leaks · SAVT · where commitment breaks",
        },
        {
          _type: "object" as const,
          name: "Architect",
          detail: "Public front door first · backend owns publish, payment, and schedule truth",
        },
        {
          _type: "object" as const,
          name: "Build",
          detail: "Next.js site and CMS · Django domain APIs",
        },
        {
          _type: "object" as const,
          name: "Ship",
          detail: "Live demo at roadstar.jabulani.digital",
        },
      ],
    },
    storyThreads: [
      {
        _type: "object" as const,
        title: "Find Your Course",
        threadKey: "roadstar-find-your-course",
        cardEyebrow: "Enrolment",
        description:
          "Every beginner chat restarted the same diagnosis: which class, which package, which branch.",
        narrative:
          "Prospects arrived from Facebook already interested, then stalled while staff re-explained packages in WhatsApp. Find Your Course asks for experience, class, transmission, branch, and schedule, then recommends one package before the chat continues. It is a selector, not a booking engine. The enquiry that reaches reception already has intent.",
        buildChallenge:
          "Recommending one honest package without pretending the tool could book a lesson or take payment.",
        placement: "caseStudyAndHome",
        priority: 1,
        category: "process",
        editorialMeta: { visibility: "public", importance: "primary" },
        solution: {
          decision: "Qualify before WhatsApp, instead of diagnosing every beginner from scratch.",
          implementation:
            "Guided selector ending in one recommendation, plus WhatsApp or the enquiry form.",
          outcome: "Hotter enquiries, and a clearer brief for reception.",
        },
      },
      {
        _type: "object" as const,
        title: "School fees vs RTSA",
        threadKey: "roadstar-fees-vs-rtsa",
        cardEyebrow: "Pricing",
        description:
          "People asked for a total cost and mixed Roadstar tuition with RTSA and medical fees.",
        narrative:
          "A prospect asking “how much?” was often asking for tuition, the provisional licence, the medical, the test, and printing as one number. The site now keeps Roadstar packages on the courses and fees pages, and the state pathway on a licensing page the owner can date and edit. There are no pass guarantees.",
        placement: "caseStudyMain",
        priority: 2,
        category: "administration",
        editorialMeta: { visibility: "public", importance: "primary" },
        solution: {
          decision: "Separate school fees from the statutory pathway.",
          implementation: "Courses and fees, plus a licensing and RTSA section in the CMS.",
          outcome: "An honest tuition-plus-statutory story, without a fake all-in price.",
        },
      },
      {
        _type: "object" as const,
        title: "One number, two branches",
        threadKey: "roadstar-one-contact",
        cardEyebrow: "Trust",
        description:
          "Several phone numbers were in circulation, and Thornpark was known by area more than by a pin.",
        narrative:
          "Emmasdale has a fixed address on Vubu Road. Thornpark is a second branch, but inventing a map pin would have been a lie. The public site freezes one primary line, +260 975 072617, and lists both branches without pretending Thornpark has a precise pin yet.",
        placement: "caseStudyMain",
        priority: 3,
        category: "communication",
        editorialMeta: { visibility: "public", importance: "secondary" },
        solution: {
          decision: "One contact point, and honest branch detail.",
          implementation: "Locations pages and CMS branches, with the primary phone and WhatsApp throughout.",
          outcome: "A contact block that can be trusted when the production domain goes live.",
        },
      },
      {
        _type: "object" as const,
        title: "Prices the owner can change",
        threadKey: "roadstar-cms-prices",
        cardEyebrow: "Staff CMS",
        description:
          "Changing a fee meant editing Facebook posts, correcting chats, and hoping memory matched.",
        narrative:
          "The catalogue is a draft course ladder across Class B, C1, and C — Full, Standard, Half, Refresher, and test prep — pending the owner’s confirmation of the figures. Staff log in, edit the course, and approve it. The public courses and fees pages then show that version. Specific prices stay out of this case study until the owner confirms them.",
        buildChallenge:
          "Shipping a publish-and-approve CMS without locking in fee figures that were still oral.",
        placement: "caseStudyAndHome",
        priority: 4,
        category: "administration",
        editorialMeta: { visibility: "public", importance: "primary" },
        solution: {
          decision: "A dated catalogue the owner edits, not a brochure that needs a developer.",
          implementation: "Dashboard course editor with draft, then approve.",
          outcome: "One link can answer how much and which package, once the owner confirms the ladder.",
        },
      },
    ],
    outcomes: [
      {
        _type: "object" as const,
        type: "shift",
        before:
          "Prospects discovered Roadstar on Facebook, then stalled asking for prices, classes, and what was included.",
        after: "They land on one site: class, package, fee, branch, then Enquire or WhatsApp.",
      },
      {
        _type: "object" as const,
        type: "shift",
        before: "Changing a price meant updating posts, oral answers, and memory.",
        after:
          "The owner updates courses, fleet, instructors, FAQs, and RTSA content from a staff dashboard.",
      },
      {
        _type: "object" as const,
        type: "shift",
        before:
          "Diagnostic score SAVT 4.5 / 12 — severe conversion friction across speed, access, visibility, and trust.",
        after:
          "An owned front door is live on the demo. The production domain, photos, and payments are still the go-live gate.",
      },
      {
        _type: "object" as const,
        type: "highlight",
        label: "Live demo",
        value: "roadstar.jabulani.digital",
      },
    ],
  };
}
