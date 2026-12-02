import type { FacetArt } from "./facetArt";
import Facets from "./Facets";
import Icon, { type IconName } from "./Icons";
import { cap } from "./Type";

type Node = { label: string; icon: IconName };

/**
 * The product diagram on black (§13): glass nodes either side of a solid
 * white Revyve AI card with the V mark, its parts as chips, joined by thin
 * white wires, over a band of facets so the glass has colour behind it.
 * Each side may carry a caps heading from the page's text.
 *
 * It plays once as it scrolls into view (Motion.tsx adds .is-in): the card
 * settles, the nodes slide in from their sides one by one, the wires draw
 * into the card, the parts appear; then pulses keep flowing along the wires,
 * into the card from the left and out of it to the right. With reduced
 * motion it is simply drawn, still.
 */
export default function Diagram({
  art,
  left,
  right,
  title,
  parts,
  label,
}: {
  art: FacetArt;
  left: { heading?: string; nodes: Node[] };
  right: { heading?: string; nodes: Node[] };
  title: string;
  parts: readonly string[];
  label: string;
}) {
  return (
    <div className="diagram">
      <Facets art={art} className="diagram__facets" align="xMidYMid" />
      <div className="wrap diagram__in" role="img" aria-label={label}>
        <Side side={left} which="left" />
        <Wires side="left" n={left.nodes.length} />
        <div className="core">
          <img src="/brand/revyve-v.png" alt="" width={290} height={230} className="core__mark" />
          <p className="core__title">{title}</p>
          <ul className="core__parts">
            {parts.map((p, i) => (
              <li key={p} className="core__chip" style={{ ["--i" as string]: i }}>
                {cap(p)}
              </li>
            ))}
          </ul>
        </div>
        <Wires side="right" n={right.nodes.length} />
        <Side side={right} which="right" />
      </div>
    </div>
  );
}

function Side({ side, which }: { side: { heading?: string; nodes: Node[] }; which: "left" | "right" }) {
  return (
    <div className={`diagram__side diagram__side--${which}`}>
      {side.heading && <p className="diagram__head">{side.heading}</p>}
      <ul className="diagram__col">
        {side.nodes.map((n, i) => (
          <li className="glass node" key={n.label} style={{ ["--i" as string]: i }}>
            <Icon name={n.icon} className="node__icon" />
            <span className="node__label">{n.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Thin white wires from each side node into the card, with one arrowhead.
 * Each wire has a twin that carries the travelling pulse.
 */
function Wires({ side, n }: { side: "left" | "right"; n: number }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);
  return (
    <svg className={`wires wires--${side}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {ys.map((y, i) => {
        const [x0, x1] = side === "left" ? [0, 96] : [100, 4];
        const d = `M${x0} ${y} C 50 ${y}, 50 50, ${x1} 50`;
        return (
          <g key={y} style={{ ["--i" as string]: i }}>
            <path d={d} pathLength={1} vectorEffect="non-scaling-stroke" className="wire" />
            <path d={d} pathLength={1} vectorEffect="non-scaling-stroke" className="wire__pulse" />
          </g>
        );
      })}
      <path d={side === "left" ? "M90 46 L97 50 L90 54" : "M10 46 L3 50 L10 54"} vectorEffect="non-scaling-stroke" className="wire__head" />
    </svg>
  );
}
