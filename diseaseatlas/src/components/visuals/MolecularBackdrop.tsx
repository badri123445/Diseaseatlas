/** Layered scientific backdrop: dot grid, molecule graphs, floating cells and a faint data trace. */
function Hex({ x, y, s = 26, o = 0.3 }: { x: number; y: number; s?: number; o?: number }) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(x + s * Math.cos(a)).toFixed(1)},${(y + s * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill="none" stroke="rgb(var(--brand))" strokeOpacity={o} strokeWidth="1.4" />;
}

export default function MolecularBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_65%_40%,black,transparent_70%)]" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />

      <svg className="absolute left-[4%] top-[58%] hidden w-72 md:block" viewBox="0 0 300 200" fill="none">
        <Hex x={60} y={60} /><Hex x={106} y={86} o={0.2} /><Hex x={60} y={112} o={0.15} />
        <g stroke="rgb(var(--accent))" strokeOpacity=".45" strokeWidth="1.6">
          <line x1="150" y1="40" x2="196" y2="70" /><line x1="196" y1="70" x2="242" y2="48" /><line x1="196" y1="70" x2="196" y2="122" /><line x1="196" y1="122" x2="150" y2="150" />
        </g>
        {[[150, 40], [196, 70], [242, 48], [196, 122], [150, 150]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={i === 1 ? 7 : 5} fill="rgb(var(--accent))" fillOpacity=".55" />)}
      </svg>

      <div className="absolute right-[34%] top-[14%] hidden h-14 w-14 animate-float rounded-full border border-bio/40 bg-bio/10 lg:block">
        <div className="absolute left-3 top-3 h-4 w-4 rounded-full bg-bio/35" />
      </div>
      <div className="absolute right-[26%] top-[62%] hidden h-9 w-9 animate-float rounded-full border border-brand/40 bg-brand/10 [animation-delay:-3s] lg:block" />
      <div className="absolute left-[44%] top-[8%] hidden h-6 w-6 animate-float rounded-full border border-accent/50 bg-accent/10 [animation-delay:-5s] lg:block" />

      <svg className="absolute bottom-6 left-0 w-full opacity-60" viewBox="0 0 1200 90" preserveAspectRatio="none" fill="none">
        <path d="M0 60 C 80 20, 140 80, 220 48 S 360 10, 440 44 S 600 86, 690 40 S 860 6, 940 50 S 1100 76, 1200 30" stroke="rgb(var(--accent))" strokeOpacity=".35" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
