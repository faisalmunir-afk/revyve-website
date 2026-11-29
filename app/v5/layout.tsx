import type { Metadata } from "next";
import { META } from "../content/site";
import Motion from "./components/Motion";
import BackToTop from "../v4/components/BackToTop";
import "./styles.css";
import "./pages.css";

export const metadata: Metadata = {
  title: META["/"].title,
  description: META["/"].description,
  /* A design preview: kept out of search until it replaces the home page. */
  robots: { index: false, follow: false },
};

/**
 * V5: the website in the language of the Pre-seed Deck v53
 * (md/REVYVE-WEB-DESIGN-SYSTEM.md). Editorial: Newsreader headlines,
 * Manrope figures, white and violet-black sections in turn, flat violet
 * only where it means something, glass only on black over the brand's
 * facets. Built beside V4 so the two can be compared; everything is scoped
 * under .v5.
 */
export default function V5Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="v5">
      {children}
      <Motion />
      <BackToTop />
    </div>
  );
}
