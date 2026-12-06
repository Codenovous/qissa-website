/**
 * Mughal cusped (multifoil) pointed arch as an SVG path string.
 * w, h: box size. lobes: scallops per side. open: leave the bottom open (for strokes).
 */
export function archPath(w: number, h: number, lobes = 5, open = true): string {
  const cx = w * 0.92;
  const r = cx;
  const apexAngle = Math.acos((w / 2 - cx) / r);
  const raw: [number, number][] = [];
  for (let i = 0; i <= lobes; i++) {
    const a = Math.PI - (Math.PI - apexAngle) * (i / lobes);
    raw.push([cx + r * Math.cos(a), -r * Math.sin(a)]);
  }
  const shift = -raw[raw.length - 1][1]; // move apex to y = 0
  const P = raw.map(([x, y]) => [x, y + shift] as [number, number]);
  const spring = shift;
  const f = (n: number) => n.toFixed(2);
  let d = `M0,${f(h)} L0,${f(spring)}`;
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1];
    const [x1, y1] = P[i];
    const rr = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    d += ` A${f(rr)},${f(rr)} 0 0 1 ${f(x1)},${f(y1)}`;
  }
  for (let i = P.length - 1; i > 0; i--) {
    const [x0, y0] = P[i];
    const [x1, y1] = P[i - 1];
    const rr = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    d += ` A${f(rr)},${f(rr)} 0 0 1 ${f(w - x1)},${f(y1)}`;
  }
  d += ` L${f(w)},${f(h)}`;
  if (!open) d += " Z";
  return d;
}
