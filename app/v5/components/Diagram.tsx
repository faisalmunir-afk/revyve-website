import type { FacetArt } from "./facetArt";
import Facets from "./Facets";
import Icon, { type IconName } from "./Icons";

type Node = { label: string; icon: IconName };

/**
 * The product diagram on black (§13): glass nodes either side of a solid
 * white Revyve AI card with the V mark, its parts as chips, joined by thin
 * white wires, over a band of facets so the glass has colour behind it.
 * Each side may carry a caps heading from the page's text.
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
        <Side side={left} />
        <Wires side="left" n={left.nodes.length} />
        <div className="core rv">
          <img src="/brand/revyve-v.png" alt="" width={290} height={230} className="core__mark" />
          <p className="core__title">{title}</p>
          <ul className="core__parts">
            {parts.map((p) => (
              <li key={p} className="core__chip">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Wires side="right" n={right.nodes.length} />
        <Side side={right} />
      </div>
    </div>
  );
}

function Side({ side }: { side: { heading?: string; nodes: Node[] } }) {
  return (
    <div className="diagram__side">
      {side.heading && <p className="diagram__head">{side.heading}</p>}
      <ul className="diagram__col">
        {side.nodes.map((n, i) => (
          <li className="glass node rv" key={n.label} style={{ ["--i" as string]: i }}>
            <Icon name={n.icon} className="node__icon" />
            <span className="node__label">{n.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Thin white wires from each side node into the card, with one arrowhead. */
function Wires({ side, n }: { side: "left" | "right"; n: number }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);
  return (
    <svg className={`wires wires--${side}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {ys.map((y) => {
        const [x0, x1] = side === "left" ? [0, 96] : [100, 4];
        return <path key={y} d={`M${x0} ${y} C 50 ${y}, 50 50, ${x1} 50`} vectorEffect="non-scaling-stroke" />;
      })}
      <path d={side === "left" ? "M90 46 L97 50 L90 54" : "M10 46 L3 50 L10 54"} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
