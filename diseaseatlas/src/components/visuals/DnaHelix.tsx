import { useMemo } from 'react';

/** Animated double helix drawn with SVG. Pure decoration; hidden from assistive tech. */
export default function DnaHelix({ className = '', height = 560, rungs = 26 }: { className?: string; height?: number; rungs?: number }) {
  const w = 220;
  const data = useMemo(() => {
    const pts = Array.from({ length: rungs }, (_, i) => {
      const t = (i / (rungs - 1)) * Math.PI * 3.2;
      const y = 14 + (i / (rungs - 1)) * (height - 28);
      const a = w / 2 + Math.sin(t) * 78;
      const b = w / 2 - Math.sin(t) * 78;
      const depth = Math.cos(t);
      return { y, a, b, depth, i };
    });
    const pathA = pts.map((p, i) => `${i ? 'L' : 'M'}${p.a.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const pathB = pts.map((p, i) => `${i ? 'L' : 'M'}${p.b.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    return { pts, pathA, pathB };
  }, [height, rungs]);

  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${height}`} className={className} fill="none">
      <defs>
        <linearGradient id="dnaA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(var(--brand))" /><stop offset="1" stopColor="rgb(var(--accent))" />
        </linearGradient>
        <linearGradient id="dnaB" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(var(--bio))" /><stop offset="1" stopColor="rgb(var(--accent))" />
        </linearGradient>
      </defs>
      {data.pts.map((p) => (
        <line key={p.i} x1={p.a} y1={p.y} x2={p.b} y2={p.y} stroke="rgb(var(--ink))" strokeOpacity=".28" strokeWidth="1.4"
          className="animate-rung" style={{ animationDelay: `${(p.i % 9) * 0.35}s` }} />
      ))}
      <path d={data.pathA} stroke="url(#dnaA)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity=".95" />
      <path d={data.pathB} stroke="url(#dnaB)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity=".95" />
      {data.pts.map((p) => (
        <g key={`n${p.i}`}>
          <circle cx={p.a} cy={p.y} r={4 + p.depth * 1.6} fill="rgb(var(--brand))" opacity={0.55 + p.depth * 0.4} />
          <circle cx={p.b} cy={p.y} r={4 - p.depth * 1.6} fill="rgb(var(--bio))" opacity={0.55 - p.depth * 0.4} />
        </g>
      ))}
    </svg>
  );
}
