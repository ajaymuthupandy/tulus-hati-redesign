/**
 * A palm frond drawn in code: slim blades (the same shape as the logo's leaves)
 * set along a curved stem, longest in the middle and drooping toward the tip.
 * The stem starts at the bottom-left of the 400×400 box.
 */
type Pt = [number, number];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function quad(p0: Pt, p1: Pt, p2: Pt, t: number): Pt {
  return [lerp(lerp(p0[0], p1[0], t), lerp(p1[0], p2[0], t), t), lerp(lerp(p0[1], p1[1], t), lerp(p1[1], p2[1], t), t)];
}
function tangent(p0: Pt, p1: Pt, p2: Pt, t: number): Pt {
  const x = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const y = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  const l = Math.hypot(x, y) || 1;
  return [x / l, y / l];
}
const rot = ([x, y]: Pt, a: number): Pt => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const f = (n: number) => n.toFixed(1);

function blades(leaflets: number, reach: number) {
  const p0: Pt = [16, 392];
  const p1: Pt = [70, 150];
  const p2: Pt = [380, 70];
  const paths: string[] = [];
  for (let i = 0; i < leaflets; i++) {
    const t = 0.1 + (i / (leaflets - 1)) * 0.86;
    const p = quad(p0, p1, p2, t);
    const tan = tangent(p0, p1, p2, t);
    const len = reach * Math.pow(Math.sin(Math.PI * Math.min(t * 1.1, 1)), 0.7) * (1 - 0.35 * t) + 16;
    for (const side of [-1, 1]) {
      const spread = (62 - 30 * t) * (Math.PI / 180) * side;
      const dir = rot(tan, spread);
      const end: Pt = [p[0] + dir[0] * len, p[1] + dir[1] * len + len * 0.22 * t];
      const mid: Pt = [(p[0] + end[0]) / 2, (p[1] + end[1]) / 2];
      const n: Pt = [-dir[1], dir[0]];
      const w = len * 0.085;
      paths.push(
        `M${f(p[0])} ${f(p[1])}Q${f(mid[0] + n[0] * w)} ${f(mid[1] + n[1] * w)} ${f(end[0])} ${f(end[1])}Q${f(mid[0] - n[0] * w * 0.6)} ${f(mid[1] - n[1] * w * 0.6)} ${f(p[0])} ${f(p[1])}Z`,
      );
    }
  }
  return { paths, stem: `M${p0[0]} ${p0[1]}Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}` };
}

export default function Frond({
  className = "",
  leaflets = 20,
  reach = 130,
  tone = "#4a5e3e",
}: {
  className?: string;
  leaflets?: number;
  reach?: number;
  tone?: string;
}) {
  const { paths, stem } = blades(leaflets, reach);
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={className} fill={tone}>
      <path d={stem} fill="none" stroke={tone} strokeWidth="3.5" strokeLinecap="round" />
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
