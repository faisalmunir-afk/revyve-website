import type { Metadata } from "next";
import { DEPLOYMENT } from "../../../content/deployment";
import { META } from "../../../content/site";
import Page from "../../components/Page";
import PageHero from "../../components/PageHero";
import { Panel } from "../../components/Glass";
import Facets from "../../components/Facets";
import ReadNext from "../../components/ReadNext";
import { facetCheck } from "../../components/facetArt";
import { PenLoop } from "../../components/Pen";
import { v5 } from "../../components/links";

export const metadata: Metadata = {
  title: META["/revyve-ai/first-deployment/"].title,
  description: META["/revyve-ai/first-deployment/"].description,
  robots: { index: false, follow: false },
};

/** The measured band's field, behind the four glass stats (drawn 1:1). */
const FIELD = facetCheck({
  W: 2560,
  H: 760,
  s: 124,
  seed: 37,
  check: [[560, 120], [900, 640], [2640, -200]],
  band: 120,
  field: { x0: 0, x1: 2560, y0: 0, y1: 760, density: 0.4 },
  trim: { y0: 0, y1: 760 },
});

/* The phrase of each measurement's own sentence that is set large. */
const FIGS = [/\d+(\.\d+)? minutes(?=\.)/, /approximately \d+%/, /\d+ of \d+/, /^Unchanged/];

/**
 * V5 First deployment. White hero with the handling-time change as glass
 * comparison bars, drawn to scale from the client's two figures; the
 * workflow and the deployment as two columns; the four measurements as
 * glass stats on black, the audit with its 200-dot grid; what the audit
 * measures and what remains to be shown; read next.
 *
 * Every string comes from app/content/deployment.ts, verbatim. A figure set
 * large is a phrase of its own sentence, and the sentence is always beside it.
 */
export default function V5FirstDeployment() {
  const { section, sub, heading, lead, before, measured, after, note, readNext } = DEPLOYMENT;
  const handling = measured.items[0];
  const mins = [...handling.detail.matchAll(/(\d+(?:\.\d+)?) minutes/g)].map((m) => ({ text: m[0], n: parseFloat(m[1]) }));
  const max = Math.max(...mins.map((m) => m.n), 1);
  const audit = measured.items[2].detail.match(/(\d+) of (\d+)/);

  return (
    <Page current="/revyve-ai/">
      <PageHero
        id="fd-title"
        title={heading}
        ital="measured."
        seed={23}
        back={{ href: v5("/revyve-ai/"), label: section, sub }}
        aside={
          mins.length === 2 ? (
            <Panel label={handling.term} icon="clock" className="bars">
              <div className="cmp" role="img" aria-label={handling.detail}>
                {mins.map((m, i) => (
                  <div key={m.text} className={`cmp__row cmp__row--${i}`}>
                    <span className="cmp__track">
                      <span className="cmp__fill" style={{ width: `${(m.n / max) * 100}%` }} />
                    </span>
                    <span className="cmp__val">{m.text}</span>
                  </div>
                ))}
              </div>
              <p className="panel__cap">{handling.detail}</p>
            </Panel>
          ) : undefined
        }
      >
        <p className="lede">{lead}</p>
      </PageHero>

      {/* ---- The workflow and the deployment -------------------------------- */}
      <section className="section" aria-label={before.map((b) => b.heading).join(", ")}>
        <div className="wrap">
          <ol className="cols cols--2">
            {before.map((b, i) => (
              <li key={b.heading} className="col rv" style={{ ["--i" as string]: i }}>
                <span className="col__num">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="h-card">{b.heading}</h2>
                <p className="body">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- What we measured, on black ---------------------------------------- */}
      <section className="section dark measured" aria-labelledby="m-title">
        <div className="wrap split split--75">
          <h2 className="h-sec rv" id="m-title">
            {measured.heading}
          </h2>
          <p className="body measured__note rv">{note}</p>
        </div>
        <div className="measured__band">
          <Facets art={FIELD} className="measured__facets" align="xMidYMid" />
          <dl className="wrap stats">
            {measured.items.map((m, i) => {
              const fig = m.detail.match(FIGS[i] ?? /$^/)?.[0];
              const pre = fig?.startsWith("approximately ") ? "approximately" : null;
              const big = pre ? fig!.slice(pre.length + 1) : fig;
              return (
                <div key={m.term} className="glass stat rv" style={{ ["--i" as string]: i }}>
                  <dt className="stat__term">{m.term}</dt>
                  {big && (
                    <dd className="stat__fig" aria-hidden="true">
                      {pre && <span className="stat__pre">{pre}</span>}
                      {i === 2 ? (
                        <PenLoop>
                          <span className="fig">{big}</span>
                        </PenLoop>
                      ) : (
                        <span className="fig">{big}</span>
                      )}
                    </dd>
                  )}
                  {i === 2 && audit && <DotGrid hit={Number(audit[1])} of={Number(audit[2])} />}
                  <dd className="stat__detail">{m.detail}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* ---- What the figures do and do not show -------------------------------- */}
      <section className="section" aria-label={after.map((b) => b.heading).join(", ")}>
        <div className="wrap">
          <div className="cols cols--2">
            {after.map((b, i) => (
              <div key={b.heading} className="col rv" style={{ ["--i" as string]: i }}>
                <h2 className="h-card">{b.heading}</h2>
                <p className="body">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReadNext lead={readNext.lead} links={readNext.links} />
    </Page>
  );
}

/**
 * The audit as a dot grid (§6.7): one dot per audited action, filled where
 * it matched the payer record. The sentence beside it carries the meaning;
 * the grid is decorative.
 */
function DotGrid({ hit, of }: { hit: number; of: number }) {
  return (
    <dd className="dots" aria-hidden="true">
      {Array.from({ length: of }, (_, k) => (
        <span key={k} className={k < hit ? "dots__d" : "dots__d dots__d--miss"} />
      ))}
    </dd>
  );
}
