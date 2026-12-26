import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const bounds = [34.1, 31.45, 38.1, 36.55];
const source = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_land.geojson';
const sha256 = 'e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b';

function clipEdge(ring, axis, limit, direction) {
  if (!ring.length) return [];
  const result = [];
  let previous = ring.at(-1);
  let previousInside = direction * (previous[axis] - limit) >= 0;
  for (const point of ring) {
    const inside = direction * (point[axis] - limit) >= 0;
    if (inside !== previousInside) {
      const fraction = (limit - previous[axis]) / (point[axis] - previous[axis]);
      const intersection = previous.map((value, i) => value + fraction * (point[i] - value));
      intersection[axis] = limit;
      result.push(intersection);
    }
    if (inside) result.push(point);
    previous = point;
    previousInside = inside;
  }
  return result;
}

function clipRing(ring) {
  const [west, south, east, north] = bounds;
  const edges = [[0, west, 1], [0, east, -1], [1, south, 1], [1, north, -1]];
  const clipped = edges.reduce((points, edge) => clipEdge(points, ...edge), ring.slice(0, -1));
  const rounded = [];
  for (const point of clipped) {
    const [x, y] = point.map(value => Number(value.toFixed(4)));
    const previous = rounded.at(-1);
    if (!previous || previous[0] !== x || previous[1] !== y) rounded.push([x, y]);
  }
  return rounded.length >= 3 ? rounded : [];
}

const [input] = process.argv.slice(2);
if (!input) throw new Error('Usage: node scripts/prepare-trade-coast.mjs path/to/ne_50m_land.geojson');
const raw = await readFile(input);
if (createHash('sha256').update(raw).digest('hex') !== sha256) throw new Error('Unexpected Natural Earth source digest');

const land = [];
for (const { geometry } of JSON.parse(raw).features) {
  let polygons;
  if (geometry.type === 'Polygon') polygons = [geometry.coordinates];
  else if (geometry.type === 'MultiPolygon') polygons = geometry.coordinates;
  else throw new Error('Unsupported Natural Earth geometry: ' + geometry.type);
  for (const [exterior, ...holes] of polygons) {
    const clippedExterior = clipRing(exterior);
    if (clippedExterior.length) land.push([clippedExterior, ...holes.map(clipRing).filter(ring => ring.length)]);
  }
}
const target = new URL('../content/outside-trade-coast.json', import.meta.url);
await writeFile(target, JSON.stringify({ bounds, source, sha256, land }) + '\n', 'utf8');
