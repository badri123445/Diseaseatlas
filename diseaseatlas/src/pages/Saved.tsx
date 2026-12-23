import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2, Microscope, BookOpen, History } from 'lucide-react';
import { PageHeader, Tabs, SearchInput, SelectField, Card, Badge, EmptyState } from '../components/ui';
import { ResearchCard } from './Research';
import { getDiseases, getResearch, getTimelineEvents } from '../services/dataService';
import { useApp } from '../context/AppContext';
import { matches, formatYear } from '../lib/utils';

export default function Saved() {
  const { saved, toggleSaved } = useApp();
  const [tab, setTab] = useState<'diseases' | 'research' | 'timelines'>('diseases');
  const [q, setQ] = useState('');
  const [f, setF] = useState('all');

  const diseases = useMemo(() => getDiseases().filter((d) => saved.diseases.includes(d.id) && matches(q, d.name, d.pathogen) && (f === 'all' || d.category === f)), [saved.diseases, q, f]);
  const research = useMemo(() => getResearch().filter((r) => saved.research.includes(r.id) && matches(q, r.title, r.topic) && (f === 'all' || r.group === f)), [saved.research, q, f]);
  const events = useMemo(() => getTimelineEvents().filter((e) => saved.timelines.includes(e.id) && matches(q, e.title, e.who) && (f === 'all' || e.kind === f)), [saved.timelines, q, f]);

  const filterOpts = tab === 'diseases' ? ['Infectious', 'Genetic', 'Autoimmune', 'Neurological', 'Cardiovascular', 'Other'] : tab === 'research' ? ['Recent', 'Historical', 'Biotechnology', 'Vaccine', 'Drug'] : ['Disease', 'Discovery', 'Vaccine', 'Treatment', 'Biotechnology'];

  return (
    <div>
      <PageHeader title="Saved Diseases" subtitle="Your saved diseases, research and timeline events. Stored in this browser only." />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <Tabs tabs={[{ id: 'diseases' as const, label: 'Diseases', count: saved.diseases.length }, { id: 'research' as const, label: 'Research', count: saved.research.length }, { id: 'timelines' as const, label: 'Timelines', count: saved.timelines.length }]} value={tab} onChange={(t) => { setTab(t); setF('all'); }} />
        <div className="flex flex-1 flex-col gap-3 sm:flex-row lg:max-w-2xl">
          <SearchInput value={q} onChange={setQ} placeholder="Search saved items..." className="flex-1" />
          <SelectField label="" value={f} onChange={setF} className="sm:w-48 [&_.label]:hidden" options={[{ value: 'all', label: 'All types' }, ...filterOpts.map((o) => ({ value: o, label: o }))]} />
        </div>
      </div>

      <div className="mt-6">
        {tab === 'diseases' && (diseases.length === 0 ? (
          <EmptyState icon={Microscope} title={saved.diseases.length ? 'No saved diseases match' : 'No saved diseases yet'} text="Use the bookmark icon on any disease card to keep it here." action={<Link to="/diseases" className="btn-brand">Browse diseases</Link>} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {diseases.map((d) => (
              <Card key={d.id} className="flex flex-col p-5">
                <Badge tone="brand" className="self-start">{d.category}</Badge>
                <h3 className="mt-3 text-lg font-semibold">{d.name}</h3><p className="mt-1 flex-1 text-sm text-muted">{d.pathogen}</p>
                <div className="mt-4 flex gap-2"><Link to={`/diseases/${d.id}`} className="btn-outline flex-1">Open</Link><button aria-label={`Remove ${d.name}`} onClick={() => toggleSaved('diseases', d.id, d.name)} className="btn-ghost !px-3 hover:!text-red-600"><Trash2 size={16} /></button></div>
              </Card>
            ))}
          </div>
        ))}

        {tab === 'research' && (research.length === 0 ? (
          <EmptyState icon={BookOpen} title={saved.research.length ? 'No saved research matches' : 'No saved research yet'} text="Bookmark discoveries on the Research page. Use the bookmark again to remove them." action={<Link to="/research" className="btn-brand">Browse research</Link>} />
        ) : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{research.map((r) => <ResearchCard key={r.id} r={r} />)}</div>)}

        {tab === 'timelines' && (events.length === 0 ? (
          <EmptyState icon={History} title={saved.timelines.length ? 'No saved events match' : 'No saved timeline events yet'} text="Bookmark events on the Disease Timeline page to collect them here." action={<Link to="/timeline" className="btn-brand">Open timeline</Link>} />
        ) : (
          <div className="space-y-3">
            {events.sort((a, b) => a.year - b.year).map((e) => (
              <Card key={e.id} className="flex items-center gap-4 p-4">
                <p className="w-20 shrink-0 font-display text-lg font-semibold">{formatYear(e.year)}</p>
                <div className="min-w-0 flex-1"><p className="font-medium">{e.title}</p><p className="text-sm text-muted">{e.who}</p></div>
                <Badge tone="accent" className="hidden sm:inline-flex">{e.kind}</Badge>
                <button aria-label="Remove from saved" onClick={() => toggleSaved('timelines', e.id, 'timeline event')} className="btn-ghost !px-2.5 hover:!text-red-600"><Bookmark size={16} className="fill-current" /></button>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
