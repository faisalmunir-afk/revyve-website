import type { Metadata } from "next";
import Link from "next/link";
import { SELL } from "../../content/sell";
import { META } from "../../content/site";
import Linked from "../../(v3)/components/Linked";
import Faq from "../../v4/components/Faq";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import { Tiles } from "../components/Glass";
import { FacetMark } from "../components/Facets";
import type { IconName } from "../components/Icons";
import { Ital } from "../components/Type";
import { v5, v5Links } from "../components/links";

export const metadata: Metadata = {
  title: META["/sell-your-firm/"].title,
  description: META["/sell-your-firm/"].description,
  robots: { index: false, follow: false },
};

/* What Revyve wants, each a phrase of the lede, in its order. */
const WANTS: { label: string; icon: IconName }[] = [
  { label: "the customers", icon: "handshake" },
  { label: "the people who know them", icon: "people" },
  { label: "which payer does what", icon: "document" },
  { label: "run better", icon: "bars" },
];

/**
 * V5 Sell your firm. White hero with what Revyve wants (the lede's own
 * phrases) as glass tiles; what we look for as a ruled list; your customers
 * and your team, and what joining adds, on black; how it goes as the rising
 * staircase, one sentence per block; the questions owners ask.
 *
 * Every string comes from app/content/sell.ts, verbatim. The four steps are
 * how.body's four sentences, split where its full stops fall.
 */
export default function V5Sell() {
  const { heading, lead, action, lookFor, people, adds, how, faq } = SELL;
  const steps = how.body.split(/(?<=\.)\s+/);

  return (
    <Page current="/sell-your-firm/">
      <PageHero
        id="sl-title"
        title={heading}
        ital="We'd like to run it."
        seed={43}
        actions={
          <Link href={v5(action.href)} className="btn">
            {action.label}
            <Arrow />
          </Link>
        }
        aside={
          <Tiles
            label="What we want"
            items={WANTS.filter((t) => lead.includes(t.label))}
          />
        }
      >
        <p className="lede">{lead}</p>
      </PageHero>

      {/* ---- What we look for -------------------------------------------------- */}
      <section className="section" aria-labelledby="look-title">
        <div className="wrap split split--57">
          <h2 className="h-sec rv" id="look-title">
            <Ital text={lookFor.heading} from="look for" />
          </h2>
          <ul className="ruled">
            {lookFor.items.map((t, i) => (
              <li className="ruled__item rv" key={t} style={{ ["--i" as string]: i }}>
                <FacetMark className="ruled__mark" />
                <p className="body">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Your customers and your team; what joining adds, on black ---------- */}
      <section className="section dark" aria-label={`${people.heading} ${adds.heading}`}>
        <div className="wrap">
          <div className="cols cols--2 cols--open">
            {[people, adds].map((b, i) => (
              <div key={b.heading} className="col rv" style={{ ["--i" as string]: i }}>
                <h2 className="h-card">{b.heading}</h2>
                <p className="body">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- How it goes: the staircase ---------------------------------------- */}
      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <h2 className="h-sec rv" id="how-title">
            <Ital text={how.heading} from="goes" />
          </h2>
          <ol className="stairs">
            {steps.map((s, i) => (
              <li key={s} className={`stairs__step stairs__step--${i} rv`} style={{ ["--i" as string]: i }}>
                <span className="stairs__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="stairs__t">{s}</span>
              </li>
            ))}
          </ol>
          <div className="actions actions--after">
            <Link href={v5(how.action.href)} className="btn">
              {how.action.label}
              <Arrow />
            </Link>
            <p className="small-note">
              <Linked text={how.note.text} links={v5Links(how.note.links)} className="tlink tlink--inline" />
            </p>
          </div>
        </div>
      </section>

      {/* ---- Questions ---------------------------------------------------------- */}
      <section className="section faq" aria-labelledby="faq-title">
        <div className="wrap split split--48">
          <h2 className="h-sec rv" id="faq-title">
            <Ital text={faq.heading} from="owners ask" />
          </h2>
          <Faq items={faq.items} />
        </div>
      </section>
    </Page>
  );
}
