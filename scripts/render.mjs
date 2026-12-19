// Render the academic globe offline. Natural Earth coastlines, via world-atlas.
// The colour and point density are illustrative, not demographic measurements.
import sharp from 'sharp';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/land-50m.json' with { type: 'json' };

const size = 1800,
  R = 614,
  C = size / 2;
const camera = geoOrthographic().translate([C, C]).scale(R).rotate([-24, -31, 9]).precision(0.16);
const geo = geoPath(camera);
const coast = geo(feature(atlas, atlas.objects.land));
const svg = (d) =>
  Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1800">' + d + '</svg>');
const mask = await sharp(svg('<path fill="white" d="' + coast + '"/>'))
  .extractChannel('alpha')
  .raw()
  .toBuffer();
const grid = await sharp(
  svg(
    '<g fill="none" stroke="white"><path stroke-width="1.05" d="' +
      geo(geoGraticule10()) +
      '"/><path stroke-width="2" d="' +
      coast +
      '"/></g>',
  ),
)
  .extractChannel('alpha')
  .raw()
  .toBuffer();

const ink = new Float32Array(size * size * 3);
let seed = 966;
const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const normal = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.73;
const clip = (n) => Math.max(0, Math.min(1, n));
function light(x, y, s, l, c) {
  const r = Math.ceil(2.5 * s);
  for (let i = Math.max(0, Math.floor(x - r)); i < Math.min(size, x + r); i++)
    for (let j = Math.max(0, Math.floor(y - r)); j < Math.min(size, y + r); j++) {
      const a = l * Math.exp((-0.5 * ((x - i) ** 2 + (y - j) ** 2)) / (s * s));
      const k = (j * size + i) * 3;
      ink[k] += c[0] * a;
      ink[k + 1] += c[1] * a;
      ink[k + 2] += c[2] * a;
    }
}
const hot = [1.6, 0.48, 0.13],
  ice = [0.32, 0.62, 1.1];
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) {
    const u = (x - C) / R,
      v = (y - C) / R,
      d = Math.hypot(u, v),
      k = x + size * y;
    const west = clip((-u - v * 0.74) * 0.7 + 0.36);
    const east = clip((u + v * 0.62) * 1.12 - 0.16);
    const a = Math.abs(1 - d) * R;
    const rim = 0.04 + 1.38 * Math.pow(west, 4) + 1.05 * Math.pow(east, 6);
    const light =
      rim *
      (2.9 * Math.exp(-a / 2.1) +
        0.59 * Math.exp(-a / 13) +
        0.16 * Math.exp(-a / 50) +
        0.036 * Math.exp(-a / 86));
    const tint = east ** 2;
    const land = mask[k] / 255;
    const near = Math.sin(30 * d + 4 * Math.cos(9 * u) + v * 4) * Math.cos(23 * u - 5 * Math.sin(v * 7));
    const stripe = (0.84 + near * 0.36) * (0.14 + rnd() ** 3 * 3.8);
    const power =
      (1.5 + 0.6 * d + west * 1.3) * (1.16 + v * 0.18) * (0.4 + 0.6 * clip((0.68 - v) * 1.2));
    const landLight =
      d <= 1 ? (0.018 + land * (0.025 + 0.065 * stripe) + (grid[k] / 255) * 0.095) * power : 0;
    const shine = light * (0.91 + 0.15 * rnd());
    ink[k * 3] = landLight * 0.26 + shine * (0.26 + tint * 1.45);
    ink[k * 3 + 1] = landLight * 0.52 + shine * (0.61 - tint * 0.19);
    ink[k * 3 + 2] = landLight + shine * (1.13 - tint * 0.99);
  }
// Uneven flecks of light, etched dots following parallels, and a sparse particulate halo.
for (let n = 0; n < 132000; n++) {
  const theta = rnd() * Math.PI * 2,
    r = R * (rnd() < 0.2 ? 1 + 0.053 * normal() : Math.sqrt(rnd()));
  const x = C + Math.cos(theta) * r,
    y = C + Math.sin(theta) * r;
  const onLand = mask[Math.round(y) * size + Math.round(x)] > 0;
  if (!onLand && rnd() < 0.92) continue;
  const warm = Math.cos(theta) + 0.55 * Math.sin(theta);
  light(
    x,
    y,
    0.42 + rnd() ** 3 * 0.9,
    0.04 + rnd() ** 5 * 1.28,
    warm > 0.88 || rnd() < 0.07 ? hot : ice,
  );
}
for (let lat = -79; lat < 86; lat += 0.6) {
  for (let lon = -180; lon < 180; lon += 0.61 / Math.cos((lat * Math.PI) / 180)) {
    const [x, y] = camera([lon, lat]);
    const ll = camera.invert([x, y]);
    if (Math.abs(ll[1] - lat) > 0.01 || !mask[Math.round(y) * size + Math.round(x)]) continue;
    light(x, y, 0.83, 0.34 + rnd() * 0.12, ice);
  }
}
for (let n = 0; n < 800; n++) {
  const x = C + normal() * 261,
    y = C - 150 + normal() * 224;
  if (!mask[Math.round(y) * size + Math.round(x)]) continue;
  const pow = 0.18 + rnd() ** 3 * 0.65;
  for (let j = 0; j < 64; j++) {
    const u = x + normal() * 11,
      v = y + normal() * 8;
    if (mask[Math.round(v) * size + Math.round(u)])
      light(u, v, 0.55 + 0.63 * rnd(), pow * rnd() ** 1.6, hot);
  }
  light(x, y, 6, 0.12 * pow, hot);
  light(x, y, 14, 0.033 * pow, hot);
}
for (const [key, loc] of Object.entries({
  baku: [49.87, 40.41],
  istanbul: [28.98, 41.01],
  edinburgh: [-3.19, 55.95],
})) {
  const [x, y] = camera(loc);
  console.log(key, x / 18, y / 18);
  light(x, y, 6, 3.2, hot);
  light(x, y, 20, 0.9, hot);
  light(x, y, 63, 0.16, hot);
}
const data = Buffer.alloc(ink.length);
for (let i = 0; i < data.length; i++) data[i] = 255 * (1 - Math.exp(-ink[i])) ** 0.91;
const img = sharp(data, { raw: { width: size, height: size, channels: 3 } });
await img.clone().webp({ quality: 92 }).toFile('assets/figures/globe.webp');
await img.resize(960).webp({ quality: 90 }).toFile('assets/figures/globe-small.webp');
