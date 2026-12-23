import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dna, Microscope, Scissors, Syringe, Atom, Database, FlaskConical, Cpu, TestTube, BarChart3, Lightbulb, Pill, ChevronRight, ChevronDown, type LucideIcon } from 'lucide-react';
import { PageHeader, Card, SectionTitle, Chip, Badge } from '../components/ui';
import FlowChain from '../components/visuals/FlowChain';
import { getBiotechAreas, getPipeline, getImpactChains, getDisease } from '../services/dataService';
import { cn } from '../lib/utils';

const ICONS: Record<string, LucideIcon> = { Dna, Microscope, Scissors, Syringe, Atom, Database, FlaskConical, Cpu, TestTube, BarChart3, Lightbulb, Pill };

export default function Biotechnology() {
  const { hash } = useLocation();
  const areas = getBiotechAreas(), pipeline = getPipeline(), chains = getImpactChains();
  const [stage, setStage] = useState(0);
  const [chain, setChain] = useState('covid');
  const active = chains.find((c) => c.id === chain)!;
  const cur = pipeline[stage];
  const CurIcon = ICONS[cur.icon];

  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, [hash]);

  return (
    <div>
      <PageHeader title="How Biotechnology Changed Disease Research" subtitle="The tools that turned observation into molecular understanding, and understanding into medicines." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {areas.map((a) => {
          const Icon = ICONS[a.icon] ?? Dna;
          const hot = hash === `#${a.id}`;
          return (
            <div key={a.id} id={a.id} className="scroll-mt-28"><Card className={cn('flex h-full flex-col p-5', hot && 'border-bio ring-2 ring-bio/20')}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-bio/10 text-bio"><Icon size={20} /></span>
              <h3 className="mt-4 font-semibold">{a.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{a.blurb}</p>
              <ul className="mt-3 space-y-1 text-xs text-muted">{a.examples.map((e) => <li key={e} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />{e}</li>)}</ul>
              <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                {a.diseaseIds.map((id) => <Link key={id} to={`/diseases/${id}`} className="chip !px-2.5 !py-1">{getDisease(id)?.name}</Link>)}
              </div>
            </Card></div>
          );
        })}
      </div>

      <Card className="mt-10 p-5 sm:p-7">
        <SectionTitle title="From sample to treatment" hint="Select a stage to read what happens there" />
        <ol className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-0">
          {pipeline.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.id} className="flex flex-1 flex-col items-center lg:flex-row">
                <button onClick={() => setStage(i)} aria-current={stage === i}
                  className={cn('flex w-full flex-1 items-center gap-3 rounded-2xl border p-3.5 text-left transition lg:flex-col lg:text-center', stage === i ? 'border-brand bg-brand/5 shadow-soft' : 'border-line hover:border-brand/40')}>
                  <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', stage === i ? 'bg-brand text-canvas' : 'bg-ink/5 text-muted')}><Icon size={18} /></span>
                  <span className="text-sm font-medium leading-tight">{s.title}</span>
                </button>
                {i < pipeline.length - 1 && (<><ChevronRight className="mx-1 hidden shrink-0 text-muted lg:block" size={18} /><ChevronDown className="my-0.5 text-muted lg:hidden" size={18} /></>)}
              </li>
            );
          })}
        </ol>
        <div className="mt-5 flex gap-4 rounded-2xl bg-ink/[.04] p-5">
          <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand sm:grid"><CurIcon size={22} /></span>
          <div><h3 className="font-semibold">{cur.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{cur.text}</p><Badge tone="accent" className="mt-3">Example: {cur.example}</Badge></div>
        </div>
      </Card>

      <Card className="mt-6 p-5 sm:p-7">
        <SectionTitle title="Disease to modern research" hint="Examples of how each link in the chain was identified" />
        <div className="mb-5 flex flex-wrap gap-2">{chains.map((c) => <Chip key={c.id} active={chain === c.id} onClick={() => setChain(c.id)}>{c.label}</Chip>)}</div>
        <FlowChain nodes={active.nodes} />
      </Card>
    </div>
  );
}
