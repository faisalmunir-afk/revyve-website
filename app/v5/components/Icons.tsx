/**
 * Line icons on a 48 grid (§10): stroke 1.7, round caps and joins, no fills.
 * They take the current colour, so they are white on black and glass.
 */
const PATHS = {
  invoice: (
    <>
      <path d="M13 5h16l9 9v29H13z" />
      <path d="M29 5v9h9" />
      <path d="M19 22h13M19 28h13M19 34h8" />
    </>
  ),
  checklist: (
    <>
      <path d="M8 12.5l3 3 5.5-6M8 24.5l3 3 5.5-6M8 36.5l3 3 5.5-6" />
      <path d="M23 13h17M23 25h17M23 37h11" />
    </>
  ),
  bars: (
    <>
      <path d="M7 41h34" />
      <path d="M12 41V27M20 41V17M28 41V23M36 41V9" />
    </>
  ),
  people: (
    <>
      <circle cx="18" cy="16" r="6" />
      <path d="M7 39c0-7 5-12 11-12s11 5 11 12" />
      <circle cx="33" cy="18" r="4.5" />
      <path d="M31 27.5c5.5 0 10 4.5 10 11" />
    </>
  ),
  layers: (
    <>
      <path d="M24 7 41 16 24 25 7 16z" />
      <path d="M7 24l17 9 17-9M7 32l17 9 17-9" />
    </>
  ),
  database: (
    <>
      <ellipse cx="24" cy="11" rx="14" ry="5" />
      <path d="M10 11v26c0 2.8 6.3 5 14 5s14-2.2 14-5V11" />
      <path d="M10 24c0 2.8 6.3 5 14 5s14-2.2 14-5" />
    </>
  ),
  loop: (
    <>
      <path d="M39 20a15 15 0 0 0-27.5-4.5" />
      <path d="M10 9v7h7" />
      <path d="M9 28a15 15 0 0 0 27.5 4.5" />
      <path d="M38 39v-7h-7" />
    </>
  ),
  chip: (
    <>
      <rect x="13" y="13" width="22" height="22" rx="3" />
      <rect x="19" y="19" width="10" height="10" rx="1.5" />
      <path d="M19 6v7M29 6v7M19 35v7M29 35v7M6 19h7M6 29h7M35 19h7M35 29h7" />
    </>
  ),
  spark: (
    <>
      <path d="M24 6c1.5 9 4 12 13 13.5C28 21 25.5 24 24 33c-1.5-9-4-12-13-13.5C20 18 22.5 15 24 6z" />
      <path d="M37 32c.6 3.4 1.6 4.4 5 5-3.4.6-4.4 1.6-5 5-.6-3.4-1.6-4.4-5-5 3.4-.6 4.4-1.6 5-5z" />
    </>
  ),
  building: (
    <>
      <path d="M8 42V12l16-6v36M24 14l16 6v22" />
      <path d="M5 42h38M14 17v2M14 24v2M14 31v2M31 25v2M31 32v2" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 14v10l7 5" />
    </>
  ),
  shield: (
    <>
      <path d="M24 6l15 6v10c0 9.5-6.4 17-15 20-8.6-3-15-10.5-15-20V12z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  handshake: (
    <>
      <path d="M4 20l8-8 8 3 6-3 8 1 10 7" />
      <path d="M4 20l9 11 5 4c1.6 1.2 3.6.8 4.6-.8M44 20l-9 11-6 4c-1.6 1-3.6.6-4.6-.9" />
      <path d="M20 15l-4 7c-.9 1.8.4 3.8 2.4 3.6 2.2-.2 4.4-1.6 6.6-3.6l6 6" />
    </>
  ),
  document: (
    <>
      <path d="M12 6h17l9 9v27H12z" />
      <path d="M29 6v9h9" />
    </>
  ),
  target: (
    <>
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="10" />
      <circle cx="24" cy="24" r="3" />
    </>
  ),
  mail: (
    <>
      <rect x="6" y="11" width="36" height="26" rx="3" />
      <path d="M7 13l17 13 17-13" />
    </>
  ),
  queue: (
    <>
      <rect x="8" y="8" width="32" height="8" rx="2" />
      <rect x="8" y="20" width="32" height="8" rx="2" />
      <rect x="8" y="32" width="20" height="8" rx="2" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
