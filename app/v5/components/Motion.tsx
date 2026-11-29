"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Motion (§11), two-way: everything plays as it scrolls into view and resets
 * as it leaves, so scrolling back up plays it again.
 *
 *  - Blocks fade up 24px (.rv, plus every block of every section below the
 *    hero, marked here so no page has to opt in).
 *  - Pen marks (.pen) draw themselves.
 *  - The product diagram (.diagram) plays its entrance once a good part of
 *    it is on screen.
 *  - Figures (.fig that start with a number: 70+, 40%, 120, 3.1, 196 of
 *    200) count up from zero, ending on exactly the text the page carries.
 *
 * Without script, or with reduced motion, nothing is hidden and nothing
 * counts: the page only hides blocks once this has run and added
 * .v5-motion, and it marks what is already on screen first, so the first
 * screen never flickers.
 */

/* Every block of every section below the hero that is not already marked:
   the direct children of a section's wrap, and one level into any child
   that holds marked blocks. The diagram has its own entrance. */
const AUTO = [
  /* The hero's blocks and its picture: shown at once on load (they are on
     screen), replayed when the reader scrolls back up to the top. */
  "main > section.hero .hero__say > *",
  "main > section.hero .hero__tilebox",
  "main > section:not(.hero) .wrap:not(.diagram__in) > :not(.rv):not(:has(.rv))",
  "main > section:not(.hero) .wrap:not(.diagram__in) > :has(.rv) > :not(.rv):not(:has(.rv)):not(svg)",
  "main .prose--article > *",
].join(", ");

const NUM = /^(\d+(?:\.\d+)?)([\s\S]*)$/;

export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v5");
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let auto: HTMLElement[] = [];
    try {
      auto = Array.from(root.querySelectorAll<HTMLElement>(AUTO));
    } catch {
      /* No :has() support: only the blocks marked in the markup move. */
    }
    auto.forEach((el) => {
      el.classList.add("rv", "rv--auto");
      /* Blocks of one column follow each other, 70ms apart. */
      if (!el.style.getPropertyValue("--i") && el.parentElement)
        el.style.setProperty("--i", String(Math.min(6, Array.prototype.indexOf.call(el.parentElement.children, el))));
    });

    const blocks = Array.from(root.querySelectorAll<HTMLElement>(".rv, .pen"));
    const scenes = Array.from(root.querySelectorAll<HTMLElement>(".diagram"));
    const figs = Array.from(root.querySelectorAll<HTMLElement>(".fig")).filter((el) => NUM.test(el.textContent ?? ""));

    /* What is on screen now is shown at once, before anything is hidden. */
    const vh = window.innerHeight;
    const onScreen = (el: HTMLElement, top: number, bottom: number) => {
      const r = el.getBoundingClientRect();
      return r.top < vh * top && r.bottom > vh * bottom;
    };
    blocks.forEach((el) => onScreen(el, 0.94, 0) && el.classList.add("is-in"));
    scenes.forEach((el) => onScreen(el, 0.6, 0.3) && el.classList.add("is-in"));
    root.classList.add("v5-motion");

    /* Blocks: in as they cross into the screen, out once they have left it. */
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-in", e.isIntersecting)),
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocks.forEach((el) => io.observe(el));

    /* The diagram: in once a third of it shows, out only when it has gone. */
    const so = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.intersectionRatio >= 0.35) e.target.classList.add("is-in");
          else if (!e.isIntersecting) e.target.classList.remove("is-in");
        }),
      { threshold: [0, 0.35] },
    );
    scenes.forEach((el) => so.observe(el));

    /* Figures: count up each time they come into view. */
    const finals = new Map<HTMLElement, string>();
    const runs = new Map<HTMLElement, number>();
    const count = (el: HTMLElement) => {
      const text = finals.get(el)!;
      const [, n, rest] = text.match(NUM)!;
      const target = parseFloat(n);
      const places = n.includes(".") ? n.split(".")[1].length : 0;
      const dur = 1400;
      const t0 = performance.now();
      cancelAnimationFrame(runs.get(el) ?? 0);
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? (target * eased).toFixed(places) + rest : text;
        if (k < 1) runs.set(el, requestAnimationFrame(step));
      };
      runs.set(el, requestAnimationFrame(step));
    };
    const fo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          /* Under the loader: count once the hero has been revealed. */
          if (e.isIntersecting && root.classList.contains("v5-loading"))
            document.addEventListener("v5:intro", () => window.setTimeout(() => count(el), 1000), { once: true });
          else if (e.isIntersecting) count(el);
          else {
            cancelAnimationFrame(runs.get(el) ?? 0);
            el.textContent = finals.get(el)!;
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    figs.forEach((el) => {
      finals.set(el, el.textContent ?? "");
      fo.observe(el);
    });

    return () => {
      io.disconnect();
      so.disconnect();
      fo.disconnect();
      runs.forEach((id) => cancelAnimationFrame(id));
      figs.forEach((el) => {
        el.textContent = finals.get(el) ?? el.textContent;
      });
      auto.forEach((el) => el.classList.remove("rv", "rv--auto", "is-in"));
      root.classList.remove("v5-motion");
    };
  }, [path]);
  return null;
}
