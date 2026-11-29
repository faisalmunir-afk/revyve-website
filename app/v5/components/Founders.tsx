import { TEAM } from "../../content/team";
import { TEAM_BACKGROUND, TEAM_BACKGROUND_HEADING } from "../../content/site";

const PORTRAITS: Record<string, string> = {
  "Talal Gondal": "/team/v5/portrait-talal.jpg",
  "Ali Afzal": "/team/v5/portrait-ali-afzal.jpg",
  "Ali Subat, MD": "/team/v5/portrait-ali-subat.jpg",
  "Sai Devana, MD": "/team/v5/portrait-sai-devana.jpg",
};

/**
 * The four founders (§13): columns divided by hairlines under a black rule,
 * each with the deck's treated portrait, the role in violet caps, the name,
 * and the bio under a hairline. Then the team's background as one row of
 * greyscale logos under a hairline. Verbatim from team.ts and site.ts.
 */
export default function Founders({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <ul className="founders">
        {TEAM.founders.map((f, i) => (
          <li className="founder rv" key={f.name} style={{ ["--i" as string]: i }}>
            <img className="founder__img" src={PORTRAITS[f.name]} alt={`Portrait of ${f.name}`} width={640} height={600} loading="lazy" decoding="async" />
            <p className="founder__role">{f.role}</p>
            <H className="founder__name">{f.name}</H>
            <p className="founder__bio">{f.body}</p>
          </li>
        ))}
      </ul>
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
