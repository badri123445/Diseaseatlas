import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, Legend, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Microscope, Globe, Syringe, Pill, Bug, BookOpen, ArrowRight } from 'lucide-react';
import { PageHeader, Card, SectionTitle, SampleBanner, Skeleton, Chip } from '../components/ui';
import StatCard from '../components/visuals/StatCard';
import FlowChain from '../components/visuals/FlowChain';
import { getDashboardStats, getTimelineEvents, getOutbreaks, getCategoryDistribution, getEvolutionStages, getImpactChains } from '../services/dataService';
import { ERAS, eraOf } from '../lib/utils';
import { useChartTheme, SERIES } from '../hooks/useChartTheme';
import { useLoading } from '../hooks/useLoading';
import { useApp } from '../context/AppContext';

const ICONS = { diseases: Microscope, outbreaks: Globe, vaccines: Syringe, treatments: Pill, pathogens: Bug, research: BookOpen };
const TONES = { diseases: 'bg-brand/10 text-brand', outbreaks: 'bg-accent/10 text-accent', vaccines: 'bg-bio/10 text-bio', treatments: 'bg-brand/10 text-brand', pathogens: 'bg-accent/10 text-accent', research: 'bg-bio/10 text-bio' };

/** Approximate spans for the treatment evolution bars (years). Order, not magnitude. */
const SPANS = [[1600, 1799], [1800, 1927], [1928, 1979], [1796, 2026], [1990, 2026]];
const AXIS_MIN = 1600, AXIS_MAX = 2026;

export default function Dashboard() {
  const loading = useLoading(550);
  const ct = useChartTheme();
  const { settings } = useApp();
  const [chain, setChain] = useState('covid');
  const stats = getDashboardStats();
  const stages = getEvolutionStages();
  const chains = getImpactChains();
  const active = chains.find((c) => c.id === chain)!;

  const discoveryData = useMemo(() => ERAS.map((e) => {
    const evs = getTimelineEvents().filter((x) => eraOf(x.year).id === e.id);
    return { era: e.short, Discovery: evs.filter((x) => x.kind === 'Discovery').length, Treatment: evs.filter((x) => x.kind === 'Treatment').length, Vaccine: evs.filter((x) => x.kind === 'Vaccine').length, Biotechnology: evs.filter((x) => x.kind === 'Biotechnology').length };
  }), []);
  const outbreakData = useMemo(() => ERAS.map((e) => ({ era: e.short, Outbreaks: getOutbreaks().filter((o) => eraOf(o.startYear).id === e.id).length })), []);
  const cats = getCategoryDistribution();
  const total = cats.reduce((a, c) => a + c.value, 0);

  if (loading) {
    return (
      <div>
        <Skeleton className="mb-3 h-9 w-72" /><Skeleton className="mb-8 h-5 w-96 max-w-full" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36" />)}</div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3"><Skeleton className="h-80 lg:col-span-2" /><Skeleton className="h-80" /></div>
      </div>
    );
  }

  const axisProps = { tick: { fill: ct.axis, fontSize: 12 }, stroke: ct.grid, tickLine: false } as const;

  return (
    <div>
      <PageHeader title="Biomedical Research Overview" subtitle="Explore historical disease knowledge and the evolution of biotechnology."
        actions={<Link to="/diseases" className="btn-primary">Explore diseases <ArrowRight size={16} /></Link>} />
      {settings.showSampleBanners && <SampleBanner>Dashboard figures are sample values for demonstration. Charts that count dataset entries (discovery timeline, outbreaks) reflect the demo dataset only.</SampleBanner>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => <StatCard key={s.key} icon={ICONS[s.key]} tone={TONES[s.key]} label={s.label} value={s.value} trend={s.trend} note={s.note} />)}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Discovery Timeline" hint="Milestones in the demo dataset, grouped by era" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={discoveryData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid stroke={ct.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="era" {...axisProps} /><YAxis allowDecimals={false} {...axisProps} />
                <RTooltip contentStyle={ct.tooltip} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: ct.axis }} />
                <Line type="monotone" dataKey="Discovery" stroke={SERIES[0]} strokeWidth={2.4} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="Treatment" stroke={SERIES[1]} strokeWidth={2.4} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Vaccine" stroke={SERIES[2]} strokeWidth={2.4} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Biotechnology" stroke={SERIES[3]} strokeWidth={2.4} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Diseases by Category" hint="Sample catalogue distribution" />
          <div className="relative h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={cats} dataKey="value" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={3} stroke="none">
                  {cats.map((_, i) => <Cell key={i} fill={[SERIES[0], SERIES[3], SERIES[2], SERIES[1], '#F59E0B', SERIES[5]][i]} />)}
                </Pie>
                <RTooltip contentStyle={ct.tooltip} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div><p className="font-display text-2xl font-semibold tabular-nums">{total}</p><p className="text-xs text-muted">sample total</p></div>
            </div>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
            {cats.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2 text-muted"><i className="h-2.5 w-2.5 rounded-full" style={{ background: [SERIES[0], SERIES[3], SERIES[2], SERIES[1], '#F59E0B', SERIES[5]][i] }} />{c.name}<span className="ml-auto tabular-nums text-ink">{c.value}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle title="Historical Outbreaks" hint="Entries in the demo dataset by era of onset" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={outbreakData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid stroke={ct.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="era" {...axisProps} /><YAxis allowDecimals={false} {...axisProps} />
                <RTooltip contentStyle={ct.tooltip} cursor={{ fill: ct.grid, opacity: 0.4 }} />
                <Bar dataKey="Outbreaks" fill={ct.teal} radius={[8, 8, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-muted">Counts reflect curated entries, not the true number of outbreaks. Historical figures are estimates.</p>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Treatment Evolution" hint="When each approach emerged and how long it has been in use" />
          <div className="relative mt-2 space-y-3.5">
            {stages.map((s, i) => {
              const [a, b] = SPANS[i];
              const left = ((a - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;
              const width = ((b - a) / (AXIS_MAX - AXIS_MIN)) * 100;
              return (
                <div key={s.era}>
                  <div className="mb-1 flex items-baseline justify-between gap-3 text-sm"><span className="font-medium">{s.era}</span><span className="text-xs text-muted">{s.period}</span></div>
                  <div className="relative h-3 rounded-full bg-ink/5">
                    <div className="absolute h-3 rounded-full" style={{ left: `${left}%`, width: `${width}%`, background: `linear-gradient(90deg, ${SERIES[i % 4]}, ${SERIES[(i + 1) % 4]})` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted">{s.examples}</p>
                </div>
              );
            })}
            <div className="flex justify-between pt-1 text-[11px] text-muted"><span>1600</span><span>1800</span><span>1900</span><span>2026</span></div>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5 sm:p-6">
        <SectionTitle title="Biotechnology Impact" hint="How a disease connects to its pathogen, molecular target and interventions"
          right={<Link to="/biotechnology" className="hidden text-sm font-medium text-brand sm:block">Open biotechnology</Link>} />
        <div className="mb-5 flex flex-wrap gap-2">{chains.map((c) => <Chip key={c.id} active={chain === c.id} onClick={() => setChain(c.id)}>{c.label}</Chip>)}</div>
        <FlowChain nodes={active.nodes} />
      </Card>
    </div>
  );
}
