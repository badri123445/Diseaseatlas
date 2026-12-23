import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX, ArrowRight } from 'lucide-react';
import { PageHeader, SearchInput, Chip, Card, Badge, EmptyState } from '../components/ui';
import { searchAll, SEARCH_GROUPS, type SearchGroup } from '../services/dataService';
import { useLoading } from '../hooks/useLoading';
import { Skeleton } from '../components/ui';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const [group, setGroup] = useState<SearchGroup | 'All'>('All');
  const loading = useLoading(300, q);
  const hits = useMemo(() => searchAll(q), [q]);
  const shown = group === 'All' ? hits : hits.filter((h) => h.group === group);

  return (
    <div className="max-w-4xl">
      <PageHeader title="Search" subtitle={q ? `${hits.length} results for "${q}"` : 'Search across diseases, pathogens, outbreaks, treatments, vaccines, research and biotechnology.'} />
      <SearchInput value={q} onChange={(v) => setParams(v ? { q: v } : {}, { replace: true })} placeholder="Search diseases, pathogens, treatments..." autoFocus />
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip active={group === 'All'} onClick={() => setGroup('All')}>All {hits.length}</Chip>
        {SEARCH_GROUPS.map((g) => <Chip key={g} active={group === g} onClick={() => setGroup(g)}>{g} {hits.filter((h) => h.group === g).length}</Chip>)}
      </div>

      <div className="mt-6 space-y-8">
        {loading ? <Skeleton className="h-64" /> : !q ? (
          <EmptyState title="Start typing to search" text="Try tuberculosis, mRNA, Plasmodium, or cholera." />
        ) : shown.length === 0 ? (
          <EmptyState icon={SearchX} title="No results" text="Check the spelling or try a broader term." />
        ) : (
          SEARCH_GROUPS.map((g) => {
            const items = shown.filter((h) => h.group === g);
            if (!items.length) return null;
            return (
              <section key={g}>
                <h2 className="mb-3 text-sm font-semibold text-muted">{g}</h2>
                <div className="space-y-2.5">
                  {items.slice(0, 8).map((h) => (
                    <Card key={h.group + h.id} className="flex items-center gap-4 p-4">
                      <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="font-medium">{h.title}</p><Badge tone="slate">{h.category}</Badge></div><p className="mt-1 line-clamp-2 text-sm text-muted">{h.description}</p></div>
                      <Link to={h.path} className="btn-outline shrink-0 !py-2">Open <ArrowRight size={15} /></Link>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
