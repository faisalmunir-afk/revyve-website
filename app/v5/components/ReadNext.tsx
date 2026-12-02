import Link from "next/link";
import Arrow from "../../v4/components/Arrow";
import { v5 } from "./links";
import { cap } from "./Type";

/**
 * "Read next" as a ruled list: each row is the exact phrase the copy's
 * sentence links, set in Newsreader, with an arrow. White; the footer that
 * follows is black.
 */
export default function ReadNext({ lead, links }: { lead: string; links: readonly { phrase: string; href: string }[] }) {
  const heading = lead.replace(/:\s*$/, "");
  return (
    <section className="section next" aria-labelledby="next-title">
      <div className="wrap split split--48">
        <h2 className="h-sec rv" id="next-title">
          {heading}
        </h2>
        <ul className="next__list">
          {links.map((l, i) => (
            <li key={l.href} className="rv" style={{ ["--i" as string]: i }}>
              <Link href={v5(l.href)} className="next__row">
                <span className="next__t">{cap(l.phrase)}</span>
                <span className="next__go" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
