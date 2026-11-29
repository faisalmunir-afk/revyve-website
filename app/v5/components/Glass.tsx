import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icons";

/**
 * Glass pictures for the hero's right side (always over the facet spill)
 * and for the dark sections. Every label is a phrase from the page's own
 * text, passed in by the page.
 */

/** Four glass tiles, 2 × 2, staggered, each a white line icon and a caps label (§6.3). */
export function Tiles({ items, label }: { items: { label: string; icon: IconName }[]; label: string }) {
  return (
    <ul className="tiles" aria-label={label}>
      {items.map((t, i) => (
        <li className="glass tile" key={t.label} style={{ ["--i" as string]: i }}>
          <Icon name={t.icon} className="tile__icon" />
          <span className="tile__label">{t.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** A glass panel: an optional caps label, then whatever the page puts in it. */
export function Panel({ label, icon, children, className }: { label?: string; icon?: IconName; children: ReactNode; className?: string }) {
  return (
    <div className={["glass panel", className].filter(Boolean).join(" ")}>
      {(label || icon) && (
        <p className="panel__label">
          {icon && <Icon name={icon} className="panel__ico" />}
          {label}
        </p>
      )}
      {children}
    </div>
  );
}

/** A list inside a panel: each row a small check (or ring) and its phrase. */
export function PanelList({ items, ring = false }: { items: readonly ReactNode[]; ring?: boolean }) {
  return (
    <ul className="plist">
      {items.map((t, i) => (
        <li className="plist__row" key={i}>
          <span className={ring ? "plist__ring" : "plist__dot"} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
