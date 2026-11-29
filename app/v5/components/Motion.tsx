"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Motion (§11). Blocks marked .rv fade up 24px as they enter; pen marks
 * (.pen) draw themselves. Both happen once.
 *
 * Without script, or with reduced motion, nothing is hidden: the page only
 * hides blocks once this has run and added .v5-motion, and it marks the
 * blocks already on screen first, so nothing on the first screen flickers.
 */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".v5");
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>(".rv, .pen"));
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("is-in");
    });
    root.classList.add("v5-motion");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("v5-motion");
    };
  }, [path]);
  return null;
}
