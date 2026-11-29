import type { Metadata } from "next";
import { ESSAY } from "../../../content/insights";
import { META } from "../../../content/site";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: META["/insights/why-we-buy-businesses/"].title,
  description: META["/insights/why-we-buy-businesses/"].description,
  robots: { index: false, follow: false },
};

export default function V5WhyWeBuy() {
  return <Article article={ESSAY} />;
}
