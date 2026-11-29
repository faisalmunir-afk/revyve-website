import type { ReactNode } from "react";

/**
 * Pen marks (§8): a hand's annotation on the one figure or phrase that
 * matters. The text stays in the DOM; the stroke is an aria-hidden SVG laid
 * over an inline-block wrapper, so it moves with the text. It draws itself
 * when it scrolls into view (Motion.tsx adds .is-in); without motion it is
 * simply there.
 */

/* A loose ellipse that overshoots its start by about 30° and drifts
   outward as it goes round: about 1.1 turns. Drawn once, at import. */
const LOOP = (() => {
  const pts: string[] = [];
  const turns = 1.1;
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * turns * Math.PI * 2;
    const grow = 1 + (i / n) * 0.07;
    const a = Math.PI * 1.08 + t; /* start just left of top-centre, like a pen would */
    const x = 100 + 96 * grow * Math.cos(a) + 2 * Math.sin(t * 2);
    const y = 50 + 44 * grow * Math.sin(a) + 1.2 * Math.cos(t * 3);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
})();

export function PenLoop({ children }: { children: ReactNode }) {
  return (
    <span className="pen pen--loop">
      {children}
      <svg className="pen__svg" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={LOOP} pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

export function PenUnderline({ children, double = false }: { children: ReactNode; double?: boolean }) {
  return (
    <span className="pen pen--under">
      {children}
      <svg className="pen__svg" viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2 9 C 30 5, 58 12, 92 8 S 150 5, 198 9" pathLength={1} vectorEffect="non-scaling-stroke" />
        {double && <path className="pen__second" d="M28 21 C 60 18, 96 23, 128 19 S 160 18, 172 20" pathLength={1} vectorEffect="non-scaling-stroke" />}
      </svg>
    </span>
  );
}
