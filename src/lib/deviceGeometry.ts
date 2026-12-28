// Snoresis cihazının basitleştirilmiş 3B modeli (mm) ve SVG'ye izdüşümü.
// Oranlar gerçek kasadan alınmıştır: bilek ünitesi 62 × 36 × 17 mm, 20 mm kayış, kabloyla bağlı parmak yuvası.
// Eksenler: x = kolun boyu (el yönü +), y = bileğin eni (izleyici tarafı -), z = yukarı.

type Vec = readonly [number, number, number];

/** Işık değeri `tone` (-1..1) ürün rengini açar ya da koyulaştırır. */
export interface Facet {
  d: string;
  tone: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const AZ = rad(38);
const EL = rad(33);

const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (v: Vec): Vec => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};

const VIEW: Vec = [Math.sin(AZ) * Math.cos(EL), -Math.cos(AZ) * Math.cos(EL), Math.sin(EL)];
const RIGHT: Vec = [Math.cos(AZ), Math.sin(AZ), 0];
const UP: Vec = [-Math.sin(AZ) * Math.sin(EL), Math.cos(AZ) * Math.sin(EL), Math.cos(EL)];
const LIGHT = unit([-0.25, -0.6, 1]);

const SCALE = 1.85;
const ORIGIN = [76, 72] as const;

export const project = (p: Vec) =>
  [+(ORIGIN[0] + dot(p, RIGHT) * SCALE).toFixed(1), +(ORIGIN[1] - dot(p, UP) * SCALE).toFixed(1)] as const;

export const path = (pts: Vec[], close = true) => `M${pts.map((p) => project(p).join(' ')).join('L')}${close ? 'Z' : ''}`;

/** x-y düzlemindeki (z yüksekliğinde) çizimleri yüzeye yatıran SVG matrisi. */
export const planeMatrix = (z: number, cx = 0, cy = 0, base: Vec = [0, 0, 0]) => {
  const o = project([base[0] + cx, base[1] + cy, base[2] + z]);
  const k = SCALE;
  return `matrix(${[RIGHT[0] * k, -UP[0] * k, -RIGHT[1] * k, UP[1] * k, ...o].map((n) => +n.toFixed(3)).join(' ')})`;
};

const tone = (normal: Vec) => {
  const lambert = Math.max(0, dot(unit(normal), LIGHT));
  return +(-0.5 + lambert * 0.72).toFixed(3);
};

/** Köşeleri yuvarlatılmış dikdörtgenin noktaları ve dışa bakan normalleri. */
const outline = (hx: number, hy: number, r: number, steps = 7) => {
  const out: { x: number; y: number; nx: number; ny: number }[] = [];
  const corners = [
    [hx - r, hy - r, 0],
    [-hx + r, hy - r, 90],
    [-hx + r, -hy + r, 180],
    [hx - r, -hy + r, 270],
  ];
  for (const [cx, cy, start] of corners)
    for (let i = 0; i <= steps; i++) {
      const a = rad(start + (90 * i) / steps);
      out.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) });
    }
  return out;
};

interface Box {
  at: Vec;
  hx: number;
  hy: number;
  h: number;
  r: number;
  bevel: number;
}

/** Üst kenarı pahlı kutu: görünen yan yüzeyler ve üst yüz. */
const box = ({ at: [ox, oy, oz], hx, hy, h, r, bevel }: Box) => {
  const outer = outline(hx, hy, r);
  const inner = outline(hx - bevel, hy - bevel, r - bevel);
  const at = (p: { x: number; y: number }, z: number): Vec => [ox + p.x, oy + p.y, oz + z];
  const facets: Facet[] = [];
  outer.forEach((p, i) => {
    const j = (i + 1) % outer.length;
    const q = outer[j];
    const n: Vec = [p.nx + q.nx, p.ny + q.ny, 0];
    if (dot(n, VIEW) > 0) facets.push({ d: path([at(p, 0), at(q, 0), at(q, h - bevel), at(p, h - bevel)]), tone: tone(n) });
    const nb: Vec = [n[0], n[1], Math.hypot(n[0], n[1])];
    facets.push({ d: path([at(p, h - bevel), at(q, h - bevel), at(inner[j], h), at(inner[i], h)]), tone: tone(nb) + 0.12 });
  });
  return { facets, top: path(inner.map((p) => at(p, h))) };
};

/** y-z düzleminde kıvrılan, x yönünde eni olan bant (kayış). Arkadaki iç yüzey önce çizilir. */
const band = (profile: (t: number) => { y: number; z: number }, at: Vec, half: number, thick: number, closed: boolean, n: number) => {
  const pts = Array.from({ length: n + 1 }, (_, i) => profile(i / n));
  const normals = pts.map((_, i) => {
    const a = pts[i === 0 ? (closed ? n - 1 : 0) : i - 1];
    const b = pts[i === n ? (closed ? 1 : n) : i + 1];
    const l = Math.hypot(b.y - a.y, b.z - a.z);
    return { y: (b.z - a.z) / l, z: -(b.y - a.y) / l };
  });
  const p = (i: number, x: number, off: number): Vec => [
    at[0] + x,
    at[1] + pts[i].y + normals[i].y * off,
    at[2] + pts[i].z + normals[i].z * off,
  ];
  const inside: Facet[] = [];
  const outside: Facet[] = [];
  const edge: Facet[] = [];
  for (let i = 0; i < n; i++) {
    const nm: Vec = [0, normals[i].y + normals[i + 1].y, normals[i].z + normals[i + 1].z];
    if (dot(nm, VIEW) > 0)
      outside.push({ d: path([p(i, -half, thick), p(i + 1, -half, thick), p(i + 1, half, thick), p(i, half, thick)]), tone: tone(nm) });
    else
      inside.push({ d: path([p(i, -half, 0), p(i + 1, -half, 0), p(i + 1, half, 0), p(i, half, 0)]), tone: tone([0, -nm[1], -nm[2]]) - 0.18 });
    edge.push({ d: path([p(i, half, 0), p(i + 1, half, 0), p(i + 1, half, thick), p(i, half, thick)]), tone: tone([1, 0, 0]) + 0.16 });
  }
  return { inside, outside, edge };
};

const signedPow = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;

// --- Bilek ünitesi ---
export const BODY_H = 15;
export const body = box({ at: [0, 0, 0], hx: 31, hy: 18, h: BODY_H, r: 7, bevel: 1.8 });
export const strap = band(
  (t) => {
    const a = t * 2 * Math.PI;
    return { y: 27 * signedPow(Math.cos(a), 0.8), z: -20 + 21.5 * signedPow(Math.sin(a), 0.8) };
  },
  [0, 0, 0],
  10,
  2.2,
  true,
  72,
);

// --- Parmak modülü ---
export const FINGER_AT: Vec = [70, 30, -43];
export const FINGER_H = 9;
export const finger = box({ at: FINGER_AT, hx: 17, hy: 13, h: FINGER_H, r: 5, bevel: 1.4 });
export const fingerStrap = band(
  (t) => {
    const a = t * Math.PI;
    return { y: 10.5 * signedPow(Math.cos(a), 0.8), z: FINGER_H - 1 + 14 * Math.sin(a) ** 0.8 };
  },
  [FINGER_AT[0] - 4, FINGER_AT[1], FINGER_AT[2]],
  7.5,
  1.6,
  false,
  32,
);
/** Parmağın yattığı oluğun uç yüzdeki kesiti */
export const fingerNotch = path(
  Array.from({ length: 15 }, (_, i): Vec => {
    const a = Math.PI + (Math.PI * i) / 14;
    return [FINGER_AT[0] + 17, FINGER_AT[1] + 8 * Math.cos(a), FINGER_AT[2] + FINGER_H - 0.4 + 4.6 * Math.sin(a)];
  }),
);

// --- Kablo: el tarafındaki uç yüzden parmak modülüne ---
export const CABLE_START: Vec = [31, -4, 6];
const cablePoints: Vec[] = [CABLE_START, [60, -4, 10], [30, 24, -40], [FINGER_AT[0] - 16, FINGER_AT[1], FINGER_AT[2] + 5]];
export const cable = (() => {
  const [a, b, c, d] = cablePoints.map((p) => project(p).join(' '));
  return `M${a}C${b} ${c} ${d}`;
})();
export const GROUND = { body: project([0, 0, -43]), finger: project([FINGER_AT[0], FINGER_AT[1], FINGER_AT[2]]) };
