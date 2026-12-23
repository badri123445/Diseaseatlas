import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, Minimize2, Bookmark, BookmarkCheck, ArrowRight, Dna, Star, CalendarX } from 'lucide-react';
import { PageHeader, Chip, Badge, ConfidenceBadge, EmptyState, Skeleton, Button, type Tone } from '../components/ui';
import { getTimelineEvents } from '../services/dataService';
import { ERAS, eraOf, formatYear, cn } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { useLoading } from '../hooks/useLoading';
import type { EventKind, TimelineEvent } from '../types';

const KINDS: ('All' | EventKind)[] = ['All', 'Disease', 'Discovery', 'Vaccine', 'Treatment', 'Biotechnology'];
const KIND_TONE: Record<EventKind, Tone> = { Disease: 'amber', Discovery: 'brand', Vaccine: 'bio', Treatment: 'accent', Biotechnology: 'bio' };

function EventCard({ e, open, onToggle }: { e: TimelineEvent; open: boolean; onToggle: () => void }) {
  const { isSaved, toggleSaved } = useApp();
  const saved = isSaved('timelines', e.id);
  return (
    <article className={cn('card p-5 transition', open && 'border-brand/40 shadow-lift')}>
      <div className="flex items-start justify-between gap-3">
        <button onClick={onToggle} aria-expanded={open} className="flex-1 text-left">
          <div className="flex flex-wrap items-center gap-2"><Badge tone={KIND_TONE[e.kind]}>{e.kind}</Badge>{e.confidence !== 'Documented' && <ConfidenceBadge level={e.confidence} />}</div>
          <h3 className="mt-2 text-base font-semibold leading-snug">{e.title}</h3>
          <p className="mt-1 text-sm text-muted">{e.who}</p>
        </button>
        <button aria-label={saved ? 'Remove from saved timelines' : 'Save to timelines'} aria-pressed={saved} onClick={() => toggleSaved('timelines', e.id, 'timeline event')}
          className={cn('rounded-lg p-1.5', saved ? 'text-brand' : 'text-muted hover:bg-ink/5 hover:text-ink')}>{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button>
      </div>
      {open && (
        <div className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
          <div className="flex gap-2.5"><Star size={16} className="mt-0.5 shrink-0 text-amber-500" /><div><p className="font-medium">Importance</p><p className="text-muted">{e.importance}</p></div></div>
          <div className="flex gap-2.5"><Dna size={16} className="mt-0.5 shrink-0 text-bio" /><div><p className="font-medium">Related biotechnology development</p><p className="text-muted">{e.biotech}</p></div></div>
          {e.diseaseId && <Link to={`/diseases/${e.diseaseId}`} className="inline-flex items-center gap-1 font-medium text-brand">Open disease record <ArrowRight size={14} /></Link>}
        </div>
      )}
    </article>
  );
}

export default function Timeline() {
  const loading = useLoading(500);
  const [era, setEra] = useState<string>('all');
  const [kind, setKind] = useState<'All' | EventKind>('All');
  const [openId, setOpenId] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const all = getTimelineEvents();

  const filtered = useMemo(() => all.filter((e) => (kind === 'All' || e.kind === kind)), [all, kind]);
  const counts = useMemo(() => Object.fromEntries(ERAS.map((e) => [e.id, filtered.filter((x) => eraOf(x.year).id === e.id).length])), [filtered]);
  const shown = useMemo(() => filtered.filter((e) => era === 'all' || eraOf(e.year).id === era).sort((a, b) => a.year - b.year), [filtered, era]);
  const max = Math.max(1, ...Object.values(counts));

  return (
    <div className={cn(full && 'fixed inset-0 z-[60] overflow-y-auto bg-canvas px-4 py-6 sm:px-8')}>
      <PageHeader title="Evolution of Disease Knowledge" subtitle="Explore milestones from ancient records to modern biotechnology."
        actions={<Button onClick={() => setFull((f) => !f)}>{full ? <Minimize2 size={16} /> : <Maximize2 size={16} />}{full ? 'Exit full screen' : 'Full screen'}</Button>} />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        {KINDS.map((k) => <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{k}</Chip>)}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[230px_1fr]">
        {/* Era rail */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-2 overflow-x-auto pb-2 thin-scroll lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            <li className="shrink-0 lg:mb-1"><button onClick={() => setEra('all')} className={cn('w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition', era === 'all' ? 'bg-ink text-canvas' : 'text-muted hover:bg-ink/5')}>All periods <span className="opacity-60">({filtered.length})</span></button></li>
            {ERAS.map((e, i) => (
              <li key={e.id} className="relative shrink-0 lg:pl-5">
                {i < ERAS.length - 1 && <span aria-hidden className="absolute bottom-[-6px] left-[7px] top-6 hidden w-px bg-line lg:block" />}
                <span aria-hidden className={cn('absolute left-0 top-[18px] hidden h-[15px] w-[15px] rounded-full border-2 bg-canvas lg:block', era === e.id ? 'border-brand' : 'border-line')} />
                <button onClick={() => setEra(e.id)} disabled={!counts[e.id]} className={cn('w-full rounded-xl px-3.5 py-2.5 text-left text-sm transition disabled:opacity-40', era === e.id ? 'bg-brand/10 font-semibold text-brand' : 'text-muted hover:bg-ink/5')}>
                  <span className="flex items-center justify-between gap-3"><span className="whitespace-nowrap">{e.label}</span><span className="text-xs tabular-nums">{counts[e.id]}</span></span>
                  <span className="mt-1.5 hidden h-1 rounded-full bg-ink/5 lg:block"><span className="block h-1 rounded-full bg-accent" style={{ width: `${(counts[e.id] / max) * 100}%` }} /></span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Events */}
        <div>
          {loading ? (
            <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
          ) : shown.length === 0 ? (
            <EmptyState icon={CalendarX} title="No events for this combination" text="Pick a different period or type to see more milestones." action={<Button variant="brand" onClick={() => { setEra('all'); setKind('All'); }}>Reset filters</Button>} />
          ) : (
            <ol className="relative space-y-4 border-l border-line pl-6 sm:pl-8">
              {shown.map((e, i) => {
                const newEra = i === 0 || eraOf(shown[i - 1].year).id !== eraOf(e.year).id;
                return (
                  <li key={e.id} className="relative">
                    {newEra && <p className="mb-3 -ml-6 pl-6 font-display text-sm font-semibold text-accent sm:-ml-8 sm:pl-8">{eraOf(e.year).label}</p>}
                    <span aria-hidden className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-brand bg-canvas sm:-left-[39px]" style={{ top: newEra ? 62 : 24 }} />
                    <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                      <p className="w-20 shrink-0 pt-5 font-display text-xl font-semibold tabular-nums">{formatYear(e.year)}</p>
                      <div className="flex-1"><EventCard e={e} open={openId === e.id} onToggle={() => setOpenId(openId === e.id ? null : e.id)} /></div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
