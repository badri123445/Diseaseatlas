import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader, Tabs, SearchInput, DataTable, Badge, SelectField, Card, SectionTitle, EmptyState, type Column } from '../components/ui';
import { getTreatments, getVaccines, getEvolutionStages } from '../services/dataService';
import { matches } from '../lib/utils';
import type { Treatment, Vaccine } from '../types';

const DisLink = ({ id, name }: { id: string; name: string }) => <Link to={`/diseases/${id}`} className="font-medium text-brand hover:underline">{name}</Link>;
const statusTone = (s: string) => (/historical/i.test(s) ? 'slate' : /limited|research/i.test(s) ? 'amber' : /eradicated/i.test(s) ? 'accent' : 'bio') as 'slate' | 'amber' | 'accent' | 'bio';

const tCols: Column<Treatment>[] = [
  { key: 'name', header: 'Treatment', primary: true, render: (r) => r.name },
  { key: 'disease', header: 'Disease', render: (r) => <DisLink id={r.diseaseId} name={r.disease} /> },
  { key: 'type', header: 'Type', render: (r) => r.type },
  { key: 'period', header: 'Historical period', render: (r) => r.period },
  { key: 'status', header: 'Current status', render: (r) => <Badge tone={statusTone(r.status)}>{r.status}</Badge> },
  { key: 'milestone', header: 'Development milestone', render: (r) => <span className="text-muted">{r.milestone}</span> },
];
const vCols: Column<Vaccine>[] = [
  { key: 'name', header: 'Vaccine', primary: true, render: (r) => r.name },
  { key: 'disease', header: 'Disease', render: (r) => <DisLink id={r.diseaseId} name={r.disease} /> },
  { key: 'year', header: 'Development year', render: (r) => r.year },
  { key: 'type', header: 'Vaccine type', render: (r) => r.type },
  { key: 'target', header: 'Target pathogen', render: (r) => <span className="text-muted">{r.target}</span> },
  { key: 'status', header: 'Current status', render: (r) => <Badge tone={statusTone(r.status)}>{r.status}</Badge> },
];

export default function Treatments() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState<'treatments' | 'vaccines'>(params.get('tab') === 'vaccines' ? 'vaccines' : 'treatments');
  const [q, setQ] = useState(params.get('q') ?? '');
  const [disease, setDisease] = useState('all');
  const treatments = getTreatments(), vaccines = getVaccines();
  const diseases = [...new Set((tab === 'treatments' ? treatments : vaccines).map((x) => x.disease))].sort();

  const tRows = useMemo(() => treatments.filter((t) => matches(q, t.name, t.disease, t.type, t.milestone) && (disease === 'all' || t.disease === disease)), [treatments, q, disease]);
  const vRows = useMemo(() => vaccines.filter((v) => matches(q, v.name, v.disease, v.type, v.target) && (disease === 'all' || v.disease === disease)), [vaccines, q, disease]);
  const rows = tab === 'treatments' ? tRows : vRows;

  return (
    <div>
      <PageHeader title="Treatments & Vaccines" subtitle="How therapies and vaccines developed, and where they stand today." />

      <Card className="mb-8 p-5 sm:p-6">
        <SectionTitle title="Evolution of Medical Biotechnology" hint="Five stages, from experience-based remedies to molecularly targeted therapy" />
        <ol className="grid gap-3 md:grid-cols-5">
          {getEvolutionStages().map((s, i) => (
            <li key={s.era} className="relative rounded-2xl border border-line p-4">
              <span className="absolute left-4 right-4 top-0 h-1 rounded-b-full" style={{ background: ['#94A3B8', '#1F5FBF', '#06B6D4', '#0D9496', '#16A34A'][i] }} />
              <p className="mt-1 text-sm font-semibold">{s.era}</p>
              <p className="text-xs text-muted">{s.period}</p>
              <p className="mt-2 text-xs">{s.examples}</p>
              <p className="mt-2 text-xs text-muted">{s.note}</p>
            </li>
          ))}
        </ol>
      </Card>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <Tabs tabs={[{ id: 'treatments' as const, label: 'Treatments', count: tRows.length }, { id: 'vaccines' as const, label: 'Vaccines', count: vRows.length }]} value={tab} onChange={(t) => { setTab(t); setDisease('all'); }} />
        <div className="flex flex-1 flex-col gap-3 sm:flex-row lg:max-w-2xl">
          <SearchInput value={q} onChange={setQ} placeholder={`Search ${tab}...`} className="flex-1" />
          <SelectField label="" value={disease} onChange={setDisease} className="sm:w-52 [&_.label]:hidden" options={[{ value: 'all', label: 'All diseases' }, ...diseases.map((d) => ({ value: d, label: d }))]} />
        </div>
      </div>

      <div className="mt-5">
        {rows.length === 0 ? <EmptyState title="Nothing matches" text="Try a different search term or disease." /> : tab === 'treatments' ? <DataTable rows={tRows} columns={tCols} /> : <DataTable rows={vRows} columns={vCols} />}
      </div>
    </div>
  );
}
