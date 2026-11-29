import type { Article as ArticleT } from "../../content/insights";
import Linked from "../../(v3)/components/Linked";
import Page from "./Page";
import PageHero from "./PageHero";
import ReadNext from "./ReadNext";
import { v5, v5Links } from "./links";

/**
 * One reading form for every Insights piece: the way back to Insights and
 * the date, the title, its line and its small notes; then the piece in one
 * reading column, the first paragraph set as the lead, Newsreader
 * subheads; read next.
 *
 * Every string comes from the Article passed in, verbatim.
 */
export default function Article({ article }: { article: ArticleT }) {
  const { section, date, dateTime, heading, dek, notes, blocks, readNext } = article;
  const [first, ...rest] = blocks;

  return (
    <Page current="/insights/">
      <article aria-labelledby="ar-title">
        <PageHero
          id="ar-title"
          title={heading}
          back={{ href: v5("/insights/"), label: section, sub: <time dateTime={dateTime}>{date}</time> }}
        >
          {dek && <p className="lede">{dek}</p>}
          {notes.length > 0 && (
            <ul className="ar-notes">
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </PageHero>

        <div className="section ar-body">
          <div className="wrap">
            <div className="prose prose--article">
              <p className="prose__lead">
                <Linked text={first.text} links={v5Links(first.links)} className="tlink tlink--inline" />
              </p>
              {rest.map((b, i) =>
                b.type === "h2" ? (
                  <h2 key={i}>{b.text}</h2>
                ) : b.type === "h3" ? (
                  <h3 key={i}>{b.text}</h3>
                ) : (
                  <p key={i}>
                    <Linked text={b.text} links={v5Links(b.links)} className="tlink tlink--inline" />
                  </p>
                ),
              )}
            </div>
          </div>
        </div>
      </article>

      <ReadNext lead={readNext.lead} links={readNext.links} />
    </Page>
  );
}
