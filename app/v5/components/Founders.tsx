import { TEAM_MEMBERS } from "../../content/team";
import { TEAM_BACKGROUND, TEAM_BACKGROUND_HEADING } from "../../content/site";
import Carousel from "./Carousel";

/**
 * The team: five cards in a row that scrolls. Each card is a portrait in
 * black and white, its tag on a chip, the name and title, and a short bio.
 * On hover the card turns violet-black, the portrait eases closer and
 * cross-fades to the original colour photograph (put in the same frame as
 * the black-and-white one, so only the colour changes). As the row scrolls
 * in, each portrait is revealed up through its mask.
 *
 * `full` (the Team page) shows each member's role and full bio; otherwise
 * the card copy. Verbatim from TEAM_MEMBERS in team.ts. Then the team's
 * background as one row of greyscale logos.
 */
export default function Founders({ full = false, headingLevel = 3 }: { full?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <Carousel label="The team">
        <ul className="members">
          {TEAM_MEMBERS.map((m, i) => (
            <li className="member rv" key={m.name} style={{ ["--i" as string]: i }}>
              <article className="member__card">
                <div className="member__media">
                  <img
                    className="member__img"
                    src={`/team/v5/portrait-${m.photo}.jpg`}
                    alt={`Portrait of ${m.name}`}
                    width={640}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <img
                    className="member__img member__img--colour"
                    src={`/team/v5/portrait-${m.photo}-colour.jpg`}
                    alt=""
                    width={640}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <span className="member__tag">{m.tag}</span>
                </div>
                <div className="member__body">
                  <H className="member__name">{m.title}</H>
                  {full && <p className="member__role">{m.role}</p>}
                  <p className="member__bio">{full ? m.body : m.short}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Carousel>
      <div className="logos rv">
        <p className="logos__head caps">{TEAM_BACKGROUND_HEADING}</p>
        <ul className="logos__row">
          {TEAM_BACKGROUND.map((l) => (
            <li key={l.src} className={l.solid ? "logos__logo logos__logo--solid" : "logos__logo"}>
              <img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
