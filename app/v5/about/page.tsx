import type { Metadata } from "next";
import { ABOUT } from "../../content/about";
import { META } from "../../content/site";
import Linked from "../../(v3)/components/Linked";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import { Panel } from "../components/Glass";
import Facets from "../components/Facets";
import ReadNext from "../components/ReadNext";
import { facetCheck } from "../components/facetArt";
import { v5Links } from "../components/links";

export const metadata: Metadata = {
  title: META["/about/"].title,
  description: META["/about/"].description,
  robots: { index: false, follow: false },
};

/** The dictionary band's check, bleeding from the right (drawn 1:1). */
const ENTRY = facetCheck({
  W: 1100,
  H: 620,
  s: 116,
  seed: 53,
  check: [[340, 260], [560, 560], [1160, -40]],
  band: 100,
  field: { x0: 560, x1: 1100, y0: 0, y1: 620, density: 0.45 },
  trim: { x0: 0, y0: 0, y1: 620 },
});

/**
 * V5 About. White hero with the facts at a glance in a glass panel; the
 * company's dictionary entry on black; the six sections as a long read, each
 * heading beside its paragraphs; the footnote; read next.
 *
 * Every string comes from app/content/about.ts, verbatim. The one footnote
 * is a real footnote, linked both ways.
 */
export default function V5About() {
  const { heading, intro, tagline, glance, sections, entry, footnotes, readNext } = ABOUT;

  return (
    <Page current="/about/">
      <PageHero
        id="ab-title"
        title={heading}
        ital="for independent medicine."
        seed={47}
        aside={
          <Panel className="glance">
            <dl className="glance__list">
              {glance.map((g) => (
                <div key={g.term} className="glance__row">
                  <dt className="glance__term">{g.term}</dt>
                  <dd className="glance__detail">
                    {g.link ? (
                      g.link.href.startsWith("mailto:") ? (
                        <a href={g.link.href} className="tlink tlink--inline">
                          {g.detail}
                        </a>
                      ) : (
                        <Linked text={g.detail} links={v5Links([g.link])} className="tlink tlink--inline" />
                      )
                    ) : (
                      g.detail
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
        }
      >
        {intro.map((p) => (
          <p className="lede lede--sm" key={p}>
            {p}
          </p>
        ))}
        <p className="body body--strong">{tagline}</p>
      </PageHero>

      {/* ---- The dictionary entry, on black ------------------------------------ */}
      <section className="section dark entry" aria-label={`${entry.word}, ${entry.pos}`}>
        <Facets art={ENTRY} className="entry__facets" align="xMaxYMid" />
        <div className="wrap">
          <figure className="entry__in rv">
            <p className="entry__word">{entry.word}</p>
            <p className="entry__meta">
              <span>{entry.ipa}</span>
              <i>{entry.pos}</i>
            </p>
            <p className="entry__sense">{entry.sense}</p>
          </figure>
        </div>
      </section>

      {/* ---- The long read ------------------------------------------------------ */}
      <section className="section about" aria-label={heading}>
        <div className="wrap">
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="about__sec split split--48">
              <h2 className="h-card about__h rv">{s.heading}</h2>
              <div className="prose rv">
                {s.paragraphs.map((p) => (
                  <p key={p.text}>
                    <Linked text={p.text} links={v5Links(p.links)} note={p.note} className="tlink tlink--inline" />
                  </p>
                ))}
              </div>
            </div>
          ))}
          <ol className="notes">
            {footnotes.map((f) => (
              <li key={f.n} id={`about-note-${f.n}`}>
                <a href={`#about-ref-${f.n}`} className="notes__n" aria-label={`Back to note ${f.n} in the text`}>
                  {f.n}
                </a>
                <span>{f.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ReadNext lead={readNext.lead} links={readNext.links} />
    </Page>
  );
}
