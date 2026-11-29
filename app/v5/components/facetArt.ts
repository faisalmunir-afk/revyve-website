/**
 * The brand's facet artwork, generated (REVYVE-WEB-DESIGN-SYSTEM.md, §7).
 *
 * Both generators are seeded, so every composition is identical on every
 * load and in the static export. They return plain polygon data; Facets.tsx
 * draws it as an inline SVG on the server.
 *
 *  - facetSpill: the light hero's spill (§7.2), a port of the deck's code
 *    with the check band's points made adjustable, so the same recipe can
 *    fit the web hero's box rather than the deck's 16:9 slide.
 *  - facetCheck: the dark sections' faceted check (§7.1): a triangle
 *    lattice where only the triangles along a check-shaped band are filled.
 */

export type Pt = [number, number];
export type Poly = { points: string; fill?: string; stroke?: string };
export type FacetArt = { W: number; H: number; polys: Poly[] };

/** The faceted V in the logo, light to dark. Never recoloured. */
export const LOGO = ["#c681fb", "#b46ffb", "#8441ed", "#6a26e2", "#521bc0", "#3f0e9e", "#2f0b87", "#1f056b"];

const seeded = (seed: number) => {
  let t = seed;
  return () => (t = (t * 9301 + 49297) % 233280) / 233280;
};

const segDist = (px: number, py: number, [ax, ay]: Pt, [bx, by]: Pt) => {
  const dx = bx - ax;
  const dy = by - ay;
  const k = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + k * dx), py - (ay + k * dy));
};

/**
 * Edges to end on whole triangles: a triangle with any corner beyond one is
 * left out, so the field finishes in a zigzag rather than a straight cut.
 * Leave a side unset where the artwork bleeds off the screen.
 */
export type Trim = { x0?: number; y0?: number; x1?: number; y1?: number };

/** Walk the triangle lattice: one callback per triangle, with its centroid. */
function lattice(W: number, H: number, s: number, each: (pts: string, gx: number, gy: number) => void, trim: Trim = {}) {
  const h = (s * Math.sqrt(3)) / 2;
  for (let r = -1; r < H / h + 2; r++)
    for (let c = -2; c < W / (s / 2) + 3; c++) {
      const x0 = (c * s) / 2;
      const y0 = r * h;
      const up = (((r + c) % 2) + 2) % 2 === 0;
      const tri: Pt[] = up
        ? [[x0, y0 + h], [x0 + s / 2, y0], [x0 + s, y0 + h]]
        : [[x0, y0], [x0 + s, y0], [x0 + s / 2, y0 + h]];
      if (
        tri.some(
          ([x, y]) =>
            (trim.x0 !== undefined && x < trim.x0 - 0.5) ||
            (trim.x1 !== undefined && x > trim.x1 + 0.5) ||
            (trim.y0 !== undefined && y < trim.y0 - 0.5) ||
            (trim.y1 !== undefined && y > trim.y1 + 0.5),
        )
      )
        continue;
      const gx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
      const gy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      each(tri.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "), gx, gy);
    }
}

type SpillOpts = {
  W: number;
  H: number;
  s: number;
  seed: number;
  /** Where the jagged left edge of the dark zone sits (it drifts ±50). */
  baseX: number;
  /** Text to keep clear: nothing left of x between y0 and y1. */
  textBox: { x: number; y0: number; y1: number };
  /** The dense zone behind the glass tiles. */
  core: { x0: number; x1: number; y0: number; y1: number };
  /** The check band: start, vertex, end. */
  check: [Pt, Pt, Pt];
  /** Band half-width. */
  band?: number;
  /** Rows where loose triangles may only spill a little way (the text's height). */
  near?: { y0: number; y1: number };
  trim?: Trim;
};

export function facetSpill(o: SpillOpts): FacetArt {
  const { W, H, s, baseX, textBox, core, check } = o;
  const band = o.band ?? 100;
  const near = o.near ?? { y0: 230, y1: 700 };
  const rnd = seeded(o.seed);
  const pick = <T,>(arr: T[], w: number[]) => {
    let r = rnd() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < arr.length; i++) if ((r -= w[i]) < 0) return arr[i];
    return arr[0];
  };
  const [p0, pv, p1] = check;
  const polys: Poly[] = [];

  lattice(W, H, s, (points, gx, gy) => {
    const bx = baseX + 50 * Math.sin(gy / 150 + 1.3);
    const vd = Math.min(segDist(gx, gy, p0, pv), segDist(gx, gy, pv, p1));
    let fill: string | null = null;
    let stroke: string | null = null;
    if (vd < band && gx > bx - 40) fill = LOGO[Math.max(0, Math.min(7, Math.floor((gy / H) * 6 + rnd() * 2.6 - 1.2)))];
    else if (gx > core.x0 && gx < core.x1 && gy > core.y0 && gy < core.y1)
      fill = pick(["#0b0814", "#120a2a", "#1a0f3d", "#1f056b", "#2f0b87"], [62, 18, 10, 6, 4]);
    else if (gx > bx) {
      const k = pick(["none", "grey", "dark", "violet"], [34, 44, 12, 10]);
      if (k === "grey") fill = pick(["#efedf3", "#e6e3ec", "#dbd8e2"], [1, 1, 1]);
      if (k === "dark") fill = pick(["#0b0814", "#1a0f3d"], [1, 1]);
      if (k === "violet") fill = LOGO[Math.floor(rnd() * 6)];
    } else if (!(gy > textBox.y0 && gy < textBox.y1 && gx < textBox.x)) {
      const reach = gy > near.y0 && gy < near.y1 ? 150 : 520;
      const d = bx - gx;
      if (d < reach) {
        const p = 0.5 * Math.pow(1 - d / reach, 1.6);
        if (rnd() < p) fill = pick([...LOGO, "#0b0814", "#efedf3", "#e3e0ea"], [3, 4, 5, 5, 4, 3, 2, 2, 5, 16, 14]);
        else if (rnd() < p * 0.35) stroke = "rgba(100,32,212,0.28)";
      }
    }
    if (fill) polys.push({ points, fill });
    else if (stroke) polys.push({ points, stroke });
  }, o.trim);
  return { W, H, polys };
}

type CheckOpts = {
  W: number;
  H: number;
  /** Triangle side, 108–136 in the deck. */
  s: number;
  seed: number;
  /** The check: start of the short stroke, the vertex, end of the long stroke. */
  check: [Pt, Pt, Pt];
  /** Band half-width. */
  band: number;
  /** Optional dark field (a rectangle) so glass over it has colour behind it. */
  field?: { x0: number; x1: number; y0: number; y1: number; density: number };
  /** Areas left empty, e.g. where text sits. */
  clear?: { x0: number; x1: number; y0: number; y1: number }[];
  trim?: Trim;
};

export function facetCheck(o: CheckOpts): FacetArt {
  const { W, H, s, check, band, field, clear = [] } = o;
  const rnd = seeded(o.seed);
  const [p0, pv, p1] = check;
  const polys: Poly[] = [];
  /* The band's colour runs light at its top to dark at its bottom. */
  const top = Math.min(p0[1], pv[1], p1[1]);
  const bottom = Math.max(p0[1], pv[1], p1[1]);

  lattice(W, H, s, (points, gx, gy) => {
    if (clear.some((c) => gx > c.x0 && gx < c.x1 && gy > c.y0 && gy < c.y1)) return;
    const vd = Math.min(segDist(gx, gy, p0, pv), segDist(gx, gy, pv, p1));
    const r = rnd();
    if (vd < band) {
      const k = (gy - top) / Math.max(1, bottom - top);
      polys.push({ points, fill: LOGO[Math.max(0, Math.min(7, Math.floor(k * 6 + r * 2.4 - 0.6)))] });
    } else if (vd < band + s * 0.75) {
      if (r < 0.3) polys.push({ points, fill: "#21174a" });
    } else if (field && gx > field.x0 && gx < field.x1 && gy > field.y0 && gy < field.y1 && r < field.density) {
      polys.push({ points, fill: r < field.density * 0.55 ? "#120a2a" : r < field.density * 0.85 ? "#1a0f3d" : "#21174a" });
    } else if (r > 0.94) {
      polys.push({ points, stroke: "rgba(255,255,255,0.10)" });
    }
  }, o.trim);
  return { W, H, polys };
}

/**
 * The hero spill used on every page with a glass picture beside the
 * headline (§7.2): wide for desktop, narrow behind the picture on a phone.
 * Drawn at 1:1 in CSS pixels (styles.css, .hero__spill): the wide box starts
 * 220px left of the picture and is 1000px tall, centred on it, so x = 220 is
 * the picture's left edge and the dense core sits behind it. Nothing is
 * drawn left of x = 190, so it never reaches the headline. Each page passes
 * its own seed, so no two pages share a composition.
 */
export function heroSpills(seed: number, page = false): { wide: FacetArt; narrow: FacetArt } {
  /* Inner heroes are shorter than the home: the field ends nearer the
     picture, with a sparse row above and below the core so its edges break
     up into whole triangles rather than a straight line. */
  const trim: Trim = page ? { y0: 90, y1: 860 } : { y0: 0, y1: 980 };
  const core = page ? { y0: 190, y1: 760 } : { y0: 175, y1: 800 };
  return {
    wide: facetSpill({
      W: 1600,
      H: 1000,
      s: 108,
      seed,
      baseX: 245,
      textBox: { x: 190, y0: 0, y1: 1000 },
      core: { x0: 230, x1: 1600, ...core },
      check: [[270, 300], [470, 700], [1660, 20]],
      near: { y0: 0, y1: 1000 },
      trim,
    }),
    narrow: facetSpill({
      W: 900,
      H: 820,
      s: 96,
      seed: seed + 5,
      baseX: 40,
      textBox: { x: -1, y0: 0, y1: 0 },
      core: { x0: 90, x1: 900, y0: 70, y1: 760 },
      check: [[120, 280], [360, 620], [940, 20]],
      near: { y0: 0, y1: 0 },
    }),
  };
}
