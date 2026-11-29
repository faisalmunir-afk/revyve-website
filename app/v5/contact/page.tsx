import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_PAGE } from "../../content/careers";
import { META } from "../../content/site";
import CopyEmail from "../../(v3)/components/CopyEmail";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Icon, { type IconName } from "../components/Icons";
import { v5 } from "../components/links";

export const metadata: Metadata = {
  title: META["/contact/"].title,
  description: META["/contact/"].description,
  robots: { index: false, follow: false },
};

const CARD_ICONS: IconName[] = ["invoice", "handshake", "chip", "bars"];
/** Where each reason has a page of its own; Investors writes to the address. */
const CARD_PAGES: (string | null)[] = ["/for-practices/", "/sell-your-firm/", "/careers/", null];

/**
 * V5 Contact. White hero with the one address, set large, and its Copy
 * button; then the four reasons to write as columns, each linking
 * to its own page (Investors to the address).
 *
 * Every string comes from app/content/careers.ts (CONTACT_PAGE), verbatim.
 */
export default function V5Contact() {
  const { heading, lead, email, copy, cards } = CONTACT_PAGE;

  return (
    <Page current="/contact/">
      <PageHero id="ct-title" title={heading} ital="to us.">
        <p className="lede">{lead}</p>
        <CopyEmail email={email} label={copy} className="mailcopy mailcopy--hero" />
      </PageHero>

      <section className="section reasons-sec" aria-label={lead}>
        <div className="wrap">
          <ul className="cols cols--4 reasons">
            {cards.map((c, i) => {
              const page = CARD_PAGES[i];
              const href = page ? v5(page) : `mailto:${email}`;
              return (
                <li key={c.title} className="col rv" style={{ ["--i" as string]: i }}>
                  <Icon name={CARD_ICONS[i] ?? "mail"} className="reasons__ico" />
                  <h2 className="h-card">{c.title}</h2>
                  <p className="body">{c.body}</p>
                  {page ? (
                    <Link href={href} className="reasons__go" aria-label={c.title}>
                      <Arrow />
                    </Link>
                  ) : (
                    <a href={href} className="reasons__go" aria-label={c.title}>
                      <Arrow />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </Page>
  );
}
