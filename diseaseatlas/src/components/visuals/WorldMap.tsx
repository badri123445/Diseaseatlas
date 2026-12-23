import { useMemo } from 'react';
import type { Outbreak } from '../../types';
import { cn } from '../../lib/utils';

/** Simplified continent outlines in [lon, lat]. A stylised, dependency-free map (not a cartographic reference). */
const LAND: number[][][] = [
  [[-168, 66], [-130, 70], [-95, 72], [-65, 62], [-55, 50], [-70, 42], [-81, 31], [-80, 25], [-90, 29], [-97, 22], [-87, 21], [-83, 10], [-78, 8], [-92, 15], [-105, 20], [-117, 32], [-124, 40], [-125, 49], [-140, 60]],
  [[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-60, 82], [-70, 76]],
  [[-78, 8], [-60, 10], [-50, 0], [-35, -6], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -54], [-74, -50], [-73, -38], [-71, -18], [-81, -6], [-80, 2]],
  [[-10, 36], [-9, 43], [-2, 48], [-5, 50], [5, 54], [10, 58], [5, 62], [15, 70], [30, 71], [40, 66], [40, 55], [30, 46], [28, 41], [22, 37], [12, 38], [5, 43], [-5, 36]],
  [[-17, 21], [-10, 35], [10, 37], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [40, -15], [35, -25], [20, -35], [12, -18], [9, -1], [9, 4], [-8, 4], [-17, 14]],
  [[28, 41], [36, 36], [50, 30], [57, 25], [67, 25], [73, 18], [78, 8], [80, 15], [88, 22], [92, 20], [98, 10], [104, 1], [108, 10], [108, 21], [122, 30], [122, 40], [130, 42], [142, 50], [165, 60], [180, 68], [140, 72], [100, 77], [60, 70], [40, 66], [40, 55]],
  [[35, 28], [43, 13], [52, 16], [58, 22], [56, 26], [50, 30], [40, 36], [36, 33]],
  [[114, -22], [130, -12], [142, -11], [153, -26], [146, -39], [135, -35], [115, -34]],
];
const W = 1000, H = 500;
const px = (lon: number) => ((lon + 180) / 360) * W;
const py = (lat: number) => ((90 - lat) / 180) * H;

export default function WorldMap({ outbreaks, selectedId, onSelect }: { outbreaks: Outbreak[]; selectedId?: string; onSelect: (id: string) => void }) {
  const land = useMemo(() => LAND.map((poly) => poly.map(([lo, la]) => `${px(lo).toFixed(1)},${py(la).toFixed(1)}`).join(' ')), []);
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Stylised world map showing outbreak locations">
        <defs>
          <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="rgb(var(--accent))" fillOpacity=".55" /></pattern>
        </defs>
        {[-60, -30, 0, 30, 60].map((la) => <line key={la} x1="0" x2={W} y1={py(la)} y2={py(la)} stroke="rgb(var(--ink))" strokeOpacity=".06" />)}
        {[-120, -60, 0, 60, 120].map((lo) => <line key={lo} y1="0" y2={H} x1={px(lo)} x2={px(lo)} stroke="rgb(var(--ink))" strokeOpacity=".06" />)}
        {land.map((p, i) => <polygon key={i} points={p} fill="url(#dots)" stroke="rgb(var(--accent))" strokeOpacity=".35" strokeWidth="1" strokeLinejoin="round" />)}
        {outbreaks.map((o) => {
          const sel = o.id === selectedId;
          return (
            <g key={o.id} transform={`translate(${px(o.lon)} ${py(o.lat)})`} className="cursor-pointer" onClick={() => onSelect(o.id)} tabIndex={0} role="button" aria-label={`${o.name}, ${o.startYear}`}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(o.id)}>
              <circle r={sel ? 20 : 13} fill="rgb(var(--brand))" fillOpacity={sel ? 0.18 : 0.12} className={cn(sel && 'animate-pulse')} />
              <circle r={sel ? 7 : 5} fill={o.confidence === 'Documented' ? 'rgb(var(--brand))' : '#F59E0B'} stroke="rgb(var(--surface))" strokeWidth="2" />
              <title>{o.name} ({o.startYear < 0 ? `${Math.abs(o.startYear)} BCE` : o.startYear})</title>
            </g>
          );
        })}
      </svg>
      <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-lg bg-surface/85 px-3 py-1.5 text-[11px] text-muted backdrop-blur">
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-brand" />Documented</span>
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-500" />Estimate / requires verification</span>
      </div>
    </div>
  );
}
