import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, Check, X, GitCompare } from 'lucide-react';
import { PageHeader, SelectField, Card, Badge, StatusBadge, EmptyState, Button } from '../components/ui';
import { getDiseases, getDisease, getOutbreaksForDisease } from '../services/dataService';
import { formatYear } from '../lib/utils';
import type { Disease } from '../types';

const Yes = ({ ok, children }: { ok: boolean; children: string }) => <span className={ok ? 'inline-flex items-center gap-1.5 text-bio' : 'inline-flex items-center gap-1.5 text-muted'}>{ok ? <Check size={15} /> : <X size={15} />}{children}</span>;

const ROWS: { label: string; render: (d: Disease) => ReactNode }[] = [
  { label: 'Category', render: (d) => <Badge tone="brand">{d.category}</Badge> },
  { label: 'Cause', render: (d) => d.cause },
  { label: 'Pathogen', render: (d) => d.pathogen },
  { label: 'Transmission', render: (d) => d.transmission },
  { label: 'Historical records', render: (d) => d.firstRecord },
  { label: 'Major outbreaks', render: (d) => { const o = getOutbreaksForDisease(d.id); return o.length ? o.map((x) => `${x.name} (${formatYear(x.startYear)})`).join('; ') : 'None in demo dataset'; } },
  { label: 'Treatment', render: (d) => <div className="space-y-1.5"><Yes ok={d.hasTreatment}>{d.hasTreatment ? 'Available' : 'No specific treatment'}</Yes><p className="text-muted">{d.treatmentSummary}</p></div> },
  { label: 'Vaccine', render: (d) => <div className="space-y-1.5"><Yes ok={d.hasVaccine}>{d.hasVaccine ? 'Available' : 'None'}</Yes><p className="text-muted">{d.vaccine.availability}</p></div> },
  { label: 'Biotechnology research', render: (d) => <ul className="list-disc space-y-1 pl-4">{d.biotech.slice(0, 2).map((b) => <li key={b}>{b}</li>)}</ul> },
  { label: 'Current status', render: (d) => <div className="space-y-1.5"><StatusBadge status={d.status} /><p className="text-muted">{d.statusNote}</p></div> },
];
import type { ReactNode } from 'react';

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const all = getDiseases();
  const a = getDisease(params.get('a') ?? undefined), b = getDisease(params.get('b') ?? undefined);
  const set = (k: 'a' | 'b', v: string) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }); };
  const opts = useMemo(() => [{ value: '', label: 'Select a disease' }, ...all.map((d) => ({ value: d.id, label: d.name }))], [all]);
  const swap = () => { const n = new URLSearchParams(); if (b) n.set('a', b.id); if (a) n.set('b', a.id); setParams(n, { replace: true }); };

  return (
    <div>
      <PageHeader title="Compare Diseases" subtitle="Place two diseases side by side across biology, history and interventions." />
      <Card className="grid items-end gap-3 p-4 sm:grid-cols-[1fr_auto_1fr] sm:p-5">
        <SelectField label="Disease A" value={a?.id ?? ''} onChange={(v) => set('a', v)} options={opts} />
        <Button aria-label="Swap diseases" onClick={swap} className="!px-3 sm:mb-0"><ArrowLeftRight size={16} /></Button>
        <SelectField label="Disease B" value={b?.id ?? ''} onChange={(v) => set('b', v)} options={opts} />
      </Card>

      {!a || !b ? (
        <div className="mt-6"><EmptyState icon={GitCompare} title="Choose two diseases" text="Select Disease A and Disease B to see a side-by-side comparison." action={<Button variant="brand" onClick={() => setParams({ a: 'measles', b: 'malaria' })}>Try measles vs malaria</Button>} /></div>
      ) : a.id === b.id ? (
        <div className="mt-6"><EmptyState title="Pick two different diseases" text="Disease A and Disease B are the same record." /></div>
      ) : (
        <>
          <div className="mt-6 hidden grid-cols-[180px_1fr_1fr] gap-4 md:grid">
            <div />
            {[a, b].map((d) => <Link key={d.id} to={`/diseases/${d.id}`} className="card card-hover p-4"><p className="font-display text-xl font-semibold">{d.name}</p><p className="text-xs text-muted">Open full record</p></Link>)}
          </div>
          <div className="mt-4 space-y-3">
            {ROWS.map((r) => (
              <div key={r.label} className="card grid gap-3 p-4 text-sm md:grid-cols-[180px_1fr_1fr] md:gap-4">
                <p className="font-semibold">{r.label}</p>
                {[a, b].map((d) => (
                  <div key={d.id}><p className="mb-1 text-xs font-medium text-brand md:hidden">{d.name}</p>{r.render(d)}</div>
                ))}
              </div>
            ))}
            <div className="card grid gap-3 p-4 text-sm md:grid-cols-[180px_1fr_1fr] md:gap-4">
              <p className="font-semibold">Research activity (demo)</p>
              {[a, b].map((d) => (
                <div key={d.id}><p className="mb-1 text-xs font-medium text-brand md:hidden">{d.name}</p>
                  <div className="h-2 rounded-full bg-ink/10"><div className="h-2 rounded-full bg-gradient-to-r from-brand to-accent" style={{ width: `${d.researchScore}%` }} /></div>
                  <p className="mt-1 text-xs text-muted">{d.researchScore} / 100 relative demo score</p></div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
