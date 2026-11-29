import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

/** The frame of every V5 page: skip link, header, main, footer. */
export default function Page({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
