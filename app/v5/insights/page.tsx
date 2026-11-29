import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHTS } from "../../content/insights";
import { META } from "../../content/site";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import { v5 } from "../components/links";

export const metadata: Metadata = {
  title: META["/insights/"].title,
  description: META["/insights/"].description,
  robots: { index: false, follow: false },
};

/**
 * V5 Insights: the title, then the pieces as a ruled index, newest first:
 * the date in caps, the title in Newsreader, the excerpt, an arrow.
 * Every string comes from app/content/insights.ts, verbatim.
 */
export default function V5Insights() {
  const { heading, items } = INSIGHTS;
  return (
    <Page current="/insights/">
      <PageHero id="in-title" title={heading} />
      <section className="section index" aria-label={heading}>
        <div className="wrap">
          <ul className="index__list">
            {items.map((it, i) => (
              <li key={it.href} className="rv" style={{ ["--i" as string]: i }}>
                <Link href={v5(it.href)} className="index__row">
                  <time dateTime={it.dateTime} className="index__date">
                    {it.date}
                  </time>
                  <span className="index__say">
                    <span className="index__title">{it.title}</span>
                    <span className="index__ex">{it.excerpt}</span>
                  </span>
                  <span className="index__go" aria-hidden="true">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
