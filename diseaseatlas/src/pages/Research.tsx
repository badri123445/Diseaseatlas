import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, FileText, SearchX } from 'lucide-react';
import { PageHeader, SearchInput, Chip, Card, Badge, SectionTitle, EmptyState, Button } from '../components/ui';
import { getResearch, getResearchTopics } from '../services/dataService';
import { matches, cn } from '../lib/utils';
import { useApp } from '../context/AppContext';
import type { ResearchItem } from '../types';

const GROUPS: { id: ResearchItem['group'] | 'All'; label: string; title: string }[] = [
  { id: 'All', label: 'All', title: '' },
  { id: 'Recent', label: 'Recent', title: 'Recent discoveries' },
  { id: 'Historical', label: 'Historical', title: 'Important historical discoveries' },
  { id: 'Biotechnology', label: 'Biotechnology', title: 'Biotechnology breakthroughs' },
  { id: 'Vaccine', label: 'Vaccines', title: 'Vaccine milestones' },
  { id: 'Drug', label: 'Drug development', title: 'Drug development milestones' },
];

export function ResearchCard({ r }: { r: ResearchItem }) {
  const { isSaved, toggleSaved } = useApp();
  const saved = isSaved('research', r.id);
  return (
    <Card hover className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5"><Badge tone="brand">{r.year}</Badge><Badge tone="accent">{r.field}</Badge></div>
        <button aria-label={saved ? 'Remove from saved research' : 'Save research'} aria-pressed={saved} onClick={() => toggleSaved('research', r.id, 'research')} className={cn('rounded-lg p-1.5', saved ? 'text-brand' : 'text-muted hover:bg-ink/5 hover:text-ink')}>{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button>
      </div>
      <h3 className="mt-3 font-semibold leading-snug">{r.title}</h3>
      <p className="mt-1 text-xs text-muted">Topic: {r.diseaseId ? <Link to={`/diseases/${r.diseaseId}`} className="font-medium text-brand">{r.topic}</Link> : r.topic}</p>
      <p className="mt-2 flex-1 text-sm text-muted">{r.summary}</p>
      <p className="mt-3 flex items-start gap-1.5 border-t border-line pt-3 text-xs text-muted"><FileText size={13} className="mt-0.5 shrink-0" />{r.ref}</p>
    </Card>
  );
}

export default function Research() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [group, setGroup] = useState<(typeof GROUPS)[number]['id']>('All');
  const all = getResearch();
  const list = useMemo(() => all.filter((r) => (group === 'All' || r.group === group) && matches(q, r.title, r.topic, r.field, r.summary)).sort((a, b) => b.year - a.year), [all, q, group]);

  return (
    <div>
      <PageHeader title="Research Discoveries" subtitle="Milestones in disease research, vaccines, drugs and biotechnology." />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput value={q} onChange={setQ} placeholder="Search discoveries, topics, fields..." className="flex-1" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{GROUPS.map((g) => <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)}>{g.label}</Chip>)}</div>

      <div className="mt-6">
        <SectionTitle title="Research topics" />
        <div className="flex flex-wrap gap-2">{getResearchTopics().map((t) => <Chip key={t} active={q === t} onClick={() => setQ(q === t ? '' : t)}>{t}</Chip>)}</div>
      </div>

      <div className="mt-8 space-y-10">
        {list.length === 0 ? (
          <EmptyState icon={SearchX} title="No research matches" text="Try a different search or category." action={<Button variant="brand" onClick={() => { setQ(''); setGroup('All'); }}>Reset</Button>} />
        ) : group === 'All' ? (
          GROUPS.slice(1).map((g) => {
            const items = list.filter((r) => r.group === g.id);
            if (!items.length) return null;
            return (<section key={g.id}><SectionTitle title={g.title} /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((r) => <ResearchCard key={r.id} r={r} />)}</div></section>);
          })
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.map((r) => <ResearchCard key={r.id} r={r} />)}</div>
        )}
      </div>
    </div>
  );
}
