import Link from "next/link";
import type { ReactNode } from "react";
import Facets from "./Facets";
import { heroSpills } from "./facetArt";
import { Headline } from "./Type";

/**
 * The opening of every inner page, in the home hero's manner: a Newsreader
 * headline with its closing phrase in italic, a rule, the lede, the actions.
 * With `aside`, a glass picture sits on the right over the facet spill
 * (seeded per page); without one, the text runs wider on plain white.
 *
 * `back` is a way back to the parent page (an article's Insights, the
 * deployment's Revyve AI), with the page's own small line beside it.
 */
export default function PageHero({
  id,
  title,
  ital,
  keep,
  back,
  children,
  actions,
  aside,
  seed = 8,
}: {
  id: string;
  title: string;
  ital?: string;
  /** A phrase of the title kept on one line. */
  keep?: string;
  back?: { href: string; label: string; sub?: ReactNode };
  children?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  seed?: number;
}) {
  const spill = aside ? heroSpills(seed, true) : null;
  return (
    <section className={aside ? "hero hero--page" : "hero hero--page hero--plain"} aria-labelledby={id}>
      <div className="wrap hero__grid">
        <div className="hero__say">
          {back && (
            <p className="crumb">
              <Link href={back.href} className="crumb__back">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M16 10H5M9 5.5 4.5 10 9 14.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {back.label}
              </Link>
              {back.sub && <span className="crumb__sub">{back.sub}</span>}
            </p>
          )}
          <h1 className="h-page hero__title" id={id}>
            <Headline text={title} ital={ital} keep={keep} />
          </h1>
          <hr className="rule" />
          {children}
          {actions && <div className="actions">{actions}</div>}
        </div>

        {aside && spill && (
          <div className="hero__stage">
            <Facets art={spill.narrow} className="hero__spillNarrow" align="xMidYMid" />
            <div className="hero__tilebox">
              <Facets art={spill.wide} className="hero__spill" align="xMinYMid" />
              {aside}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
