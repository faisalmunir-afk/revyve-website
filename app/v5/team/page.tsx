import type { Metadata } from "next";
import Link from "next/link";
import { TEAM } from "../../content/team";
import { META } from "../../content/site";
import Arrow from "../../v4/components/Arrow";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Founders from "../components/Founders";
import { FacetMark } from "../components/Facets";
import ReadNext from "../components/ReadNext";
import { v5 } from "../components/links";

export const metadata: Metadata = {
  title: META["/team/"].title,
  description: META["/team/"].description,
  robots: { index: false, follow: false },
};

/**
 * V5 Team. White hero; the team of five as cards in a scrolling row, with
 * the team's background logos; the hiring line in a dark block with its
 * link; read next.
 *
 * Every string comes from app/content/team.ts and site.ts, verbatim.
 */
export default function V5Team() {
  const { heading, lead, hiring, readNext } = TEAM;
  const work = readNext.links.find((l) => l.href === "/careers/");

  return (
    <Page current="/team/">
      <PageHero id="tm-title" title={heading} ital="The same four people.">
        <p className="lede">{lead}</p>
      </PageHero>

      <section className="section team" aria-label={heading}>
        <div className="wrap">
          <Founders full headingLevel={2} />
          <div className="block-dark hire rv">
            <FacetMark className="block-dark__mark" />
            <p className="statement">{hiring}</p>
            {work && (
              <Link href={v5(work.href)} className="tlink">
                {work.phrase}
                <Arrow />
              </Link>
            )}
          </div>
        </div>
      </section>

      <ReadNext lead={readNext.lead} links={readNext.links} />
    </Page>
  );
}
