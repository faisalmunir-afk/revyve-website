import type { Metadata } from "next";
import Link from "next/link";
import { REVYVE_AI } from "../../content/revyveAi";
import { META } from "../../content/site";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import { Tiles, Panel } from "../components/Glass";
import Diagram from "../components/Diagram";
import Facets from "../components/Facets";
import ReadNext from "../components/ReadNext";
import Icon, { type IconName } from "../components/Icons";
import { facetCheck } from "../components/facetArt";
import { Ital, cap } from "../components/Type";
import { v5 } from "../components/links";

export const metadata: Metadata = {
  title: META["/revyve-ai/"].title,
  description: META["/revyve-ai/"].description,
  robots: { index: false, follow: false },
};

/** The architecture's band, its own composition (drawn 1:1, centred). */
const BAND = facetCheck({
  W: 2560,
  H: 582,
  s: 112,
  seed: 17,
  check: [[520, 60], [930, 500], [2620, -300]],
  band: 120,
  field: { x0: 0, x1: 2560, y0: 0, y1: 582, density: 0.3 },
  trim: { y0: 0, y1: 582 },
});

/** The release section's field, behind the glass track. */
const RELEASE = facetCheck({
  W: 1500,
  H: 440,
  s: 112,
  seed: 29,
  check: [[20, 150], [220, 400], [1560, -80]],
  band: 100,
  field: { x0: 120, x1: 1500, y0: 0, y1: 440, density: 0.45 },
  trim: { x0: 0, y0: 0, y1: 440 },
});

const NOW_ICONS: IconName[] = ["checklist", "queue", "bars", "shield"];
const SYSTEM_ICONS: IconName[] = ["layers", "building", "database", "document"];
const WORK_ICONS: IconName[] = ["spark", "queue", "bars", "people"];

/** The four tests a workflow passes, word for word from release.body. */
const GATES = ["measured coverage", "error severity", "review requirements", "consistent performance on representative cases"];

/**
 * V5 Revyve AI. White hero with the current deployment as glass tiles; the
 * architecture as the product diagram on black; what runs today beside
 * what comes next as a ruled two-column list, its note in a dark block; how
 * capabilities are released as a track of the four tests, in glass on
 * black; read next.
 *
 * Every string comes from app/content/revyveAi.ts, verbatim.
 */
export default function V5RevyveAI() {
  const { heading, lead, claim, actions, arch, scope, release, readNext } = REVYVE_AI;
  /* The core's detail as its five parts, in the original's words and order. */
  const parts = arch.core.detail.split(/, | and /);
  const gates = GATES.filter((g) => release.body.includes(g));

  return (
    <Page current="/revyve-ai/">
      <PageHero
        id="rai-title"
        title={heading}
        ital="built inside a real operation."
        seed={11}
        actions={
          <>
            <Link href={v5(actions[0].href)} className="btn">
              {actions[0].label}
              <Arrow />
            </Link>
            <Link href={v5(actions[1].href)} className="tlink">
              {actions[1].label}
              <Arrow />
            </Link>
          </>
        }
        aside={<Tiles label={scope.current.heading} items={scope.current.items.slice(0, 4).map((t, i) => ({ label: t, icon: NOW_ICONS[i] }))} />}
      >
        <p className="lede">{lead}</p>
        <p className="body body--strong">{claim}</p>
      </PageHero>

      {/* ---- The architecture, on black ------------------------------------ */}
      <section className="section dark plat" aria-labelledby="arch-title">
        <div className="wrap">
          <h2 className="h-sec h-sec--md rv" id="arch-title">
            {arch.label}
          </h2>
        </div>
        <Diagram
          art={BAND}
          left={{ heading: arch.systems.heading, nodes: arch.systems.items.map((t, i) => ({ label: t, icon: SYSTEM_ICONS[i] })) }}
          right={{ heading: arch.work.heading, nodes: arch.work.items.map((t, i) => ({ label: t, icon: WORK_ICONS[i] })) }}
          title={arch.core.name}
          parts={parts}
          label={`${arch.label}: ${arch.systems.items.join(", ")}; ${arch.core.name}: ${arch.core.detail}; ${arch.work.items.join(", ")}.`}
        />
        <div className="wrap">
          <p className="statement plat__outcome rv">{arch.outcome}</p>
        </div>
      </section>

      {/* ---- What runs today, and what comes next --------------------------- */}
      <section className="section" aria-labelledby="scope-title">
        <div className="wrap">
          <h2 className="h-sec rv" id="scope-title">
            <Ital text={scope.heading} from="what comes next." />
          </h2>
          <div className="scope">
            <div className="scope__col rv">
              <h3 className="scope__head">
                <span className="scope__live" aria-hidden="true" />
                {scope.current.heading}
              </h3>
              <ul className="ruled">
                {scope.current.items.map((t) => (
                  <li key={t} className="scope__item">
                    <span className="dot" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="scope__col rv" style={{ ["--i" as string]: 1 }}>
              <h3 className="scope__head">{scope.planned.heading}</h3>
              <ul className="ruled">
                {scope.planned.items.map((t) => (
                  <li key={t} className="scope__item scope__item--next">
                    <span className="ring" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="block-dark note-block rv">
            <Icon name="shield" className="note-block__ico" />
            <p className="note-block__text">{scope.note}</p>
          </div>
        </div>
      </section>

      {/* ---- How capabilities are released, on black ------------------------- */}
      <section className="section dark release" aria-labelledby="rel-title">
        <div className="wrap split split--75 split--end">
          <div className="release__say rv">
            <h2 className="h-sec" id="rel-title">
              {release.heading}
            </h2>
            <p className="body">{release.body}</p>
            <p className="release__note">
              <Icon name="shield" className="release__ico" />
              <span>{release.note}</span>
            </p>
          </div>
          <div className="art-right">
            <Facets art={RELEASE} className="art-right__facets" align="xMinYMin" />
            <Panel className="rv">
              <ol className="track track--v">
                {gates.map((g, i) => (
                  <li key={g} className="track__step" style={{ ["--i" as string]: i }}>
                    <span className="track__dot" aria-hidden="true" />
                    <span className="track__t">{cap(g)}</span>
                  </li>
                ))}
              </ol>
            </Panel>
          </div>
        </div>
      </section>

      <ReadNext lead={readNext.lead} links={readNext.links} />
    </Page>
  );
}
