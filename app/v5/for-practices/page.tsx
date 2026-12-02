import type { Metadata } from "next";
import Link from "next/link";
import { PRACTICES } from "../../content/practices";
import { META } from "../../content/site";
import Linked from "../../(v3)/components/Linked";
import Faq from "../../v4/components/Faq";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import { Panel } from "../components/Glass";
import { FacetMark } from "../components/Facets";
import { PenUnderline } from "../components/Pen";
import { Ital, cap } from "../components/Type";
import { v5, v5Links } from "../components/links";

export const metadata: Metadata = {
  title: META["/for-practices/"].title,
  description: META["/for-practices/"].description,
  robots: { index: false, follow: false },
};

/* The three steps of the start, each a phrase of start.body, in order. */
const STEPS = [
  "a free assessment of your existing billing records",
  "commit to the benchmarks before the contract is signed",
  "deliver on them",
];

/**
 * V5 For practices. White hero with the aged-claim rule as a glass panel
 * that plays it out (a claim ages past the line, then is worked);
 * the five reasons as columns on black; how to start as a progress track
 * with the first step circled; the questions practices ask.
 *
 * Every string comes from app/content/practices.ts, verbatim. The panel's
 * figure is a phrase of the third reason, shown with that whole sentence.
 */
export default function V5Practices() {
  const { heading, lead, why, start, faq } = PRACTICES;
  const aged = why.reasons[2];
  const rule = aged.body.match(/^(.*?)(\d+ days)(.*?)(a status check), (a reason) and (a next action)\.$/);
  const steps = STEPS.filter((s) => start.body.includes(s));

  return (
    <Page current="/for-practices/">
      <PageHero
        id="pr-title"
        title={heading}
        ital="Every action visible."
        keep="followed up."
        seed={31}
        actions={
          <Link href={v5(start.action.href)} className="btn">
            {start.action.label}
            <Arrow />
          </Link>
        }
        aside={
          rule ? (
            <Panel label={aged.title} icon="clock" className="aged">
              <p className="aged__fig">
                <span className="fig fig-lg">{rule[2].split(" ")[0]}</span>
                <span className="aged__unit">{rule[2].split(" ")[1]}</span>
              </p>
              {/* A claim ages along the track until it crosses the line, then
                  is worked: the three steps tick off in turn. Decorative; the
                  sentence under it says the same in words. */}
              <div className="aged__track" aria-hidden="true">
                <span className="aged__line" />
                <span className="aged__fill" />
                <span className="aged__mark" />
                <span className="aged__claim" />
              </div>
              <ol className="aged__steps">
                {[rule[4], rule[5], rule[6]].map((t, i) => (
                  <li key={t} className="aged__step" style={{ ["--i" as string]: i }}>
                    <svg viewBox="0 0 24 24" className="aged__check" aria-hidden="true">
                      <circle cx="12" cy="12" r="10.5" className="aged__ring" />
                      <path d="M7.5 12.4l3 3 6-6.6" pathLength={1} className="aged__tick" />
                    </svg>
                    <span className="aged__t">{cap(t)}</span>
                  </li>
                ))}
              </ol>
              <p className="panel__cap">{aged.body}</p>
            </Panel>
          ) : undefined
        }
      >
        <p className="lede">{lead}</p>
      </PageHero>

      {/* ---- Why practices move to us, on black ------------------------------- */}
      <section className="section dark" aria-labelledby="why-title">
        <div className="wrap">
          <h2 className="h-sec rv" id="why-title">
            <Ital text={why.heading} from="move to us" />
          </h2>
          <ol className="cols cols--5 why">
            {why.reasons.map((r, i) => (
              <li key={r.title} className="col rv" style={{ ["--i" as string]: i }}>
                <FacetMark className="route__mark" />
                <h3 className="why__t">{r.title}</h3>
                <p className="body">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- How to start ------------------------------------------------------ */}
      <section className="section" aria-labelledby="start-title">
        <div className="wrap split split--57">
          <div className="rv">
            <h2 className="h-sec" id="start-title">
              {start.heading}
            </h2>
          </div>
          <div className="start rv">
            <ol className="track track--h">
              {steps.map((s, i) => (
                <li key={s} className={i === 0 ? "track__step is-current" : "track__step"}>
                  <span className="track__dot" aria-hidden="true" />
                  <span className="track__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="track__t">{i === 0 ? <Mark text={cap(s)} phrase="free assessment" /> : cap(s)}</span>
                </li>
              ))}
            </ol>
            <p className="body">{start.body}</p>
            <div className="actions">
              <Link href={v5(start.action.href)} className="btn">
                {start.action.label}
                <Arrow />
              </Link>
            </div>
            <p className="small-note">
              <Linked text={start.note.text} links={v5Links(start.note.links)} className="tlink tlink--inline" />
            </p>
          </div>
        </div>
      </section>

      {/* ---- Questions ---------------------------------------------------------- */}
      <section className="section faq" aria-labelledby="faq-title">
        <div className="wrap split split--48">
          <h2 className="h-sec rv" id="faq-title">
            <Ital text={faq.heading} from="practices ask" />
          </h2>
          <Faq items={faq.items} />
        </div>
      </section>
    </Page>
  );
}

/** A phrase of a sentence underlined in pen, the words unchanged. */
function Mark({ text, phrase }: { text: string; phrase: string }) {
  const at = text.indexOf(phrase);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <PenUnderline>{phrase}</PenUnderline>
      {text.slice(at + phrase.length)}
    </>
  );
}
