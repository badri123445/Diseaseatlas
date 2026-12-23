import { useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, GitCompare, ChevronLeft, ChevronRight, ArrowRight, ExternalLink, Dna, FlaskConical, Syringe, ShieldCheck, ArrowLeft, Microscope } from 'lucide-react';
import { Badge, Button, Card, ConfidenceBadge, EmptyState, SectionTitle, Skeleton, StatusBadge } from '../components/ui';
import { getDisease, getOutbreaksForDisease } from '../services/dataService';
import { useApp } from '../context/AppContext';
import { cn, formatYear } from '../lib/utils';
import { useLoading } from '../hooks/useLoading';
import type { Disease } from '../types';

const SECTIONS = [['overview', 'Overview'], ['history', 'Historical record'], ['biology', 'Pathogen / Biology'], ['treatment', 'Treatment evolution'], ['vaccine', 'Vaccine'], ['biotech', 'Biotechnology'], ['research', 'Research'], ['refs', 'References']] as const;

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="mb-2 text-sm font-semibold">{title}</h4>
    <ul className="space-y-1.5 text-sm text-muted">{items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{i}</li>)}</ul>
  </div>
);
const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-32"><SectionTitle title={title} />{children}</section>
);

function HistoryTimeline({ d }: { d: Disease }) {
  const [sel, setSel] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const items = [...d.history].sort((a, b) => a.year - b.year);
  const cur = items[sel];
  const move = (dir: number) => setSel((s) => Math.min(items.length - 1, Math.max(0, s + dir)));
  const typeTone = { Record: 'slate', Discovery: 'brand', Outbreak: 'amber', Event: 'accent' } as const;
  return (
    <div>
      <div className="relative">
        <div ref={scroller} className="thin-scroll overflow-x-auto pb-3">
          <ol className="relative flex min-w-max gap-0 px-2 pt-2">
            <div className="absolute left-6 right-6 top-[26px] h-0.5 bg-line" aria-hidden />
            {items.map((it, i) => (
              <li key={i} className="relative w-40 shrink-0 sm:w-44">
                <button onClick={() => setSel(i)} aria-current={sel === i} className="group flex w-full flex-col items-start px-3 text-left">
                  <span className={cn('relative z-10 grid h-6 w-6 place-items-center rounded-full border-2 bg-surface transition', sel === i ? 'scale-110 border-brand' : 'border-line group-hover:border-accent')}>
                    <span className={cn('h-2 w-2 rounded-full', sel === i ? 'bg-brand' : 'bg-muted/50')} />
                  </span>
                  <span className={cn('mt-3 font-display text-lg font-semibold', sel === i ? 'text-brand' : 'text-ink')}>{formatYear(it.year)}</span>
                  <span className="mt-0.5 line-clamp-2 text-xs text-muted">{it.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-1 flex justify-end gap-2">
          <Button size="sm" aria-label="Previous event" onClick={() => move(-1)} disabled={sel === 0}><ChevronLeft size={15} /></Button>
          <Button size="sm" aria-label="Next event" onClick={() => move(1)} disabled={sel === items.length - 1}><ChevronRight size={15} /></Button>
        </div>
      </div>
      <Card className="mt-3 p-5">
        <div className="flex flex-wrap items-center gap-2"><Badge tone={typeTone[cur.type]}>{cur.type}</Badge><ConfidenceBadge level={cur.confidence} /></div>
        <h4 className="mt-3 text-lg font-semibold">{formatYear(cur.year)}: {cur.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{cur.detail}</p>
      </Card>
    </div>
  );
}

export default function DiseaseDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const d = getDisease(id);
  const loading = useLoading(450, id);
  const { isSaved, toggleSaved } = useApp();

  if (!d) return <EmptyState icon={Microscope} title="Disease not found" text="This record does not exist in the current dataset." action={<Link to="/diseases" className="btn-brand">Back to Disease Explorer</Link>} />;
  if (loading) return <div className="space-y-4"><Skeleton className="h-10 w-80" /><Skeleton className="h-6 w-60" /><Skeleton className="h-64" /><Skeleton className="h-64" /></div>;

  const saved = isSaved('diseases', d.id);
  const outs = getOutbreaksForDisease(d.id);
  const go = (s: string) => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div>
      <button onClick={() => nav(-1)} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><ArrowLeft size={16} />Back</button>

      <header className="card relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap gap-2"><Badge tone="brand">{d.category}</Badge><StatusBadge status={d.status} /></div>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{d.name}</h1>
            <p className="mt-2 max-w-2xl text-muted">{d.description}</p>
            <p className="mt-2 text-sm text-muted">{d.statusNote}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button variant={saved ? 'brand' : 'outline'} onClick={() => toggleSaved('diseases', d.id, d.name)} aria-pressed={saved}>{saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}{saved ? 'Saved' : 'Save'}</Button>
            <Link to={`/compare?a=${d.id}`} className="btn-outline"><GitCompare size={17} />Compare with Another Disease</Link>
          </div>
        </div>
      </header>

      <nav aria-label="Sections" className="sticky top-16 z-20 -mx-4 mt-4 overflow-x-auto border-b border-line bg-canvas/90 px-4 backdrop-blur-xl thin-scroll sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex gap-1 py-2">{SECTIONS.map(([sid, label]) => <button key={sid} onClick={() => go(sid)} className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-muted hover:bg-ink/5 hover:text-ink">{label}</button>)}</div>
      </nav>

      <div className="mt-8 space-y-12">
        <Section id="overview" title="Overview">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-5"><h4 className="text-sm font-semibold">Cause</h4><p className="mt-1.5 text-sm text-muted">{d.cause}</p><h4 className="mt-4 text-sm font-semibold">Transmission</h4><p className="mt-1.5 text-sm text-muted">{d.transmission}</p></Card>
            <Card className="grid gap-5 p-5 sm:grid-cols-2"><List title="Symptoms" items={d.symptoms} /><List title="Risk factors" items={d.risk} /></Card>
            <Card className="p-5 md:col-span-2"><List title="Prevention" items={d.prevention} /></Card>
          </div>
        </Section>

        <Section id="history" title="Historical record">
          <Card className="mb-4 flex flex-wrap items-start justify-between gap-3 p-5">
            <div><h4 className="text-sm font-semibold">Earliest known records</h4><p className="mt-1.5 max-w-2xl text-sm text-muted">{d.firstRecord}</p></div>
            <ConfidenceBadge level={d.firstRecordConfidence} />
          </Card>
          <HistoryTimeline d={d} />
          {outs.length > 0 && (
            <div className="mt-5">
              <h4 className="mb-2 text-sm font-semibold">Major outbreaks</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {outs.map((o) => (
                  <Link key={o.id} to={`/outbreaks?open=${o.id}`} className="card card-hover flex items-center justify-between gap-3 p-4">
                    <div><p className="text-sm font-medium">{o.name}</p><p className="text-xs text-muted">{formatYear(o.startYear)}{o.endYear ? ` - ${formatYear(o.endYear)}` : ''}</p></div>
                    <ConfidenceBadge level={o.confidence} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Section>

        <Section id="biology" title="Pathogen / Biology">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-5"><p className="text-xs text-muted">Pathogen</p><p className="mt-1 font-semibold">{d.pathogen}</p><p className="mt-3 text-xs text-muted">Organism type</p><p className="mt-1 text-sm">{d.pathogenType}</p>
              {d.pathogenId && <Link to={`/pathogens?open=${d.pathogenId}`} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">Open pathogen record <ArrowRight size={14} /></Link>}</Card>
            <Card className="p-5"><h4 className="text-sm font-semibold">Biological information</h4><p className="mt-1.5 text-sm text-muted">{d.biology.organism}</p><ul className="mt-3 space-y-1.5 text-sm text-muted">{d.biology.characteristics.map((c) => <li key={c} className="flex gap-2"><Dna size={14} className="mt-0.5 shrink-0 text-bio" />{c}</li>)}</ul></Card>
            <Card className="p-5"><h4 className="text-sm font-semibold">Associated genes and proteins</h4><ul className="mt-2 space-y-2 text-sm">{d.biology.molecules.map((m) => <li key={m} className="rounded-lg bg-bio/10 px-3 py-2 text-bio">{m}</li>)}</ul></Card>
          </div>
        </Section>

        <Section id="treatment" title="Treatment evolution">
          <ol className="grid gap-3 lg:grid-cols-3">
            {d.treatmentEvolution.map((t, i) => (
              <li key={t.stage} className="relative">
                <Card className={cn('h-full p-5', i === 2 && 'border-accent/40')}>
                  <Badge tone={i === 0 ? 'slate' : i === 1 ? 'brand' : 'accent'}>{t.stage}</Badge>
                  <p className="mt-3 text-xs text-muted">{t.period}</p>
                  <h4 className="mt-1 font-semibold">{t.title}</h4>
                  <p className="mt-1.5 text-sm text-muted">{t.detail}</p>
                </Card>
              </li>
            ))}
          </ol>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted"><FlaskConical size={15} className="text-accent" />Current approach: {d.treatmentSummary}</p>
        </Section>

        <Section id="vaccine" title="Vaccine development">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-5"><div className="flex items-center gap-2"><Syringe size={17} className="text-bio" /><h4 className="text-sm font-semibold">Availability</h4></div><p className="mt-2 text-sm">{d.vaccine.availability}</p>
              <h4 className="mt-4 text-sm font-semibold">Current status</h4><p className="mt-1.5 text-sm text-muted">{d.vaccine.status}</p></Card>
            <Card className="p-5"><h4 className="text-sm font-semibold">Development milestone</h4><p className="mt-1.5 text-sm text-muted">{d.vaccine.milestone}</p>
              <h4 className="mt-4 text-sm font-semibold">Scientific breakthrough</h4><p className="mt-1.5 text-sm text-muted">{d.vaccine.breakthrough}</p></Card>
          </div>
        </Section>

        <Section id="biotech" title="Biotechnology connection">
          <div className="grid gap-3 md:grid-cols-3">
            {d.biotech.map((b) => <Card key={b} className="flex gap-3 p-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-bio/10 text-bio"><Dna size={17} /></span><p className="text-sm leading-relaxed">{b}</p></Card>)}
          </div>
        </Section>

        <Section id="research" title="Research">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-5"><List title="Major research milestones" items={d.research.milestones} /></Card>
            <Card className="p-5"><List title="Current research areas" items={d.research.current} /></Card>
            <Card className="p-5"><h4 className="mb-2 text-sm font-semibold">Related scientific topics</h4><div className="flex flex-wrap gap-2">{d.research.topics.map((t) => <Link key={t} to={`/research?q=${encodeURIComponent(t)}`} className="chip">{t}</Link>)}</div></Card>
          </div>
        </Section>

        <Section id="refs" title="References">
          <Card className="divide-y divide-line">
            {d.refs.map((r) => (
              <div key={r.title} className="flex items-start gap-3 p-4">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-bio" />
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">{r.title}</p><p className="text-xs text-muted">{r.source}</p></div>
                {r.url && <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand">Open <ExternalLink size={13} /></a>}
              </div>
            ))}
          </Card>
          <p className="mt-3 text-xs text-muted">Demo summary. Verify dates, figures and attributions against the cited sources before using them in research.</p>
        </Section>
      </div>
    </div>
  );
}
