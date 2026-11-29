"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The loader, and the cue for the hero's entrance.
 *
 * On a white screen the faceted V of the logo is drawn as lines (its
 * outline, then the facet edges) with the wordmark under it. Then the V
 * fills with the logo's own violets as the page loads: each of its six
 * facets lights when loading passes its share (images, fonts, the page
 * itself), from the short arm round to the tip of the long one, and the
 * line under the wordmark tracks the same progress. When the V is full, the
 * screen wipes up and the root gets .v5-intro, which plays the hero's
 * entrance in loader.css. Scrolling is held until the entrance has played.
 *
 * The fill never runs faster than the mark can be seen to fill (about
 * 1.7s), and never holds the page longer than 5s. With reduced motion there
 * is no loader. Without script, a <noscript> style in the layout hides it,
 * and a CSS failsafe hides it after 8s whatever happens.
 */

/* The V, traced from the logo (viewBox 0 0 296 232): its outline, and its
   six facets in the order they fill: the short arm, the base, the long arm,
   its tip last and lightest. */
const OUTLINE = "M5 92 L86 92 L122 158 L196 57 L291 3 L121 229 Z";
const FACETS: { points: string; fill: string }[] = [
  { points: "5,92 86,92 63,160", fill: "#8441ed" },
  { points: "86,92 122,158 63,160", fill: "#b46ffb" },
  { points: "63,160 122,158 121,229", fill: "#521bc0" },
  { points: "122,158 206,116 121,229", fill: "#3f0e9e" },
  { points: "122,158 196,57 206,116", fill: "#6a26e2" },
  { points: "196,57 291,3 206,116", fill: "#c681fb" },
];
const EDGES = ["M86 92 L63 160", "M63 160 L122 158", "M122 158 L121 229", "M63 160 L121 229", "M122 158 L206 116", "M196 57 L206 116"];

/* The outline and edges draw first; filling starts after this. */
const DRAW_MS = 650;
/* The fill is never quicker than this, so it is always seen. */
const MIN_MS = 1700;
/* The page is never held longer than this. */
const CAP_MS = 5000;

type Phase = "show" | "leave" | "done";

export default function Loader() {
  const [phase, setPhase] = useState<Phase>("show");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v5");
    const html = document.documentElement;
    /* Reduced motion: loader.css never shows the loader; just let go. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root?.classList.remove("v5-loading");
      return;
    }

    const el = box.current;
    const facets = el ? Array.from(el.querySelectorAll<SVGPolygonElement>(".ld-fills polygon")) : [];
    const start = performance.now();
    let pageDone = document.readyState === "complete";
    let fontsDone = !document.fonts;
    const onLoad = () => (pageDone = true);
    window.addEventListener("load", onLoad, { once: true });
    document.fonts?.ready.then(() => (fontsDone = true));
    /* The images the first screen needs; lazy ones further down load only
       when scrolled to, so they are not waited for. */
    const images = Array.from(document.images).filter((i) => i.loading !== "lazy");

    html.style.overflow = "hidden";
    let shown = 0;
    let raf = 0;
    const timers: number[] = [];

    const leave = () => {
      root?.classList.add("v5-intro");
      root?.classList.remove("v5-loading");
      document.dispatchEvent(new Event("v5:intro"));
      setPhase("leave");
      timers.push(window.setTimeout(() => setPhase("done"), 1000));
      /* The entrance ends with the header; then the page scrolls. */
      timers.push(window.setTimeout(() => (html.style.overflow = ""), 2300));
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      /* What has really loaded: each image, the fonts, the page itself. */
      const done = images.filter((i) => i.complete).length + (fontsDone ? 1 : 0) + (pageDone ? 1 : 0);
      const real = done / (images.length + 2);
      /* What the eye can follow: the fill takes at least MIN_MS. */
      const paced = Math.max(0, Math.min(1, (elapsed - DRAW_MS) / (MIN_MS - DRAW_MS)));
      const target = elapsed > CAP_MS ? 1 : Math.min(real, paced);
      shown = Math.max(shown, target);

      el?.style.setProperty("--p", shown.toFixed(3));
      facets.forEach((f, i) => f.classList.toggle("on", shown >= (i + 1) / facets.length - 0.001));

      if (shown >= 1) {
        el?.classList.add("is-full");
        /* A moment to see the full mark, then the wipe. */
        timers.push(window.setTimeout(leave, 600));
      } else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", onLoad);
      html.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div ref={box} className={phase === "leave" ? "v5-loader is-full is-leaving" : "v5-loader"} aria-hidden="true">
      <div className="v5-loader__mark">
        <svg className="v5-loader__v" viewBox="0 0 296 232" focusable="false">
          <g className="ld-fills">
            {FACETS.map((f) => (
              <polygon key={f.points} points={f.points} fill={f.fill} />
            ))}
          </g>
          <g className="ld-edges">
            {EDGES.map((d, i) => (
              <path key={d} d={d} pathLength={1} style={{ ["--i" as string]: i }} />
            ))}
          </g>
          <path className="ld-outline" d={OUTLINE} pathLength={1} />
        </svg>
        <img className="v5-loader__word" src="/brand/revyve-wordmark-dark.png" alt="" width={480} height={94} />
      </div>
      <span className="v5-loader__bar">
        <span />
      </span>
    </div>
  );
}
