import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Bug, Users, Calendar, ArrowRight, SearchX } from 'lucide-react';
import { PageHeader, SelectField, Card, Badge, ConfidenceBadge, Drawer, EmptyState, Skeleton, Button, SectionTitle } from '../components/ui';
import WorldMap from '../components/visuals/WorldMap';
import { getOutbreaks, getOutbreak } from '../services/dataService';
import { PERIODS, eraOf, formatYear, cn } from '../lib/utils';
import { useLoading } from '../hooks/useLoading';
import type { Outbreak } from '../types';

const ALL = 'all';
const span = (o: Outbreak) => `${formatYear(o.startYear)}${o.endYear ? ` - ${formatYear(o.endYear)}` : ''}`;

export default function Outbreaks() {
  const [params, setParams] = useSearchParams();
  const loading = useLoading(500);
  const [period, setPeriod] = useState(ALL);
  const [disease, setDisease] = useState(ALL);
  const [region, setRegion] = useState(ALL);
  const [pathogen, setPathogen] = useState(ALL);
  const all = getOutbreaks();
  const openId = params.get('open') ?? undefined;
  const sel = getOutbreak(openId);
  const setOpen = (id?: string) => setParams(id ? { open: id } : {}, { replace: true });

  const list = useMemo(() => {
    const p = PERIODS.find((x) => x.id === period);
    return all.filter((o) => (!p || (o.startYear >= p.from && o.startYear <= p.to)) && (disease === ALL || o.disease === disease) && (region === ALL || o.region === region) && (pathogen === ALL || o.pathogen === pathogen)).sort((a, b) => a.startYear - b.startYear);
  }, [all, period, disease, region, pathogen]);
  const uniq = (f: (o: Outbreak) => string) => [...new Set(all.map(f))].sort();
  const reset = () => { setPeriod(ALL); setDisease(ALL); setRegion(ALL); setPathogen(ALL); };
  const minY = Math.min(...list.map((o) => o.startYear), 0), maxY = 2026;

  return (
    <div>
      <PageHeader title="Outbreak Explorer" subtitle="Where and when major outbreaks occurred. Uncertain historical figures are marked as estimates." />
      <div className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
        <SelectField label="Year" value={period} onChange={setPeriod} options={[{ value: ALL, label: 'All years' }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]} />
        <SelectField label="Disease" value={disease} onChange={setDisease} options={[{ value: ALL, label: 'All diseases' }, ...uniq((o) => o.disease).map((x) => ({ value: x, label: x }))]} />
        <SelectField label="Region" value={region} onChange={setRegion} options={[{ value: ALL, label: 'All regions' }, ...uniq((o) => o.region).map((x) => ({ value: x, label: x }))]} />
        <SelectField label="Pathogen" value={pathogen} onChange={setPathogen} options={[{ value: ALL, label: 'All pathogens' }, ...uniq((o) => o.pathogen).map((x) => ({ value: x, label: x }))]} />
      </div>

      {loading ? <Skeleton className="mt-6 h-96" /> : (
        <>
          <div className="mt-6"><WorldMap outbreaks={list} selectedId={openId} onSelect={setOpen} /></div>
          <p className="mt-2 text-xs text-muted">Stylised map for orientation only. Marker positions show a representative location for each event.</p>

          {list.length > 0 && (
            <Card className="mt-6 p-5">
              <SectionTitle title="Timeline" hint={`${list.length} outbreaks shown`} />
              <div className="relative h-14 overflow-x-auto thin-scroll">
                <div className="relative mx-3 mt-5 h-0.5 min-w-[560px] bg-line">
                  {list.map((o) => (
                    <button key={o.id} aria-label={`${o.name}, ${formatYear(o.startYear)}`} title={`${o.name} (${formatYear(o.startYear)})`} onClick={() => setOpen(o.id)}
                      className={cn('absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface transition hover:scale-125', o.confidence === 'Documented' ? 'bg-brand' : 'bg-amber-500', openId === o.id && 'ring-4 ring-brand/25')}
                      style={{ left: `${((o.startYear - minY) / (maxY - minY)) * 100}%` }} />
                  ))}
                  <span className="absolute -bottom-6 left-0 text-[11px] text-muted">{formatYear(minY)}</span>
                  <span className="absolute -bottom-6 right-0 text-[11px] text-muted">{maxY}</span>
                </div>
              </div>
            </Card>
          )}

          <div className="mt-6">
            {list.length === 0 ? (
              <EmptyState icon={SearchX} title="No outbreaks match" text="Adjust or clear the filters to see more events." action={<Button variant="brand" onClick={reset}>Clear filters</Button>} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((o) => (
                  <Card key={o.id} hover onClick={() => setOpen(o.id)} className="p-5">
                    <div className="flex items-start justify-between gap-2"><Badge tone="brand">{eraOf(o.startYear).short}</Badge><ConfidenceBadge level={o.confidence} /></div>
                    <h3 className="mt-3 text-base font-semibold">{o.name}</h3>
                    <p className="mt-1 text-sm text-muted">{span(o)}</p>
                    <dl className="mt-3 space-y-1.5 text-sm">
                      <div className="flex gap-2"><Bug size={15} className="mt-0.5 shrink-0 text-accent" /><dd>{o.disease}: {o.pathogen}</dd></div>
                      <div className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-accent" /><dd>{o.regions.length} {o.regions.length === 1 ? 'region' : 'regions'} affected</dd></div>
                    </dl>
                    <p className="mt-3 line-clamp-2 text-sm text-muted">{o.significance}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <Drawer open={!!sel} onClose={() => setOpen()} title="Outbreak details">
        {sel && (
          <div className="space-y-5">
            <div><ConfidenceBadge level={sel.confidence} /><h2 className="mt-3 text-2xl font-semibold">{sel.name}</h2></div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-ink/[.04] p-3"><dt className="flex items-center gap-1.5 text-xs text-muted"><Calendar size={13} />Year</dt><dd className="mt-1 font-medium">{span(sel)}</dd></div>
              <div className="rounded-xl bg-ink/[.04] p-3"><dt className="flex items-center gap-1.5 text-xs text-muted"><Users size={13} />Regions affected</dt><dd className="mt-1 font-medium">{sel.regions.length}</dd></div>
              <div className="rounded-xl bg-ink/[.04] p-3"><dt className="text-xs text-muted">Disease</dt><dd className="mt-1 font-medium">{sel.disease}</dd></div>
              <div className="rounded-xl bg-ink/[.04] p-3"><dt className="text-xs text-muted">Cause / pathogen</dt><dd className="mt-1 font-medium">{sel.pathogen}</dd></div>
            </dl>
            <div><h4 className="text-sm font-semibold">Regions</h4><div className="mt-2 flex flex-wrap gap-1.5">{sel.regions.map((r) => <Badge key={r}>{r}</Badge>)}</div></div>
            <div><h4 className="text-sm font-semibold">Scale</h4><p className="mt-1 text-sm text-muted">{sel.scale}</p>{sel.confidence !== 'Documented' && <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">This figure is an estimate or requires verification.</p>}</div>
            <div><h4 className="text-sm font-semibold">Historical significance</h4><p className="mt-1 text-sm text-muted">{sel.significance}</p></div>
            <div><h4 className="text-sm font-semibold">Source</h4><p className="mt-1 text-sm text-muted">{sel.source}</p></div>
            {sel.diseaseId && <Link to={`/diseases/${sel.diseaseId}`} className="btn-brand w-full">Open disease record <ArrowRight size={16} /></Link>}
          </div>
        )}
      </Drawer>
    </div>
  );
}
