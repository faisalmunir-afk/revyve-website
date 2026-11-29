import Link from "next/link";
import { HOME } from "../content/home";
import Linked from "../(v3)/components/Linked";
import DemoDialog from "../(v3)/components/DemoDialog";
import Faq from "../v4/components/Faq";
import Arrow from "../v4/components/Arrow";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Facets, { FacetMark } from "./components/Facets";
import { facetCheck, heroSpills } from "./components/facetArt";
import { type IconName } from "./components/Icons";
import { Tiles } from "./components/Glass";
import Diagram from "./components/Diagram";
import Founders from "./components/Founders";
import { PenLoop, PenUnderline } from "./components/Pen";
import { Ital } from "./components/Type";
import { v5, v5Links } from "./components/links";

/* ---- Facet compositions: one per dark section, never the same twice. ---- */

/** The hero's spill (§7.2), shared with the inner pages; this is its seed. The
 * hero fits the first screen, so it takes the shorter, inner-page field. */
const SPILL = heroSpills(8, true);

/**
 * The figures band: a check rising behind the glass panel, from its bottom
 * left out to the right edge. Drawn at 1:1 (styles.css, .figs__facets): its
 * box starts 100px left of the panel and 40px above it, so it stays clear
 * of the headline and the 70+, and ends in whole triangles.
 */
const CHECK_FIGURES = facetCheck({
  W: 1500,
  H: 680,
  s: 124,
  seed: 21,
  check: [[40, 330], [250, 600], [1560, -80]],
  band: 112,
  field: { x0: 160, x1: 1500, y0: 0, y1: 680, density: 0.5 },
  trim: { x0: 0, y0: 0, y1: 650 },
});

/**
 * The platform: a long, low check under the whole diagram, five rows of
 * triangles tall. Drawn at 1:1, centred on the screen (styles.css,
 * .diagram__facets), so at 1440 the content runs from x = 646 to 1914.
 */
const CHECK_PLATFORM = facetCheck({
  W: 2560,
  H: 485,
  s: 112,
  seed: 5,
  check: [[560, 40], [960, 420], [2620, -340]],
  band: 118,
  field: { x0: 0, x1: 2560, y0: 0, y1: 485, density: 0.34 },
  trim: { y0: 0, y1: 485 },
});

/* The four glass tiles in the hero, each labelled with a phrase of the lede. */
const TILES: { label: string; icon: IconName }[] = [
  { label: "Medical billing", icon: "invoice" },
  { label: "Claim-status checks", icon: "checklist" },
  { label: "Reporting", icon: "bars" },
  { label: "Review exceptions", icon: "people" },
];

/* The product diagram's nodes, each a phrase of the section's own text. */
const SYSTEMS: { label: string; icon: IconName }[] = [
  { label: "Existing systems", icon: "layers" },
  { label: "Data", icon: "database" },
  { label: "Workflows", icon: "loop" },
];
const PARTNERS: { label: string; icon: IconName }[] = [
  { label: "AI models", icon: "chip" },
  { label: "Agents", icon: "spark" },
  { label: "Human reviewers", icon: "people" },
];
const PARTS = ["Routing", "Permissions", "Evidence", "Approvals"];

/**
 * V5 home, section by section as REVYVE-WEB-DESIGN-SYSTEM.md §13 maps it:
 * white hero with the facet spill and four glass tiles; the figures on
 * black; the platform as a diagram on black; how it is built inside
 * operations, on white, closed by a dark block; the founders on white; the
 * four routes on black; the questions on white; the footer on black.
 *
 * Every string comes from app/content, verbatim. A figure is split only
 * visually (its number set large), never reworded, and always sits with
 * the sentence that limits it.
 */
export default function V5Home() {
  const { hero, evidence, revyveAI, operations, team, routes, faq } = HOME;
  const [practices70, cost40] = evidence.stats;

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        {/* ---- 01 Hero ---------------------------------------------------- */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero__grid">
            <div className="hero__say">
              <h1 className="h-hero hero__title" id="hero-title">
                <Ital text={hero.headline} from="independent medicine." />
              </h1>
              <hr className="rule" />
              <p className="lede">{hero.lede}</p>
              <p className="body">{hero.more}</p>
              <div className="actions">
                <Link href={v5(hero.primary.href)} className="btn">
                  {hero.primary.label}
                  <Arrow />
                </Link>
                <Link href={v5(hero.secondary.href)} className="tlink">
                  {hero.secondary.label}
                  <Arrow />
                </Link>
              </div>
            </div>

            <div className="hero__stage">
              <Facets art={SPILL.narrow} className="hero__spillNarrow" align="xMidYMid" />
              <div className="hero__tilebox">
                <Facets art={SPILL.wide} className="hero__spill" align="xMinYMid" />
                <Tiles items={TILES} label="What Revyve AI does" />
              </div>
            </div>
          </div>
        </section>

        {/* ---- 02 The figures, on black ------------------------------------ */}
        <section className="section dark figs" aria-labelledby="figs-title">
          <div className="wrap">
            <div className="figs__grid">
              <div className="figs__say rv">
                <h2 className="h-sec" id="figs-title">
                  <Ital text={evidence.heading} from="a real billing operation." />
                </h2>
                <div className="figs__hero">
                  <p className="figs__fig">
                    <PenUnderline>
                      <span className="fig fig-xl">{practices70.figure.split(" ")[0]}</span>
                    </PenUnderline>
                    <span className="figs__unit">{" " + practices70.figure.split(" ").slice(1).join(" ")}</span>
                  </p>
                  <p className="body figs__cap">{practices70.caption}</p>
                </div>
              </div>

              <div className="figs__right">
              <Facets art={CHECK_FIGURES} className="figs__facets" align="xMinYMin" />
              <div className="glass figs__panel rv">
                <p className="figs__stat">
                  <span className="figs__pre">{cost40.figure.split(" ")[0]} </span>
                  <PenLoop>
                    <span className="fig fig-lg">{cost40.figure.split(" ")[1]}</span>
                  </PenLoop>
                  <span className="figs__post">{" " + cost40.figure.split(" ").slice(2).join(" ")}</span>
                </p>
                <p className="figs__panelCap">{cost40.caption}</p>
                <hr className="rule rule--glass" />
                <p className="figs__note">{evidence.note}</p>
                <Link href={v5(evidence.link.href)} className="tlink">
                  {evidence.link.label}
                  <Arrow />
                </Link>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- 03 The platform, as a diagram on black ---------------------- */}
        <section className="section dark plat" aria-labelledby="plat-title">
          <div className="wrap">
            <div className="split split--75">
              <h2 className="h-sec rv" id="plat-title">
                <Ital text={revyveAI.heading} from="existing systems, data, and workflows." />
              </h2>
              <p className="body rv">{revyveAI.lede}</p>
            </div>
          </div>

          <Diagram
            art={CHECK_PLATFORM}
            left={{ nodes: SYSTEMS }}
            right={{ nodes: PARTNERS }}
            title="Revyve AI"
            parts={PARTS}
            label="Revyve AI connects existing systems, data and workflows with AI models, agents and human reviewers, through routing, permissions, evidence and approvals."
          />

          <div className="wrap">
            <ol className="cols cols--3 plat__points">
              {revyveAI.points.map((p, i) => (
                <li className="col rv" key={p.title} style={{ ["--i" as string]: i }}>
                  <span className="col__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h-card">{p.title}</h3>
                  <p className="body">{p.body}</p>
                </li>
              ))}
            </ol>
            <div className="plat__close rv">
              <p className="statement">{revyveAI.close}</p>
              <Link href={v5(revyveAI.closeLink.href)} className="tlink">
                {revyveAI.closeLink.label}
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* ---- 04 Built inside operations, on white -------------------------- */}
        <section className="section ops" aria-labelledby="ops-title">
          <div className="wrap">
            <div className="split split--57">
              <h2 className="h-sec rv" id="ops-title">
                <Ital text={operations.heading} from="Designed to serve the wider industry." />
              </h2>
              <ul className="ruled">
                {operations.paragraphs.map((p, i) => (
                  <li className="ruled__item rv" key={p} style={{ ["--i" as string]: i }}>
                    <FacetMark className="ruled__mark" />
                    <p className="body">{p}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="block-dark ops__block rv">
              <FacetMark className="block-dark__mark" />
              <p className="statement statement--onblack">{operations.lead}</p>
              <p className="ops__note">
                <Linked text={operations.note.text} links={v5Links(operations.note.links)} className="tlink tlink--inline" />
              </p>
            </div>
          </div>
        </section>

        {/* ---- 05 The team, on white ----------------------------------------- */}
        <section className="section team" aria-labelledby="team-title">
          <div className="wrap">
            <div className="split split--75">
              <h2 className="h-sec rv" id="team-title">
                <Ital text={team.heading} from="and physicians." />
              </h2>
              <p className="body rv">{team.body}</p>
            </div>
            <Founders />
            <Link href={v5(team.link.href)} className="btn team__go">
              {team.link.label}
              <Arrow />
            </Link>
          </div>
        </section>

        {/* ---- 06 The four routes, on black ------------------------------------ */}
        <section className="section dark routes" aria-labelledby="routes-title">
          <div className="wrap">
            <h2 className="sr-only" id="routes-title">
              Where to start
            </h2>
            <ul className="cols cols--4 routes__cols">
              {routes.map((r, i) => (
                <li className="col route rv" key={r.title} style={{ ["--i" as string]: i }}>
                  <FacetMark className="route__mark" />
                  <h3 className="h-card">{r.title}</h3>
                  <p className="body">
                    {r.bodyLinks ? <Linked text={r.body} links={v5Links(r.bodyLinks)} className="tlink tlink--inline" /> : r.body}
                  </p>
                  {r.link && (
                    <Link href={v5(r.link.href)} className="tlink route__go">
                      {r.link.label}
                      <Arrow />
                    </Link>
                  )}
                  {r.demo && <DemoDialog className="route__demo" />}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---- 07 Questions, on white ------------------------------------------ */}
        <section className="section faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="split split--48">
              <h2 className="h-sec rv" id="faq-title">
                <Ital text={faq.heading} from="questions" />
              </h2>
              <Faq items={faq.items.map((it) => ({ ...it, link: it.link ? { ...it.link, href: v5(it.link.href) } : null }))} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
