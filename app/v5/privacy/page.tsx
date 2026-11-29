import type { Metadata } from "next";
import { PRIVACY } from "../../content/team";
import { META } from "../../content/site";
import Linked from "../../(v3)/components/Linked";
import Page from "../components/Page";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: META["/privacy/"].title,
  description: META["/privacy/"].description,
  robots: { index: false, follow: false },
};

/** V5 Privacy: the heading and the one paragraph. Verbatim from app/content/team.ts. */
export default function V5Privacy() {
  const { heading, body, links } = PRIVACY;
  return (
    <Page current="/privacy/">
      <PageHero id="pv-title" title={heading} ital="handle data.">
        <p className="lede">
          <Linked text={body} links={links} className="tlink tlink--inline" />
        </p>
      </PageHero>
    </Page>
  );
}
