export type ServicePrinciple = {
  title: string;
  body: string;
};

export type ServiceInsightRef = {
  slug: string;
  title: string;
  summary: string;
};

export type ServiceCaseRef = {
  slug: string;
  title: string;
  angle: string;
};

export type ServicePage = {
  slug: string;
  index: string;
  title: string;
  promise: string;
  definition: string;
  explanation: string[];
  principles: ServicePrinciple[];
  shapes: { title: string; body: string }[];
  cases: ServiceCaseRef[];
  insightSlugs: string[];
  seoDescription: string;
};

export const SERVICES: ServicePage[] = [
  {
    slug: "digital-diagnostics",
    index: "01",
    title: "Digital diagnostics",
    promise: "Understand the problem before spending money fixing it.",
    definition:
      "A structured investigation into how customers discover an organisation, how work actually moves inside it, and where that experience is breaking down.",
    explanation: [
      "A diagnostic is not a free website audit and not a list of technical errors. It looks at the journey people take — discover, understand, enquire, get served — and at the internal processes that support that journey.",
      "We look at the website, Google presence, WhatsApp and social channels, forms, and the manual work staff repeat. The result is a clear picture of what is working, what is stuck, and what should be fixed first.",
    ],
    principles: [
      {
        title: "Diagnose before you build",
        body: "A new website is sometimes the right fix. Often the friction is the journey, the offer, or a process that still lives on paper.",
      },
      {
        title: "Evidence over opinion",
        body: "Findings come from the live channels, the workflow, and what customers have to do — not from a template checklist.",
      },
      {
        title: "A roadmap, not a pile of issues",
        body: "The client should leave knowing what to do first, what can wait, and whether a build is even warranted.",
      },
    ],
    shapes: [
      {
        title: "Digital Business Check",
        body: "The entry product: journey, presence, and friction, delivered with a walkthrough — not a PDF dropped in an inbox.",
      },
      {
        title: "Before a rebuild",
        body: "When leadership already wants a new site or system, the diagnostic decides what that system must actually do.",
      },
    ],
    cases: [
      {
        slug: "emmasdale-sda-church",
        title: "Emmasdale SDA Church",
        angle:
          "Scattered paper, WhatsApp, and office handoffs — investigated before the platform was designed.",
      },
      {
        slug: "nikwisa",
        title: "Nikwisa",
        angle:
          "A directory that could not help people decide. The diagnosis was the journey, not another list of places.",
      },
    ],
    insightSlugs: [
      "diagnose-before-you-rebuild",
      "the-problem-is-not-always-the-website",
    ],
    seoDescription:
      "Digital diagnostics for organisations in Zambia — customer journeys, websites, and internal processes, before you spend on the wrong build.",
  },
  {
    slug: "brand-and-identity",
    index: "02",
    title: "Brand and digital identity",
    promise: "Build a brand people can recognise and trust.",
    definition:
      "How an organisation explains itself, looks consistent, and shows up everywhere a customer might meet it — not a logo on its own.",
    explanation: [
      "A logo will not fix unclear positioning. Brand work starts with who the organisation is for, what it promises, and what it should say in the first sentence.",
      "Visual identity — logo, colour, type, imagery — makes that promise recognisable. Digital identity is where people actually meet it: the website, Google, Facebook, Instagram, LinkedIn, WhatsApp, and the company profile.",
    ],
    principles: [
      {
        title: "Positioning before decoration",
        body: "If the offer is unclear, a new colour palette only makes the confusion look more expensive.",
      },
      {
        title: "One voice across touchpoints",
        body: "The website, Google listing, and WhatsApp greeting should sound like the same organisation.",
      },
      {
        title: "Brand is a system",
        body: "Launch and rebrand are sequences: strategy, identity, then the digital places customers already use.",
      },
    ],
    shapes: [
      {
        title: "Launch",
        body: "Strategy, identity, company profile, website, Google, social, and WhatsApp — in that order, so the public face matches the business.",
      },
      {
        title: "Rebrand",
        body: "Audit what exists, reset positioning, then roll the identity through the customer touchpoints that matter.",
      },
    ],
    cases: [
      {
        slug: "nikwisa",
        title: "Nikwisa",
        angle:
          "The name means “Where?” The product had to stop sounding like a vague directory and start helping people decide.",
      },
      {
        slug: "emmasdale-sda-church",
        title: "Emmasdale SDA Church",
        angle:
          "One public face for visitors, members, and leaders — instead of five WhatsApp groups saying different things.",
      },
    ],
    insightSlugs: ["your-logo-is-not-your-brand", "why-brand-consistency-matters"],
    seoDescription:
      "Brand and digital identity for organisations in Zambia — positioning, visual identity, and a consistent presence across web, Google, and WhatsApp.",
  },
  {
    slug: "digital-experience",
    index: "03",
    title: "Digital experience",
    promise: "Help people find you, understand you, and take the next step.",
    definition:
      "The websites, landing pages, and journeys that turn a visit into a clear decision — enquire, book, visit, or join.",
    explanation: [
      "A digital experience is not a five-page brochure. It is the path a customer takes from search or a shared link to understanding the offer and doing the next useful thing.",
      "That includes what they see first, whether prices and location are obvious, how many choices they face, and whether the contact path is a form, a WhatsApp message, or a visit.",
    ],
    principles: [
      {
        title: "One job per screen",
        body: "If everything is a button, nothing is the next step. Hierarchy tells people what matters.",
      },
      {
        title: "Reduce uncertainty",
        body: "People leave when they cannot tell what you offer, what it costs, or what happens after they enquire.",
      },
      {
        title: "The website is one part of the journey",
        body: "Google, social, and WhatsApp are part of the same experience. The site should connect them, not compete with them.",
      },
    ],
    shapes: [
      {
        title: "Public websites",
        body: "Corporate, institutional, hospitality, and destination sites built around a real next step.",
      },
      {
        title: "Journey design",
        body: "Information architecture, mobile-first layouts, and calls to action that match how people in Zambia actually enquire.",
      },
    ],
    cases: [
      {
        slug: "emmasdale-sda-church",
        title: "Emmasdale SDA Church",
        angle:
          "A public site for visitors and members, connected to the weekly bulletin and care paths.",
      },
      {
        slug: "nikwisa",
        title: "Nikwisa",
        angle:
          "Discovery pages designed so people can compare and enquire, not scroll an endless list.",
      },
    ],
    insightSlugs: ["the-thirty-second-website-test", "why-too-many-buttons-confuse"],
    seoDescription:
      "Digital experience design in Zambia — websites and customer journeys that help people find an organisation, understand the offer, and enquire.",
  },
  {
    slug: "business-software",
    index: "04",
    title: "Business software",
    promise: "Build the system around how the organisation actually works.",
    definition:
      "Custom software for work that has outgrown spreadsheets, paper forms, and WhatsApp threads — registration, reporting, dashboards, and administration.",
    explanation: [
      "When the same information is copied between a paper form, a chat, and a spreadsheet, the business does not need another brochure. It needs a system that matches the real workflow.",
      "We design around roles: who submits, who reviews, who exports, and what must stay confidential. The public website and the internal tool are often one platform, not two unrelated projects.",
    ],
    principles: [
      {
        title: "Model the workflow, not a generic app",
        body: "If leaders already have a form the conference or the school expects, the software should respect that form — not invent a new one they will reject.",
      },
      {
        title: "Institutional memory",
        body: "Records should stay with the organisation when an officer changes, not leave on someone's phone.",
      },
      {
        title: "A website and a system can be the same product",
        body: "Visitors use the public side. Staff use the dashboard. Both should share one source of truth.",
      },
    ],
    shapes: [
      {
        title: "Operational systems",
        body: "Registration, membership, reporting, care queues, bookings, and role-based dashboards.",
      },
      {
        title: "Portals",
        body: "A place for customers or members to return to — not only a page they see once.",
      },
    ],
    cases: [
      {
        slug: "emmasdale-sda-church",
        title: "Emmasdale SDA Church",
        angle:
          "Quarterly reports, forms, bulletin, and care workflows in one leadership platform.",
      },
      {
        slug: "nikwisa",
        title: "Nikwisa",
        angle:
          "Structured place and activity data so discovery is a product, not a folder of listings.",
      },
    ],
    insightSlugs: ["when-spreadsheets-stop-working", "website-vs-web-application"],
    seoDescription:
      "Business software in Zambia — registration, reporting, dashboards, and workflows for organisations that have outgrown paper and WhatsApp.",
  },
  {
    slug: "automation-and-ai",
    index: "05",
    title: "Automation and AI",
    promise: "Make repetitive work disappear.",
    definition:
      "Software that takes the repeated steps — notify, file, compile, route, answer the same question — so people spend time on judgement, not copying.",
    explanation: [
      "Automation is not a chatbot bolted onto a homepage. It starts with a task staff already do the same way every week: collecting reports, forwarding enquiries, retyping names, sending the same reply.",
      "Where a language model helps, it helps inside that workflow — drafting, sorting, or searching — with a person still responsible for the decision.",
    ],
    principles: [
      {
        title: "Repeatable work belongs in the system",
        body: "If the clerk chases the same people every quarter, the product should collect the submissions instead.",
      },
      {
        title: "Automate the handoff, not the judgement",
        body: "Routing, reminders, and exports can be automatic. Pastoral care, pricing, and exceptions stay human.",
      },
      {
        title: "Start from the existing process",
        body: "The first automation should remove a step people already resent, not add a new tool they must remember.",
      },
    ],
    shapes: [
      {
        title: "Workflow automation",
        body: "Forms into queues, notifications, compiled exports, and status that does not live in a private chat.",
      },
      {
        title: "Assistants where they earn their place",
        body: "Search, drafting, and document handling inside a system that already has the organisation's data.",
      },
    ],
    cases: [
      {
        slug: "emmasdale-sda-church",
        title: "Emmasdale SDA Church",
        angle:
          "Department heads submit reports on a phone. The pastor downloads one pack instead of chasing paper.",
      },
    ],
    insightSlugs: ["if-staff-do-it-repeatedly", "what-workflow-automation-means"],
    seoDescription:
      "Automation and practical AI for organisations in Zambia — notifications, reporting, and workflows that remove repeated manual work.",
  },
];

export function getService(slug: string): ServicePage | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return SERVICES.map((service) => service.slug);
}
