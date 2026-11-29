import Link from "next/link";
import { CONTACT, FOOTER_NAV } from "../../content/site";
import { HOME } from "../../content/home";
import Facets from "./Facets";
import { facetCheck } from "./facetArt";
import { v5 } from "./links";

/* A facet check bleeding in from the bottom right (§13: it replaces the
   old giant "Revyve" watermark). Its own seed and shape. */
const ART = facetCheck({
  W: 900,
  H: 360,
  s: 108,
  seed: 41,
  check: [[360, 150], [560, 380], [960, -20]],
  band: 86,
  field: { x0: 520, x1: 900, y0: 120, y1: 360, density: 0.5 },
  trim: { x0: 0, y0: 0 },
});

/**
 * The footer: black. The white wordmark, the company's line in Newsreader
 * italic, the email as a lilac link, the routes in columns, the legal line
 * under a hairline.
 */
export default function Footer() {
  const cols = [FOOTER_NAV.slice(0, 3), FOOTER_NAV.slice(3, 6), FOOTER_NAV.slice(6)];
  return (
    <footer className="ft dark">
      <Facets art={ART} className="ft__facets" align="xMaxYMax" />
      <div className="wrap ft__in">
        <div className="ft__say">
          <Link href="/v5/" className="ft__brand" aria-label="Revyve, home">
            <img src="/brand/revyve-wordmark.png" alt="" width={480} height={94} loading="lazy" />
          </Link>
          <p className="ft__line">{HOME.hero.tagline}</p>
          <a className="tlink ft__mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </div>
        <nav className="ft__nav" aria-label="Footer">
          {cols.map((c, i) => (
            <ul key={i} className="ft__col">
              {c.map((l) => (
                <li key={l.href}>
                  <Link href={v5(l.href)} className="ft__link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <div className="ft__bar">
          <p className="ft__legal caps">{CONTACT.legal}</p>
        </div>
      </div>
    </footer>
  );
}
