import type { NavigationItem, PrimaryCta } from "../../../types/SiteSettings";

export const FIRM_NAVIGATION: NavigationItem[] = [
  { label: "What we do", href: "/services", order: 1 },
  { label: "Our work", href: "/case-studies", order: 2 },
  { label: "Insights", href: "/insights", order: 3 },
  { label: "How we work", href: "/how-i-work", order: 4 },
  { label: "Who we are", href: "/about", order: 5 },
];

const STALE_LABELS = new Set([
  "Case Studies",
  "How I Work",
  "Contact",
  "Start",
  "Services",
  "Work",
  "About",
]);

/** Published Site Settings can still carry the old menu. Replace that set. */
export function resolveNavigation(items: NavigationItem[] | undefined): NavigationItem[] {
  if (!items?.length) return FIRM_NAVIGATION;
  const stale = items.some((item) => STALE_LABELS.has(item.label));
  const missingServices = !items.some((item) => item.href === "/services");
  if (stale || missingServices) return FIRM_NAVIGATION;
  return [...items].sort((a, b) => a.order - b.order).slice(0, 5);
}

const STALE_CTA_LABELS = new Set([
  "Contact",
  "Book",
  "Book a diagnostic",
  "Get in touch",
  "Start",
]);

export function resolvePrimaryCta(cta: PrimaryCta | undefined): PrimaryCta {
  if (!cta?.label || STALE_CTA_LABELS.has(cta.label)) {
    return { label: "Start a conversation", href: cta?.href || "/start-a-project" };
  }
  return cta;
}
