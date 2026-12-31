// Renders the joinery, paint and daylight textures used by the interface.
// The window at the upper left lights the room. Picture lamps light the frames from above.
// Run: npm run materials
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const output = 'assets/materials';
await mkdir(output, { recursive: true });

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hash(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smooth(0, 1, x - ix);
  const fy = smooth(0, 1, y - iy);
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), fx),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), fx),
    fy
  );
}
const fbm = (x, y, octaves = 4) => {
  let sum = 0;
  let weight = 0.5;
  for (let i = 0; i < octaves; i++) {
    sum += noise(x * 2 ** i + i * 17, y * 2 ** i - i * 11) * weight;
    weight /= 2;
  }
  return sum / (1 - weight * 2);
};

const unit = (...v) => v.map((n) => n / Math.hypot(...v));
const sun = unit(-0.52, -0.62, 0.72);
const lamp = unit(0, -0.74, 0.68);
function shade(slope, side, light = sun) {
  // side: 0 top, 1 right, 2 bottom, 3 left. slope is dh/dd moving inwards.
  const inward = [
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 0],
  ][side];
  const n = [-slope * inward[0], -slope * inward[1], 1];
  const l = Math.hypot(...n);
  const dot = (n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / l;
  const half = [light[0], light[1], light[2] + 1];
  const hl = Math.hypot(...half);
  const spec = (n[0] * half[0] + n[1] * half[1] + n[2] * half[2]) / l / hl;
  return { diffuse: clamp(dot), specular: clamp(spec) };
}
function nearestSide(x, y, w, h) {
  const d = [y, w - 1 - x, h - 1 - y, x];
  const side = d.indexOf(Math.min(...d));
  const sorted = [...d].sort((a, b) => a - b);
  return { side, depth: d[side], mitre: sorted[1] - sorted[0] };
}
async function write(name, width, height, pixel, options = {}, format = 'webp') {
  const data = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const p = pixel(x, y);
      for (let c = 0; c < 4; c++) data[(y * width + x) * 4 + c] = clamp(Math.round(p[c]), 0, 255);
    }
  const info = await sharp(data, { raw: { width, height, channels: 4 } })
    [format]({ effort: 6, ...options })
    .toFile(`${output}/${name}.${format}`);
  console.log(name, width + 'x' + height, info.size, 'bytes');
}

// Picture frame: walnut scoop moulding with a worn brass slip at the sight edge.
const FRAME = 60;
const profile = (d) => {
  const t = d / FRAME;
  if (t < 0.14) return Math.sqrt(1 - (1 - t / 0.14) ** 2) * 15;
  if (t < 0.24) return 15;
  if (t < 0.3) return 15 - smooth(0.24, 0.3, t) * 3;
  if (t < 0.74) return 12 - Math.sin(((t - 0.3) / 0.44) * (Math.PI / 2)) * 9;
  if (t < 0.8) return 3 + Math.sin(((t - 0.74) / 0.06) * Math.PI) * 1.8;
  if (t < 0.93) return 3 + Math.sin(((t - 0.8) / 0.13) * Math.PI) * 4;
  return 3 - ((t - 0.93) / 0.07) * 3;
};
function frame(width, height) {
  return (x, y) => {
    const { side, depth, mitre } = nearestSide(x, y, width, height);
    if (depth >= FRAME) return [0, 0, 0, 0];
    const slope = (profile(depth + 0.7) - profile(depth - 0.7 < 0 ? 0 : depth - 0.7)) / 1.4;
    const { diffuse, specular } = shade(slope, side, lamp);
    const t = depth / FRAME;
    // The lamp hangs over the middle of the top rail, so light thins towards the lower corners.
    const reach = 1.22 - Math.hypot((x / width - 0.5) * 0.9, (y / height) * 0.62) * 0.92;
    const along = side % 2 === 0 ? x : y;
    const seed = side * 41.7;
    if (t >= 0.8 && t < 0.93) {
      const wear = fbm(along / 46 + seed, depth / 5, 3);
      const tone = (0.3 + diffuse * 0.86 + specular ** 14 * 0.75) * reach;
      const rubbed = smooth(0.52, 0.72, wear) * 0.3;
      return [
        mix(170, 112, rubbed) * tone,
        mix(139, 74, rubbed) * tone,
        mix(88, 46, rubbed) * tone,
        255,
      ];
    }
    const drift = fbm(along / 210 + seed, depth / 60, 3) * 26;
    const figure = fbm(along / 150 + seed, (depth + drift) / 4.2, 4);
    const pores = noise(along / 26 + seed, (depth + drift) * 0.9);
    const grain = clamp(figure * 1.25 - 0.12 - smooth(0.7, 0.95, pores) * 0.22);
    const tone = (0.2 + diffuse * 0.98 - (t >= 0.74 && t < 0.8 ? 0.16 : 0)) * reach;
    const polish = specular ** 26 * 88 * reach;
    const joint = mitre < 1.1 ? 0.62 : 1;
    return [
      (mix(48, 116, grain) * tone + polish) * joint,
      (mix(29, 73, grain) * tone + polish * 0.86) * joint,
      (mix(19, 45, grain) * tone + polish * 0.68) * joint,
      255,
    ];
  };
}
await write('frame', 760, 560, frame(760, 560), { quality: 74, alphaQuality: 60 });

// The pool a picture lamp throws on the wall around its frame: a line of light held away from
// the plaster and turned down onto the picture. Brightness falls with distance and angle.
const POOL = 480;
const poolLight = (px, py) => {
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const dx = px - (-0.1 + (i / 8) * 0.2);
    const dz = 0.24;
    const r = Math.hypot(dx, py, dz);
    const aim = Math.max(0, (py * 0.78 + dz * 0.62) / r);
    sum += (dz / r) * aim ** 1.3 * (1 / (r * r));
  }
  return sum / 9;
};
await write(
  'pool',
  POOL,
  POOL,
  (x, y) => {
    const u = x / POOL - 0.5;
    const v = y / POOL;
    const edge = smooth(0.5, 0.14, Math.abs(u)) * smooth(0, 0.2, v) * smooth(1, 0.42, v);
    const level = (1 - Math.exp(-poolLight(u, v - 0.17) * 0.2)) * edge;
    // A little grain in the falloff keeps it from breaking into bands.
    return [212, 186, 122, level * 205 + (hash(x, y) - 0.5) * Math.min(7, level * 60)];
  },
  { quality: 70 },
  'avif'
);

// Painted panel moulding, stored as light and shade so any wall colour shows through.
const PANEL = 36;
const ogee = (d) => {
  const t = d / PANEL;
  if (t < 0.1) return 0;
  if (t < 0.34) return Math.sin(((t - 0.1) / 0.24) * Math.PI) * 5.5;
  if (t < 0.72) return -smooth(0.34, 0.72, t) * 6.5;
  if (t < 0.84) return -6.5;
  return -6.5 + smooth(0.84, 1, t) * 4;
};
await write(
  'panel',
  PANEL * 2 + 8,
  PANEL * 2 + 8,
  (x, y) => {
    const { side, depth } = nearestSide(x, y, PANEL * 2 + 8, PANEL * 2 + 8);
    if (depth >= PANEL) return [0, 0, 0, 0];
    const slope = (ogee(depth + 0.6) - ogee(Math.max(0, depth - 0.6))) / 1.2;
    const flat = shade(0, side).diffuse;
    const delta = shade(slope, side).diffuse - flat;
    return delta > 0 ? [255, 246, 220, delta * 120] : [4, 9, 6, -delta * 250];
  },
  { lossless: true }
);

// Eggshell paint: a neutral grey tile for soft-light blending. It keeps the broad
// gradients from banding and stays below the threshold of a visible pattern.
const TILE = 160;
await write(
  'paint',
  TILE,
  TILE,
  (x, y) => {
    const u = x / TILE;
    const v = y / TILE;
    const brush = (a, b) => fbm(a / 1.3 + 400, b / 9 + 400, 2);
    const wrapped = mix(
      mix(brush(x, y), brush(x - TILE, y), u),
      mix(brush(x, y - TILE), brush(x - TILE, y - TILE), u),
      v
    );
    const value = 128 + (wrapped - 0.5) * 20 + (hash(x, y) - 0.5) * 20;
    return [value, value, value, 255];
  },
  { quality: 44, chromaSubsampling: '4:2:0' },
  'avif'
);

// Daylight through a six-over-six sash, thrown across the wall at an angle. The colour is
// chosen for color-dodge, which multiplies the paint beneath it as real light would.
const W = 640;
const H = 400;
await write(
  'daylight',
  W,
  H,
  (px, py) => {
    const x = px / W;
    const y = py / H;
    // Undo the projection: light rakes down to the right and spreads as it travels.
    const v = (y - 0.04 - x * 0.3) / (0.56 + x * 0.14);
    const u = (x - 0.05 - y * 0.05) / 0.84;
    const blur = 0.012 + x * 0.026;
    const inside =
      smooth(-blur, blur, u) *
      smooth(-blur, blur, 1 - u) *
      smooth(-blur * 1.4, blur * 1.4, v) *
      smooth(-blur * 1.4, blur * 1.4, 1 - v);
    if (inside <= 0) return [153, 121, 114, 0];
    const bar = (position, count, half) => {
      const s = position * count;
      const nearest = Math.abs(s - Math.round(s)) / count;
      return Math.round(s) === 0 || Math.round(s) === count
        ? 1
        : smooth(half - blur * 0.5, half + blur * 1.1, nearest);
    };
    const meeting = smooth(0.012, 0.012 + blur * 1.6, Math.abs(v - 0.5));
    const bars = bar(u, 3, 0.006) * bar(v, 4, 0.008) * mix(0.25, 1, meeting);
    const pane = hash(Math.floor(u * 3) + 9, Math.floor(v * 4) + 3);
    const glass = 0.8 + (fbm(u * 5 + pane * 9, v * 9 + pane * 5, 3) - 0.5) * 0.55 + pane * 0.12;
    const falloff = mix(1, 0.46, smooth(0, 1, x));
    return [153, 121, 114, inside * bars * glass * falloff * 255];
  },
  { quality: 62 },
  'avif'
);
