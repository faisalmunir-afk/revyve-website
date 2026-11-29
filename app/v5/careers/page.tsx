import type { Metadata } from "next";
import { CAREERS } from "../../content/careers";
import { META } from "../../content/site";
import CopyEmail from "../../(v3)/components/CopyEmail";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Facets from "../components/Facets";
import Icon from "../components/Icons";
import { facetCheck } from "../components/facetArt";
import { Ital } from "../components/Type";

export const metadata: Metadata = {
  title: META["/careers/"].title,
  description: META["/careers/"].description,
  robots: { index: false, follow: false },
};

/** The roles' field: a long check under both glass panels (drawn 1:1). */
const FIELD = facetCheck({
  W: 2560,
  H: 680,
  s: 120,
  seed: 59,
  check: [[600, 80], [1000, 600], [2620, -260]],
  band: 120,
  field: { x0: 0, x1: 2560, y0: 0, y1: 680, density: 0.38 },
  trim: { y0: 0, y1: 680 },
});

/**
 * V5 Careers. White hero; the two open roles as glass panels on black over
 * the facets; how to write, with the address and its Copy button.
 *
 * Every string comes from app/content/careers.ts (CAREERS), verbatim.
 */
export default function V5Careers() {
  const { heading, lead, roles, write, email, copy } = CAREERS;

  return (
    <Page current="/careers/">
      <PageHero id="cr-title" title={heading} ital="with us.">
        <p className="lede">{lead}</p>
      </PageHero>

      <section className="section dark roles" aria-labelledby="roles-title">
        <div className="wrap">
          <h2 className="h-sec rv" id="roles-title">
            <Ital text={roles.heading} from="roles" />
          </h2>
        </div>
        <div className="roles__band">
          <Facets art={FIELD} className="roles__facets" align="xMidYMid" />
          <ul className="wrap roles__list">
            {roles.items.map((r, i) => (
              <li key={r.title} className="glass role rv" style={{ ["--i" as string]: i }}>
                <Icon name={i === 0 ? "chip" : "building"} className="role__ico" />
                <h3 className="h-card">{r.title}</h3>
                <p className="role__body">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section write" aria-label={write}>
        <div className="wrap split split--75">
          <p className="statement statement--lg rv">{write}</p>
          <div className="rv">
            <CopyEmail email={email} label={copy} className="mailcopy" />
          </div>
        </div>
      </section>
    </Page>
  );
}
