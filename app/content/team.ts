/**
 * Revyve — /team/ and /privacy/, transcribed verbatim from
 * revyveholdings.com. (Insights, which was Press, is in insights.ts.)
 *
 * Every string is Revyve's own wording, character for character. The Team
 * page uses curly apostrophes (Pakistan’s, specialty’s), kept as the site
 * has them.
 */

type Linked = { phrase: string; href: string };

export const TEAM = {
  eyebrow: "Team",
  heading: "Operators, engineers and physicians. The same four people.",
  lead: "We are four founders, all with money in the first business. Two of us practiced medicine. Two of us have built and run companies. All of us sit with the billing team.",
  founders: [
    {
      name: "Talal Gondal",
      role: "Founder and CEO. Product and technology.",
      body: "Leads product and built the first agent workflows himself: the claim-status checks, the work queues, the evidence log. Previously founded TAG, Pakistan’s first digital bank (YC S21), and worked in venture at Lunar Ventures and Edison and in senior roles at Amazon.",
    },
    {
      name: "Ali Afzal",
      role: "Co-founder and COO. Billing operations and integration.",
      body: "Runs billing operations from St. Louis, the handover from each seller, and every integration. Spent three years inside U.S. billing companies before Revyve; early operator at TAG.",
    },
    {
      name: "Ali Subat, MD",
      role: "Co-founder. Sales and physician partnerships.",
      body: "Board-certified anesthesiologist, trained at the Icahn School of Medicine at Mount Sinai. Runs sales and physician partnerships: the practices we win directly and the referral channels that bring them.",
    },
    {
      name: "Sai Devana, MD",
      role: "Co-founder. Onboarding, customer success and specialty requirements.",
      body: "Orthopedic surgeon. Runs practice onboarding and customer success, and defines what each specialty’s workflow needs from the agents.",
    },
  ],
  /** Under the four cards. Added by the client, November 2026. */
  hiring: "We are hiring engineers to build reusable production workflows with the billing team.",
  readNext: {
    lead: "Read next: ",
    text: "Work with us; the first deployment results; our thesis.",
    links: [
      { phrase: "Work with us", href: "/careers/" },
      { phrase: "the first deployment results", href: "/revyve-ai/first-deployment/" },
      { phrase: "our thesis", href: "/insights/our-thesis/" },
    ] as Linked[],
  },
} as const;

/**
 * The five members of the team, as the client sent them (November 2026),
 * in the order the client set them. Used by V5.
 *
 *  - `tag`, `title` and `short`: the card copy, verbatim from the client's
 *    card design (home page).
 *  - `role` and `body`: the full copy for the Team page. Talal Gondal's and
 *    Alexander Lukianchuk's are verbatim from the client's message of
 *    29 November 2026 (Talal's "Co- Founder" closed up to "Co-founder").
 *    Ali Afzal's, Ali Subat's and Sai Devana's are the existing copy above:
 *    the message gave Ali Subat and Sai Devana each other's roles, so theirs
 *    are kept until the client confirms.
 */
export const TEAM_MEMBERS: {
  name: string;
  tag: string;
  title: string;
  short: string;
  role: string;
  body: string;
  photo: string;
}[] = [
  {
    name: "Talal Gondal",
    tag: "Lead",
    title: "Talal Gondal, CEO",
    short: "YC S21 founder. Ex-AWS, Lunar Ventures and Edison. Leads product, acquisitions and capital.",
    role: "Co-founder and CEO. Acquisitions and Product.",
    body: "Leads strategy, product, acquisitions and capital. Previously founded TAG, Pakistan’s first digital bank (YC S21), and worked in venture at Lunar Ventures and Edison and in senior management role at Amazon.",
    photo: "talal",
  },
  {
    name: "Alexander Lukianchuk",
    tag: "Engineer",
    title: "Alexander Lukianchuk, CTO",
    short: "Former CTO at TAG with Talal. Tech lead for N26’s U.S. launch. Leads engineering at Revyve.",
    role: "CTO. Engineering and agent systems.",
    body: "Runs engineering for the agents and the systems behind them. Has spent his career building software that moves money: tech lead on N26's US launch, AVP in quant FX trading at Deutsche Bank, low latency trading at FxPro. Cofounder and CTO of TAG.",
    photo: "alexander",
  },
  {
    name: "Ali Afzal",
    tag: "Operate",
    title: "Ali Afzal, COO",
    short: "Three years in U.S. billing operations. Runs the 31-person team.",
    role: "Co-founder and COO. Billing operations and integration.",
    body: "Runs billing operations from St. Louis, the handover from each seller, and every integration. Spent three years inside U.S. billing companies before Revyve; early operator at TAG.",
    photo: "ali-afzal",
  },
  {
    name: "Ali Subat, MD",
    tag: "Sell",
    title: "Ali Subat, MD, CRO",
    short: "Anesthesiologist, trained at Mount Sinai. Leads physician sales.",
    role: "Co-founder. Sales and physician partnerships.",
    body: "Board-certified anesthesiologist, trained at the Icahn School of Medicine at Mount Sinai. Runs sales and physician partnerships: the practices we win directly and the referral channels that bring them.",
    photo: "ali-subat",
  },
  {
    name: "Sai Devana, MD",
    tag: "Onboard",
    title: "Sai Devana, MD, CXO",
    short: "Orthopedic surgeon. Leads onboarding and specialty workflows.",
    role: "Co-founder. Onboarding, customer success and specialty requirements.",
    body: "Orthopedic surgeon. Runs practice onboarding and customer success, and defines what each specialty’s workflow needs from the agents.",
    photo: "sai-devana",
  },
];

export const PRIVACY = {
  eyebrow: "Privacy",
  heading: "How we handle data.",
  body: "Our privacy policy will be published here before launch. Patient data is handled only under the agreements that govern it, and we do not train general-purpose models on it. Questions in the meantime go to hello@revyveholdings.com.",
  links: [{ phrase: "hello@revyveholdings.com", href: "mailto:hello@revyveholdings.com" }] as Linked[],
} as const;
