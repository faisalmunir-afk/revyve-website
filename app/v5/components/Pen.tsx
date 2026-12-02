import type { ReactNode } from "react";

/**
 * Pen marks (§8): a hand-drawn underline on the one figure or phrase that
 * matters. The text stays in the DOM; the stroke is an aria-hidden SVG laid
 * over an inline-block wrapper, so it moves with the text. It draws itself
 * when it scrolls into view (Motion.tsx adds .is-in); without motion it is
 * simply there.
 */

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
