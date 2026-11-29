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

