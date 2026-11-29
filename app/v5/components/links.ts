import { v4 } from "../../v4/components/links";

/**
 * The pages already built in V5. A link to one of them stays inside V5;
 * every other link goes to that page's V4 version until V5 has its own
 * (and to the current site where V4 has none).
 */
const V5_PAGES = new Set([
  "/",
  "/revyve-ai/",
  "/revyve-ai/first-deployment/",
  "/for-practices/",
  "/sell-your-firm/",
  "/about/",
  "/team/",
  "/careers/",
  "/contact/",
  "/privacy/",
  "/insights/",
  "/insights/our-strategy/",
  "/insights/why-we-buy-businesses/",
  "/insights/our-thesis/",
]);

export const v5 = (href: string) => (V5_PAGES.has(href) ? `/v5${href}` : v4(href));

export const v5Links = <T extends { href: string }>(links: readonly T[] = []): T[] => links.map((l) => ({ ...l, href: v5(l.href) }));
