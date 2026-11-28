import { useMemo } from "react";

function blob(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  const n = 72;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k =
      1 +
      0.12 * Math.sin(3 * a + seed) +
      0.08 * Math.sin(5 * a + seed * 1.7) +
      0.05 * Math.cos(7 * a + seed * 0.6);
    const x = cx + Math.cos(a) * r * k * 1.35;
    const y = cy + Math.sin(a) * r * k;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ") + "Z";
}

/** Декоративные горизонтали рельефа */
export default function Topo({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  const paths = useMemo(() => {
    const res: string[] = [];
    for (let i = 1; i <= 16; i++) res.push(blob(300, 260, i * 24, 1.2 + i * 0.07));
    for (let i = 1; i <= 8; i++) res.push(blob(780, 520, i * 22, 3.1 + i * 0.09));
    return res;
  }, []);
  return (
    <svg className={className} viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={stroke} strokeWidth={1} />
      ))}
    </svg>
  );
}
