import type { Metadata } from "next";
import { STRATEGY } from "../../../content/insights";
import { META } from "../../../content/site";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: META["/insights/our-strategy/"].title,
  description: META["/insights/our-strategy/"].description,
  robots: { index: false, follow: false },
};

export default function V5OurStrategy() {
  return <Article article={STRATEGY} />;
}
