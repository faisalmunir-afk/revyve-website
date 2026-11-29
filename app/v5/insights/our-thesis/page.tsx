import type { Metadata } from "next";
import { THESIS } from "../../../content/insights";
import { META } from "../../../content/site";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: META["/insights/our-thesis/"].title,
  description: META["/insights/our-thesis/"].description,
  robots: { index: false, follow: false },
};

export default function V5OurThesis() {
  return <Article article={THESIS} />;
}
