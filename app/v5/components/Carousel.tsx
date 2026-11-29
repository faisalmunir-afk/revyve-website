"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A horizontal row that scrolls: native scrolling with snap points (touch,
 * trackpad and the keyboard all work), plus drag with a mouse, previous and
 * next buttons, and a progress bar that shows how much of the row is in
 * view and where.
 */
export default function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ start: true, end: false, size: 1, pos: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      setState({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft >= max - 2,
        size: Math.min(1, el.clientWidth / el.scrollWidth),
        pos: max > 0 ? el.scrollLeft / max : 0,
      });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);

    /* Drag with a mouse (touch already scrolls natively). */
    let down = false;
    let moved = false;
    let x0 = 0;
    let s0 = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      x0 = e.clientX;
      s0 = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        el.classList.add("is-dragging");
        el.setPointerCapture(e.pointerId);
      }
      if (moved) el.scrollLeft = s0 - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
    };
    /* A drag is not a click on whatever it started on. */
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  /* One card along, or to the end. */
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > ul > li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="carousel">
      <div ref={track} className="carousel__track" role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="carousel__bar">
        <span className="carousel__progress" aria-hidden="true">
          <span
            className="carousel__thumb"
            style={{ width: `${state.size * 100}%`, left: `${state.pos * (1 - state.size) * 100}%` }}
          />
        </span>
        <div className="carousel__btns">
          <button type="button" className="carousel__btn" onClick={() => go(-1)} disabled={state.start} aria-label="Previous">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16 10H5M9 5.5 4.5 10 9 14.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="carousel__btn" onClick={() => go(1)} disabled={state.end} aria-label="Next">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
