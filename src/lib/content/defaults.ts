import Offer from "../../../types/Offer";
import SiteSettings from "../../../types/SiteSettings";
import HowIWorkContent from "../../../types/HowIWork";
import FounderProfile from "../../../types/FounderProfile";
import RetainerOffer from "../../../types/RetainerOffer";
import CaseStudy from "../../../types/CaseStudy";
import {
  emmasdaleEvidence,
  nikwisaEvidence,
} from "./caseStudyEvidenceContent";

/**
 * Fallback shell used only when no published siteSettings exist in Sanity.
 * Long-term truth lives in CMS — update via /admin, not here.
 */
export function getDefaultSiteShell(): SiteSettings {
  return {
    _id: "default",
    siteTitle: "Jabulani Digital",
    categoryHeadline:
      "We diagnose, design and build digital systems that solve real organisational problems.",
    homepageVariant: "diagnostic",
    navigation: [
      { label: "Services", href: "/services", order: 1 },
      { label: "Work", href: "/case-studies", order: 2 },
      { label: "Insights", href: "/insights", order: 3 },
      { label: "How we work", href: "/how-i-work", order: 4 },
      { label: "About", href: "/about", order: 5 },
    ],
    primaryCta: {
      label: "Start a conversation",
      href: "/start-a-project",
    },
    contact: {
      email: "charinga@gmail.com",
      phone: "+260977862033",
      linkedin: "https://www.linkedin.com/in/jabulani-charinga-33b030222",
    },
    footerCopy:
      "Jabulani Digital — digital solutions and software for organisations in Zambia.",
    localTrustLine:
      "Based in Lusaka — working with Zambian lodges, churches, schools, and SMEs.",
    operatingSince: "2019",
    seoDefaults: {
      title: "Jabulani Digital — Software and digital systems in Lusaka",
      description:
        "Jabulani Digital helps organisations in Zambia understand problems, then design and build the software and digital systems that solve them.",
    },
  };
}

/**
 * Fallback offer used only when no published offer exists in Sanity.
 * Long-term truth lives in CMS — update via /admin, not here.
 */
export function getDefaultOffer(): Offer {
  return {
    _id: "default",
    title: "Digital Experience Diagnostic",
    seoTitle: "Website audit & customer journey review in Lusaka",
    seoDescription:
      "A digital experience diagnostic for organisations in Zambia — find where the customer journey breaks before you rebuild.",
    slug: "digital-experience-diagnostic",
    summary:
      "A structured investigation into how customers discover, evaluate, and interact with your organisation — and where that experience is breaking down.",
    turnaround: "~1 week",
    /** Internal / CMS reference — not shown on public pages */
    priceLabel: "K12,000 – K18,000",
    priceNote: "Scoped after discovery · deliverables + walkthrough call",
    walkthroughCallDescription:
      "We walk through the findings together — not a PDF dropped into your inbox.",
    processSummary:
      "Investigate the customer journey and evidence, diagnose where experience breaks, decide what to fix first — then scope any build from findings.",
    ctaLabel: "Start a conversation",
    faq: [
      {
        order: 1,
        question: "Isn't this just a free website audit?",
        answer:
          "No. A generic audit lists technical issues. This is a structured investigation across the customer journey — discovery, clarity, local visibility, reviews, competitive experience, and commercial friction — with eight named outputs and a live walkthrough, not a checklist PDF.",
      },
      {
        order: 2,
        question: "What if I already know I need a new website?",
        answer:
          "That's fine. You don't necessarily need a standalone diagnostic. If the project is already well understood, we can scope the build directly on the Start a Project page. The diagnostic is most useful when the problem is unclear, the existing experience needs investigation, or you're unsure what solution you actually need.",
      },
      {
        order: 3,
        question: "What do you need from me during the week?",
        answer:
          "Access to your website, Google Business Profile, social profiles, and any booking or enquiry channels you use. A short call to confirm goals. Then I investigate — you are not managing the project day to day.",
      },
      {
        order: 4,
        question: "What happens after the diagnostic?",
        answer:
          "You keep the full findings and walkthrough. Recommendations may include website changes, process fixes, visibility work, automation, a new system, or no build yet. If a build is warranted, we scope it from the evidence. Ongoing support is optional after launch.",
      },
    ],
    deliverables: [
      {
        order: 1,
        title: "Customer Journey Map",
        description:
          "Where customers discover you, what they encounter, what they need to understand, and where they can take action.",
      },
      {
        order: 2,
        title: "Website & Experience Audit",
        description:
          "Mobile experience, message clarity, calls to action, speed, and whether key information is easy to find.",
      },
      {
        order: 3,
        title: "Local Search / Google Business Profile Audit",
        description:
          "Accuracy, completeness, and consistency across your listings and local discovery touchpoints.",
      },
      {
        order: 4,
        title: "Customer Review Analysis",
        description:
          "Patterns across relevant review platforms — what customers repeat and what goes unaddressed.",
      },
      {
        order: 5,
        title: "Competitive Experience Comparison",
        description:
          "How competing organisations present themselves, what they make easy, and likely decision factors — from public evidence, not assumed customer choices.",
      },
      {
        order: 6,
        title: "Commercial Friction Analysis",
        description:
          "Specific, evidenced friction points that may be costing you enquiries, bookings, or sales — ranked by impact.",
      },
      {
        order: 7,
        title: "Prioritized Action Plan",
        description: "What should be fixed first — and what can wait.",
      },
      {
        order: 8,
        title: "90-Minute Strategy Walkthrough",
        description:
          "Delivered live so you can ask questions and decide next steps — not only emailed.",
      },
    ],
  };
}

export function getProductName(
  variant: "diagnostic" | "audit" | undefined
): string {
  return variant === "audit"
    ? "Digital Experience Audit"
    : "Digital Experience Diagnostic";
}

/**
 * Fallback How I Work content when nothing is published in Sanity.
 */
export function getDefaultHowIWorkContent(): HowIWorkContent {
  return {
    _id: "default",
    intro:
      "We do not take an order and start coding. We understand the organisation, find the actual problem, then design and build the system that fixes it.",
    processSteps: [
      { order: 1, title: "Observe", description: "Understand the organisation." },
      { order: 2, title: "Question", description: "Challenge assumptions." },
      {
        order: 3,
        title: "Investigate",
        description: "Research customers, processes and context.",
      },
      { order: 4, title: "Diagnose", description: "Find the actual problem." },
      {
        order: 5,
        title: "Design",
        description: "Design the experience and the solution.",
      },
      { order: 6, title: "Build", description: "Turn it into working software." },
      {
        order: 7,
        title: "Explain",
        description: "Make the decisions understandable.",
      },
      { order: 8, title: "Improve", description: "Learn from what happens next." },
    ],
    scopeBoundaryLine:
      "A conversation can surface problems that are not a website, a logo, or a piece of software. We say so. The work we take on is the digital experience, the brand, the system, or the automation that actually closes the gap.",
    buildFollowOnSummary:
      "If people do the same thing repeatedly, the system should probably do it. When a build is the right next step, we scope it from what we learned — not from a menu of packages.",
  };
}

/**
 * Fallback About content when nothing is published in Sanity.
 */
export function getDefaultFounderProfile(): FounderProfile {
  return {
    _id: "default",
    founderName: "Jabulani Charinga",
    headline:
      "Jabulani Digital helps organisations understand problems, design better digital experiences, and build the software and systems that solve them.",
    investigationAdvantage:
      "Before we recommend a build, we look at how customers and staff actually move — where they hesitate, what they cannot find, and which step is still happening on paper or in a chat thread.",
    implementationAdvantage:
      "When a build is the right fix, we design and build it. Diagnosis and development stay in the same conversation, so the system matches the problem we named.",
    credibilityCopy:
      "Based in Lusaka. Jabulani Charinga leads the work with Zambian businesses, churches, and institutions that need clarity before they spend money on another website that changes nothing.",
  };
}

const STALE_HOW_I_WORK = /Discovery call|diagnostic maps how customers|product being sold today/i;
const STALE_ABOUT = /I don't just build|I map how real|I implement it myself/i;

/** Published Sanity copy can still be the old first-person diagnostic. Use the firm voice until it is rewritten in Studio. */
export function resolveHowIWorkContent(content: HowIWorkContent | null): HowIWorkContent {
  const fallback = getDefaultHowIWorkContent();
  if (!content?.intro) return fallback;
  const titles = (content.processSteps ?? []).map((step) => step.title).join(" ");
  if (STALE_HOW_I_WORK.test(`${content.intro} ${titles} ${content.scopeBoundaryLine ?? ""}`)) {
    return fallback;
  }
  return content;
}

export function resolveFounderProfile(profile: FounderProfile | null): FounderProfile {
  const fallback = getDefaultFounderProfile();
  if (!profile?.headline) return { ...fallback, ...profile, headline: fallback.headline };
  const blob = `${profile.headline} ${profile.investigationAdvantage ?? ""} ${profile.implementationAdvantage ?? ""}`;
  if (!STALE_ABOUT.test(blob)) return profile;
  return {
    ...profile,
    headline: fallback.headline,
    investigationAdvantage: fallback.investigationAdvantage,
    implementationAdvantage: fallback.implementationAdvantage,
    credibilityCopy: profile.credibilityCopy?.trim() || fallback.credibilityCopy,
  };
}

/**
 * Fallback retainer content when nothing is published in Sanity.
 */
export function getDefaultRetainerOffer(): RetainerOffer {
  return {
    _id: "default",
    title: "Ongoing Care",
    summary:
      "Monthly upkeep for businesses that want their digital presence maintained after the diagnostic and any build work — without hiring a full-time person.",
    priceLabel: "K1,000–K3,000/mo",
    scopeItems: [
      {
        order: 1,
        title: "Content updates",
        description: "Keep site and listing copy current as your business changes.",
      },
      {
        order: 2,
        title: "SEO basics",
        description: "Monitor findability and fix small issues before they compound.",
      },
      {
        order: 3,
        title: "Review monitoring",
        description: "Track new reviews and flag patterns that need a response.",
      },
    ],
    idealClientFit:
      "Best for businesses that completed a diagnostic (and any build follow-on) and want consistent upkeep — lodges, institutions, and SMEs with an active customer base.",
    followOnExplanation:
      "Ongoing Care is the third step: first the diagnostic clarifies what is broken, then a build fixes it if needed, then retainer keeps it working month to month.",
    progressionCopy:
      "Diagnostic → Build (if needed) → Ongoing Care",
  };
}

/**
 * Fallback case studies when none are published in Sanity (studio preview + launch scaffolding).
 */
export function getDefaultCaseStudies(): CaseStudy[] {
  return [
    {
      _id: "default-nikwisa",
      slug: "nikwisa",
      title: "Nikwisa",
      featured: false,
      category: "software",
      ...nikwisaEvidence,
      oneLineThesis:
        "A Lusaka decide-and-act platform — structured places, activities, and event vendors so people compare real prices and enquire on WhatsApp, not another vague directory.",
      role: "Product strategy · Explore/Plan direction · SEO & discovery architecture",
      context: "Local discovery platform · Explore + Plan · Lusaka-first",
      period: "2025–2026",
      projectTags: "Explore · Event planning · Structured inventory · WhatsApp enquire",
      clientLabel: "Nikwisa",
      engagementDuration: "Live product · Explore-weighted GTM",
      engagementType: "client",
      liveUrl: "https://nikwisa.com/",
      contextSummary: "Local discovery & connection · Lusaka, Zambia",
      contextStats: [
        { label: "Product lanes", value: "Explore + Plan (dual entry)" },
        { label: "Primary action", value: "WhatsApp enquire" },
        { label: "Market", value: "Lusaka-first structured inventory" },
      ],
      excerpt:
        "Nikwisa (Bemba for “Where?”) helps Lusaka users finish what feeds and quote forms only start: discover options, compare prices, decide, and message the right place or vendor.",
      outcomeHighlight:
        "Directory confusion → decide-and-act platform with structured Lusaka inventory",
      outcomeMetrics: [
        {
          label: "North-star direction",
          value: "Content → hub → view → WhatsApp enquire",
          isTarget: true,
        },
        {
          label: "SEO posture",
          value: "Hub-first · crawl honesty shipped",
          isTarget: false,
        },
      ],
      clientQuote:
        "We didn't need another feed — we needed people to see prices, pick an activity, and message the business.",
      clientQuoteAttribution: "Nikwisa product team",
      customerJourney:
        "Discover → Compare options & prices → Decide → WhatsApp enquire",
      techStack: [
        "Next.js",
        "Structured inventory (Places · Activities · Stores)",
        "Collections & SEO hubs",
        "WhatsApp enquire",
      ],
      beforeAfter: {
        headline: "How users finish the job",
        items: [
          {
            label: "Weekend planning",
            before:
              "Instagram\n↓\nFriend WhatsApp\n↓\nPrices unclear\n↓\nNo shortlist",
            after:
              "Ideas or PAC hub\n↓\nCompare fees & conditions\n↓\nWhatsApp enquire",
          },
        ],
      },
      scopeNote:
        "Explore leads go-to-market; Plan stays in product but marketing is paused. Payments in-app are not MVP. Confirm live URL in CMS if production domain differs.",
      closingBridge:
        "If your market loses people at “how much?” and “which one?” — structured compare-and-enquire beats another feed.",
      contentBlocks: [
        {
          blockType: "callout",
          placement: "scope",
          text: "Plan (event vendors) stays in the product while Explore leads GTM — dual entry is intentional.",
        },
      ],
      revenueLeaks: [
        {
          title: "Directory mental model",
          description: "Product read as a weak listing site versus feeds and quote forms.",
          businessImpact: "Wrong comparison axis in market.",
          recommendedFix: "Decide/act positioning with real hub data.",
        },
        {
          title: "Data before content",
          description: "Missing price, good-for, PAC, and conditions on flagship places.",
          businessImpact: "Budget and Ideas content cannot tell the truth.",
          recommendedFix: "Intake checklist before social scale.",
        },
        {
          title: "Crawl trust debt",
          description: "Historical soft 404s and empty hubs.",
          businessImpact: "Search distrust of useful URLs.",
          recommendedFix: "Real 404s, noindex empty hubs, hub-first SEO.",
        },
      ],
      observation:
        "Nikwisa had strong product surface — places, activities, Ideas, Plan hubs, WhatsApp enquire — but the market still met it as a vague directory while competitors owned awareness feeds, thin wedding quotes, and head tourism keywords.",
      evidence:
        "Diagnostic from live product, Explore/Plan rules, SEO opportunity map, competitive patterns, and inventory quality audit (PAC, conditions, price semantics, soft 404 history).",
      decision:
        "Own discover → compare → decide → WhatsApp enquire; Explore-first GTM with Plan parked in marketing, not retired; data completeness before content volume.",
      implementation:
        "Dual entry, structured discovery metadata, Ideas and PAC hubs, event-planning categories, enquire CTAs, SEO hub enrichment, crawl hygiene, and ops rules for naming and place intake.",
      outcome:
        "Clearer decide-and-act story for Explore season; Plan hubs remain for return GTM; actions-generated metrics direction over vanity traffic.",
    },
    {
      _id: "default-emmasdale",
      slug: "emmasdale-sda-church",
      title: "Emmasdale SDA Church",
      featured: true,
      category: "software",
      ...emmasdaleEvidence,
      oneLineThesis:
        "Church on the phone — bulletin and discipleship for members, shared prayer on the wall, and leadership work (reports, forms, care) without paper runs to the office.",
      role: "Strategy · UX · Full-stack development",
      context: "Church digital platform (public site + staff dashboard)",
      period: "2025–2026",
      projectTags: "Digital platform · Ministry operations · Role-based admin",
      clientLabel: "Emmasdale Seventh-day Adventist Church",
      engagementDuration: "Platform build · ongoing content & ops adoption",
      engagementType: "client",
      liveUrl: "https://emmasdalesda.org/",
      contextSummary: "Faith community · Lusaka",
      contextStats: [
        { label: "Public site", value: "emmasdalesda.org" },
        { label: "Social reach (Facebook)", value: "~5,815 followers" },
        { label: "Platform shape", value: "Public site + staff dashboard" },
      ],
      excerpt:
        "Emmasdale needed more than a website: leaders submitting quarterly reports from their phones, digital forms instead of WhatsApp lists, a prayer wall where members pray with one another, and an extended church so people stay connected between Sabbaths — not only inside the building.",
      outcomeHighlight:
        "Paper and office-bound admin → phone-friendly reports, forms, prayer wall, and weekly rhythm on one platform",
      outcomeMetrics: [
        {
          label: "Leadership admin",
          value: "Quarterly reports & forms from a phone",
          isTarget: false,
        },
        {
          label: "Member connection",
          value: "Bulletin, devotionals, prayer wall — extended church",
          isTarget: false,
        },
      ],
      clientQuote:
        "For the first time we can point members and visitors to one place — this Sabbath, prayer, ministries, and how to get help — instead of five different WhatsApp groups.",
      clientQuoteAttribution: "Church leadership (name on request)",
      customerJourney:
        "Discover → Plan a visit → Worship & learn → Pray & request care → Join a ministry",
      techStack: ["Next.js", "Node.js", "MongoDB", "Role-based admin", "Figma"],
      beforeAfter: {
        headline: "Church operations before & after",
        items: [
          {
            label: "Weekly information",
            before:
              "PDF bulletins, WhatsApp posters, and pulpit repeats — easy to contradict or lose.",
            after:
              "One bulletin link with Sabbath School, divine service, announcements, prayer, and archive.",
          },
          {
            label: "Prayer & pastoral care",
            before: "Requests scattered across leaders' personal messages.",
            after:
              "Public, anonymous, or confidential modes with leadership queues and follow-up.",
          },
          {
            label: "Institutional memory",
            before:
              "Records in clerks' files, private chats, and officers' phones — lost when roles change.",
            after:
              "Published bulletins, submissions, approvals, reports, and care queues retained in the platform.",
          },
        ],
      },
      scopeNote:
        "Implemented: public site, digital bulletin, Daily with God, Sabbath School surfaces, prayer and care intake, digital forms, quarterly reports, facility scheduler, Camp Meeting and pledges, church-document requests (not financial requisitions), role-based dashboard. Future scope: full treasury ledger, payment processing, financial requisition chains, membership register, automated WhatsApp broadcasting, and broad attendance analytics. Adoption and content ownership remain ongoing church work.",
      closingBridge:
        "If your church still runs on WhatsApp posters and clerk PDFs, the friction is structural — a platform can unify worship information and leadership workflow without replacing pastoral judgment.",
      contentBlocks: [
        {
          blockType: "callout",
          placement: "scope",
          text: "Dashboard “Requisitions” manages official church-document requests — not financial expense approval. Giving pages stay informational until treasury workflows are confirmed; finance ledger and payment processing remain future scope.",
        },
      ],
      observation:
        "Emmasdale SDA Church has an active congregation, visible ministries, and meaningful online reach. The gap was not lack of ministry energy — it was the absence of one digital environment connecting public information, spiritual participation, member requests, and leadership administration.",
      evidence:
        "June 2026 diagnostic aligned with the live product: stakeholder and channel review, care-path mapping, SDA/church benchmarks, and audit of public routes plus staff dashboard domains (content, events, ministries, care, bulletins, forms, quarterly reports, scheduler, Camp Meeting, document requests, roles).",
      decision:
        "Two connected sides: (1) public witness, weekly rhythm, and participation — visitor clarity, bulletin archive, Daily with God, Sabbath School, prayer and care intake; (2) leadership administration — role-based dashboard for publishing, care assignment, forms, reports, scheduling, and institutional records. Controlled publishing; confidential care stays staff-only.",
      implementation:
        "Shipped emmasdalesda.org and protected staff dashboard: Plan Your Visit and service discovery; ministries, events, sermons, articles, health content; digital bulletin with share assets; prayer wall and care forms; church-family and document-request journeys; giving guidance; dashboard for bulletin workflow, content/event approval, care inbox, digital forms, quarterly departmental reports, facility scheduler, Camp Meeting and pledges, church-document issuance, and role administration.",
      outcome:
        "The platform already addresses scattered communication, unclear Sabbath information, disappearing spiritual content, lost requests, paper-dependent reporting, scheduling collisions, and manual document handling — when leaders use it as the normal way of working. Next risk is governance, content rhythm, and adoption — not proving the category of solution.",
    },
  ];
}
