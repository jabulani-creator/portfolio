export type InsightArticle = {
  slug: string;
  title: string;
  summary: string;
  serviceSlug: string;
  category: string;
  paragraphs: string[];
};

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "diagnose-before-you-rebuild",
    title: "Diagnose before you rebuild",
    summary:
      "A new website is a poor first purchase when nobody has named the actual breakdown.",
    serviceSlug: "digital-diagnostics",
    category: "Diagnostics",
    paragraphs: [
      "Organisations often arrive wanting a new website because the current one feels old. Age is not a diagnosis. The useful question is where customers or staff get stuck: finding the offer, trusting it, enquiring, or getting served afterwards.",
      "A diagnostic looks at that path with the channels that already exist — the site, Google, WhatsApp, paper, and whoever answers the phone. It separates what is a content problem, a journey problem, and a systems problem.",
      "The output should change the brief. Sometimes the next step is a site. Sometimes it is a form, a clearer offer, or a dashboard. Spending on a rebuild before that decision usually recreates the same confusion in a newer layout.",
    ],
  },
  {
    slug: "the-problem-is-not-always-the-website",
    title: "The problem is not always the website",
    summary:
      "If enquiries die in a chat thread, another homepage will not fix the handoff.",
    serviceSlug: "digital-diagnostics",
    category: "Diagnostics",
    paragraphs: [
      "A website can make an organisation easier to find and easier to understand. It cannot, by itself, make a volunteer chase paper reports, or make five people give five different answers on WhatsApp.",
      "When we follow a real enquiry, the break is often after the click: nobody owns the reply, the price is not written down, or the booking still happens in a private inbox. That is an operating problem that happens to be visible online.",
      "The honest recommendation names that. A site may still be part of the solution. It should not be the only sentence in the proposal.",
    ],
  },
  {
    slug: "your-logo-is-not-your-brand",
    title: "Your logo is not your brand",
    summary:
      "A mark cannot compensate for an offer people cannot repeat in one sentence.",
    serviceSlug: "brand-and-identity",
    category: "Brand",
    paragraphs: [
      "A brand is the promise people recognise: who you are for, what you do, and why they should trust the next step. A logo is the shorthand for that promise after it is clear.",
      "If staff describe the business three different ways, a new symbol will not align them. Positioning and messaging come first. Colour and type then make the message recognisable on a sign, a profile photo, and a website header.",
      "For a new organisation, the sequence is strategy, identity, then the digital places customers already look. For an existing one, start by auditing what the current touchpoints actually say.",
    ],
  },
  {
    slug: "why-brand-consistency-matters",
    title: "Why brand consistency matters",
    summary:
      "Google, Facebook, and WhatsApp should sound like the same organisation.",
    serviceSlug: "brand-and-identity",
    category: "Brand",
    paragraphs: [
      "Customers rarely meet a business in one place. They see a Facebook post, search the name, open the website, and message WhatsApp. If the name, hours, and offer disagree, trust drops before anyone reads the about page.",
      "Consistency is not matching hex codes on every slide. It is the same facts, the same tone, and the same next step. A church should not announce one service time on the site and another in a poster. A lodge should not hide the rate on the site and quote a different one in chat.",
      "Digital identity work is the unglamorous part of branding: listings, bios, the greeting, the company profile. It is also the part people actually encounter.",
    ],
  },
  {
    slug: "the-thirty-second-website-test",
    title: "The 30-second website test",
    summary:
      "In half a minute, a visitor should know what you do, who it is for, and what to do next.",
    serviceSlug: "digital-experience",
    category: "Digital experience",
    paragraphs: [
      "Open the site on a phone. Do not scroll yet. Can a stranger say what the organisation offers? Can they see the city, the price range, or the service times if those are what people ask? Is there one obvious next step?",
      "If the answer is no, the problem is usually hierarchy, not a missing plugin. The headline is doing the work of a slogan instead of an explanation. The buttons compete. The facts people ask for live three taps down.",
      "We use this test before talking about visual refresh. A clearer first screen often outperforms a redesign that keeps the same confusion.",
    ],
  },
  {
    slug: "why-too-many-buttons-confuse",
    title: "Why too many buttons create confusion",
    summary:
      "When every action is primary, the visitor has to design the journey themselves.",
    serviceSlug: "digital-experience",
    category: "Digital experience",
    paragraphs: [
      "Book, call, WhatsApp, download, subscribe, and donate on one screen feels helpful. It asks the visitor to decide what the organisation thinks is important.",
      "A strong page has one next step for the main intent and quieter paths for the rest. A church visitor may need service times first. A member may need the bulletin. Those are different pages, or a clear split, not six equal pills.",
      "Removing a button is a product decision. It forces the organisation to say what this page is for.",
    ],
  },
  {
    slug: "when-spreadsheets-stop-working",
    title: "When spreadsheets stop working",
    summary:
      "A sheet is fine until more than one person must trust it, and the history must survive a handover.",
    serviceSlug: "business-software",
    category: "Software",
    paragraphs: [
      "Spreadsheets are excellent for a person tracking their own list. They fail when several roles submit, someone else must approve, and the organisation needs the record next year when that person has left.",
      "The signs are familiar: versions in WhatsApp, a master file on one laptop, names retyped into another form, and nobody sure which total is current. That is not a training problem. The tool has no roles, no queue, and no single source of truth.",
      "Custom software is justified when the workflow is specific and repeated — registrations, departmental reports, membership, bookings — not when a simpler shared sheet would do.",
    ],
  },
  {
    slug: "website-vs-web-application",
    title: "Website or web application",
    summary:
      "A website explains. An application is where ongoing work happens.",
    serviceSlug: "business-software",
    category: "Software",
    paragraphs: [
      "A website helps someone understand an organisation and take a first step. A web application is software they return to: submit a report, manage a booking, review a queue, update a record.",
      "Many organisations need both, and they should share data. The public church site and the leadership dashboard are one platform. The discovery site and the structured inventory behind it are one product.",
      "Calling everything a website hides the operational work. If staff will live in it every week, scope it as a system: roles, states, exports, and what happens when someone makes a mistake.",
    ],
  },
  {
    slug: "if-staff-do-it-repeatedly",
    title: "If staff do it repeatedly, ask whether the system should",
    summary:
      "The best first automation is a chore people already resent.",
    serviceSlug: "automation-and-ai",
    category: "Automation",
    paragraphs: [
      "Every quarter, someone walks paper forms around a building. Every enquiry, someone copies a name into a notebook. Every week, someone retypes the same announcement into three chats. Those loops are the brief.",
      "Automation does not start with a model. It starts with the steps, the roles, and the output someone already expects — a pack of reports, a confirmation, a queue. Software can collect, remind, and compile. A person still decides the exception.",
      "If the repeated work is rare or political, leave it. If it is weekly and mechanical, it is a candidate.",
    ],
  },
  {
    slug: "what-workflow-automation-means",
    title: "What workflow automation actually means",
    summary:
      "A form that lands in the right queue, and a status that does not live in someone's head.",
    serviceSlug: "automation-and-ai",
    category: "Automation",
    paragraphs: [
      "Workflow automation is the path of a piece of work: submitted, reviewed, returned, completed, exported. Today that path is often a person remembering who to nudge.",
      "A useful system makes the path visible. The departmental head sees that their report is in. The pastor sees who has not submitted. The export is one action, not an evening of photocopying.",
      "AI can sit inside that path later — summarising, classifying, drafting a reply. It is a poor substitute for the path itself. Get the queue right first.",
    ],
  },
];

export function getInsight(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}

export function getInsightsForService(serviceSlug: string): InsightArticle[] {
  return INSIGHTS.filter((article) => article.serviceSlug === serviceSlug);
}

export function getInsightSlugs(): string[] {
  return INSIGHTS.map((article) => article.slug);
}
