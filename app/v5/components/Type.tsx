/**
 * Small typographic pieces shared by every V5 section.
 */

/** A headline with its closing phrase in italic (§2.5): once per headline. */
export function Ital({ text, from }: { text: string; from: string }) {
  const at = text.lastIndexOf(from);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em>{text.slice(at, at + from.length)}</em>
      {text.slice(at + from.length)}
    </>
  );
}

/**
 * A headline with its closing phrase in italic, and optionally one phrase
 * kept on a single line (so "followed up." never breaks after "followed").
 * The words are unchanged; only spans are added.
 */
export function Headline({ text, ital, keep }: { text: string; ital?: string; keep?: string }) {
  const at = keep ? text.indexOf(keep) : -1;
  if (!keep || at < 0) return ital ? <Ital text={text} from={ital} /> : <>{text}</>;
  const before = text.slice(0, at);
  const after = text.slice(at + keep.length);
  const part = (t: string) => (ital && t.includes(ital) ? <Ital text={t} from={ital} /> : t);
  return (
    <>
      {part(before)}
      <span className="nobr">{part(keep)}</span>
      {part(after)}
    </>
  );
}

/**
 * A phrase lifted from inside a sentence ("the first deployment results"),
 * shown on its own as a label: its first letter capitalised, so every label
 * on the site starts the same way. The copy itself is unchanged.
 */
export const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
