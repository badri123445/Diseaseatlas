import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bug, Hexagon, Sprout, Orbit, Atom, ArrowRight } from 'lucide-react';
import { PageHeader, Card, Badge, Drawer, SearchInput, Chip, SectionTitle, EmptyState } from '../components/ui';
import FlowChain from '../components/visuals/FlowChain';
import { getPathogens, getPathogen } from '../services/dataService';
import { matches, cn } from '../lib/utils';
import type { Pathogen } from '../types';

const TYPES = [
  { id: 'Virus', label: 'Viruses', icon: Hexagon, tone: 'bg-brand/10 text-brand' },
  { id: 'Bacterium', label: 'Bacteria', icon: Bug, tone: 'bg-accent/10 text-accent' },
  { id: 'Fungus', label: 'Fungi', icon: Sprout, tone: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
  { id: 'Parasite', label: 'Parasites', icon: Orbit, tone: 'bg-bio/10 text-bio' },
  { id: 'Other agent', label: 'Other biological agents', icon: Atom, tone: 'bg-ink/5 text-muted' },
] as const;

const chainFor = (p: Pathogen) => [['Pathogen', p.name], ['Disease', p.diseases.join(', ')], ['Biological target', p.target], ['Treatment / Vaccine', p.interventions.join(', ')]] as const;

export default function Pathogens() {
  const [params, setParams] = useSearchParams();
  const [type, setType] = useState<string>('all');
  const [q, setQ] = useState('');
  const all = getPathogens();
  const sel = getPathogen(params.get('open') ?? undefined);
  const list = useMemo(() => all.filter((p) => (type === 'all' || p.type === type) && matches(q, p.name, p.diseases.join(' '), p.characteristics.join(' '), p.type)), [all, type, q]);

  return (
    <div>
      <PageHeader title="Pathogen Explorer" subtitle="Biological agents behind disease, their molecular targets and the interventions developed against them." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {TYPES.map((t) => {
          const n = all.filter((p) => p.type === t.id).length;
          return (
            <button key={t.id} onClick={() => setType(type === t.id ? 'all' : t.id)} aria-pressed={type === t.id}
              className={cn('card card-hover p-4 text-left', type === t.id && 'border-brand ring-2 ring-brand/20')}>
              <span className={cn('grid h-10 w-10 place-items-center rounded-xl', t.tone)}><t.icon size={19} /></span>
              <p className="mt-3 text-sm font-semibold">{t.label}</p>
              <p className="text-xs text-muted">{n} in demo data</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput value={q} onChange={setQ} placeholder="Search pathogens, diseases, traits..." className="flex-1" />
        {type !== 'all' && <Chip active onClick={() => setType('all')}>{type} (clear)</Chip>}
      </div>

      <div className="mt-5">
        {list.length === 0 ? <EmptyState title="No pathogens match" text="Try another type or search term." /> : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <Card key={p.id} hover onClick={() => setParams({ open: p.id })} className="p-5">
                <Badge tone="brand">{p.type}</Badge>
                <h3 className="mt-3 font-semibold italic">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.diseases.join(', ')}</p>
                <p className="mt-3 text-xs text-muted">{p.genome}</p>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Drawer open={!!sel} onClose={() => setParams({}, { replace: true })} title="Pathogen details">
        {sel && (
          <div className="space-y-5 text-sm">
            <div><Badge tone="brand">{sel.type}</Badge><h2 className="mt-3 text-2xl font-semibold">{sel.name}</h2></div>
            <div><h4 className="font-semibold">Associated diseases</h4><div className="mt-2 flex flex-wrap gap-1.5">{sel.diseases.map((d, i) => sel.diseaseIds[i] ? <Link key={d} to={`/diseases/${sel.diseaseIds[i]}`} className="chip">{d}</Link> : <Badge key={d}>{d}</Badge>)}</div></div>
            <div><h4 className="font-semibold">Biological characteristics</h4><p className="mt-1 text-muted">{sel.genome}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{sel.characteristics.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div><h4 className="font-semibold">Transmission</h4><p className="mt-1 text-muted">{sel.transmission}</p></div>
            <div><h4 className="font-semibold">Related research</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-muted">{sel.research.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div><h4 className="font-semibold">Related treatments and vaccines</h4><div className="mt-2 flex flex-wrap gap-1.5">{sel.interventions.map((i) => <Badge key={i} tone="bio">{i}</Badge>)}</div></div>
            <div><SectionTitle title="Relationship" /><FlowChain nodes={chainFor(sel)} vertical /></div>
            <Link to={`/treatments?tab=treatments`} className="btn-outline w-full">Browse treatments and vaccines <ArrowRight size={16} /></Link>
          </div>
        )}
      </Drawer>
    </div>
  );
}
