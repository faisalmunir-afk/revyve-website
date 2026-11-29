"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV } from "../../content/site";
import { v5 } from "./links";

/**
 * The header (§13): the dark wordmark left, the routes in Manrope 600, a
 * black "Contact" pill right. Sticky on white; a 1px rule appears under it
 * once the page has moved. On a narrow screen the links fold into a native
 * <details> menu, so it works without script.
 */
export default function Header({ current }: { current?: string }) {
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const on = () => setMoved(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={moved ? "hd is-moved" : "hd"}>
      <div className="wrap hd__in">
        <Link href="/v5/" className="hd__brand" aria-label="Revyve, home">
          <img src="/brand/revyve-wordmark-dark.png" alt="" width={480} height={94} />
        </Link>

        <nav className="hd__nav" aria-label="Main">
          {NAV.filter((l) => l.href !== "/contact/").map((l) => (
            <Link key={l.href} href={v5(l.href)} className="hd__link" aria-current={l.href === current ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href={v5("/contact/")} className="btn btn--sm hd__cta" aria-current={current === "/contact/" ? "page" : undefined}>
          Contact
        </Link>

        <details className="hd__menu">
          <summary className="hd__toggle">Menu</summary>
          <div className="hd__sheet">
            {NAV.map((l) => (
              <Link key={l.href} href={v5(l.href)} className="hd__sheetLink" aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
