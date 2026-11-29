import type { FacetArt } from "./facetArt";

/**
 * Draws a facet composition as an inline SVG. Decorative, so hidden from
 * screen readers. `align` is the preserveAspectRatio alignment: the side
 * the artwork stays pinned to as its box changes shape.
 */
export default function Facets({
  art,
  className,
  align = "xMaxYMid",
  fit = "slice",
}: {
  art: FacetArt;
  className?: string;
  align?: string;
  fit?: "slice" | "meet";
}) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${art.W} ${art.H}`}
      preserveAspectRatio={`${align} ${fit}`}
      aria-hidden="true"
      focusable="false"
    >
      {art.polys.map((p, i) =>
        p.fill ? (
          <polygon key={i} points={p.points} fill={p.fill} />
        ) : (
          <polygon key={i} points={p.points} fill="none" stroke={p.stroke} strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        ),
      )}
    </svg>
  );
}

/** The small three-facet glyph from the V (§7.3), 64 × 56. */
export function FacetMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 56" aria-hidden="true" focusable="false">
      <polygon points="0,0 32,0 16,28" fill="#6420d4" />
      <polygon points="16,28 32,0 48,28" fill="#b689f8" />
      <polygon points="16,28 48,28 32,56" fill="#4b16a8" />
      <polygon points="32,0 64,0 48,28" fill="#7350d8" />
    </svg>
  );
}
