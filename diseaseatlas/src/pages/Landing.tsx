import { Link } from 'react-router-dom';
import { ArrowRight, Microscope, History, Globe, Syringe, Dna, Sparkles, Bug, ChevronRight, ChevronDown, AlertTriangle } from 'lucide-react';
import Logo from '../components/layout/Logo';
import DnaHelix from '../components/visuals/DnaHelix';
import MolecularBackdrop from '../components/visuals/MolecularBackdrop';
import { useApp } from '../context/AppContext';
import { Moon, Sun } from 'lucide-react';

const STATS = [
  { v: '500+', l: 'Diseases' },
  { v: '1,000+', l: 'Historical Events' },
  { v: '200+', l: 'Scientific Discoveries' },
  { v: '150+', l: 'Vaccines & Treatments' },
];
const JOURNEY = [
  ['Historical Disease', 'A pattern of illness is recorded'],
  ['Pathogen Discovery', 'A microbe or cause is identified'],
  ['Biological Research', 'Mechanisms are studied in the lab'],
  ['Treatment', 'Drugs and therapies are developed'],
  ['Vaccine', 'Prevention at population scale'],
  ['Modern Research', 'Genomics, AI and gene editing'],
];
const FEATURES = [
  { icon: Microscope, t: 'Disease Explorer', d: 'Search and filter diseases by category, pathogen, transmission and available interventions.', to: '/diseases' },
  { icon: History, t: 'Historical Timeline', d: 'Move from ancient records to modern biotechnology in one interactive timeline.', to: '/timeline' },
  { icon: Globe, t: 'Outbreak Explorer', d: 'See where and when major outbreaks occurred, with clear marks for uncertain data.', to: '/outbreaks' },
  { icon: Syringe, t: 'Treatment & Vaccine History', d: 'Follow how therapies and vaccines developed across eras.', to: '/treatments' },
  { icon: Dna, t: 'Biotechnology Connections', d: 'Link genomics, gene editing and protein engineering to the diseases they changed.', to: '/biotechnology' },
  { icon: Sparkles, t: 'AI Research Assistant', d: 'Ask natural-language questions and see which sources an answer draws on.', to: '/assistant' },
];

export default function Landing() {
  const { isDark, toggleTheme } = useApp();
  return (
    <div className="min-h-screen bg-canvas">
      <header className="relative z-20 mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo to="/" />
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex" aria-label="Landing">
          <a href="#journey" className="hover:text-ink">How it connects</a>
          <a href="#features" className="hover:text-ink">Features</a>
          <Link to="/timeline" className="hover:text-ink">Timeline</Link>
        </nav>
        <div className="flex items-center gap-2">
          <button aria-label="Toggle theme" onClick={toggleTheme} className="rounded-xl p-2 text-muted hover:bg-ink/5">{isDark ? <Sun size={19} /> : <Moon size={19} />}</button>
          <Link to="/dashboard" className="btn-primary !py-2">Open dashboard</Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <MolecularBackdrop />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:pb-28 lg:pt-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-bio" /> Prototype with demonstration data
            </div>
            <h1 className="max-w-3xl text-[2.5rem] font-semibold leading-[1.05] sm:text-6xl">
              Explore the History of Disease. Understand the Science Behind It.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              An interactive biotechnology knowledge platform connecting historical diseases, outbreaks, treatments, vaccines, pathogens and scientific discoveries.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/diseases" className="btn-primary !px-6 !py-3.5 text-base">Explore Diseases <ArrowRight size={18} /></Link>
              <Link to="/timeline" className="btn-outline !px-6 !py-3.5 text-base">View Research Timeline</Link>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="absolute inset-y-[-24px] left-1/2 w-52 -translate-x-1/2 opacity-90"><DnaHelix className="h-full w-full" height={560} /></div>
            <div className="glass relative ml-auto mt-8 w-64 animate-float rounded-2xl p-4 shadow-lift">
              <p className="text-xs font-medium text-muted">Discovery timeline</p>
              <svg viewBox="0 0 200 60" className="mt-2 w-full" fill="none" aria-hidden>
                <path d="M2 52 C 30 50, 50 48, 70 40 S 110 30, 130 20 S 175 6, 198 4" stroke="rgb(var(--accent))" strokeWidth="2.2" strokeLinecap="round" />
                {[[70, 40], [130, 20], [198, 4]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.6" fill="rgb(var(--brand))" />)}
              </svg>
              <div className="mt-2 flex justify-between text-[11px] text-muted"><span>1796</span><span>1953</span><span>2020</span></div>
            </div>
            <div className="glass relative -ml-4 mt-6 w-60 rounded-2xl p-4 shadow-lift">
              <div className="flex items-center gap-2 text-sm font-medium"><Bug size={16} className="text-bio" /> Pathogen to treatment</div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">SARS-CoV-2 / spike protein / mRNA vaccine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-10 max-w-7xl px-5 sm:px-8">
        <div className="card relative z-10 grid grid-cols-2 divide-line p-2 md:grid-cols-4 md:divide-x">
          {STATS.map((s) => (
            <div key={s.l} className="px-5 py-5 md:py-6">
              <p className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">{s.v}</p>
              <p className="mt-1 text-sm text-muted">{s.l}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-muted"><AlertTriangle size={13} className="text-amber-500" />Demonstration statistics for a prototype. Values will come from a verified database.</p>
      </section>

      {/* Journey */}
      <section id="journey" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">From Past Discoveries to Modern Biotechnology</h2>
        <p className="mt-3 max-w-xl text-muted">Every disease on the platform is connected along the same path, so you can follow how knowledge grew.</p>
        <ol className="mt-10 flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
          {JOURNEY.map(([t, d], i) => (
            <li key={t} className="flex flex-1 flex-col items-center lg:flex-row">
              <div className="card card-hover h-full w-full flex-1 p-5">
                <p className="text-sm font-semibold">{t}</p>
                <p className="mt-1.5 text-sm leading-snug text-muted">{d}</p>
              </div>
              {i < JOURNEY.length - 1 && (<><ChevronRight className="mx-1 hidden shrink-0 text-accent lg:block" /><ChevronDown className="my-1 text-accent lg:hidden" /></>)}
            </li>
          ))}
        </ol>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8">
        <h2 className="text-3xl font-semibold sm:text-4xl">Built for exploring, comparing and citing</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.t} to={f.to} className="card card-hover group p-6">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-canvas"><f.icon size={21} /></div>
              <h3 className="text-lg font-semibold">{f.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.d}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">Open <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-canvas sm:px-14">
          <div className="pointer-events-none absolute -right-8 -top-10 w-40 rotate-12 opacity-30 sm:w-52"><DnaHelix height={420} className="h-full w-full" /></div>
          <h2 className="relative max-w-xl text-3xl font-semibold text-canvas sm:text-4xl">Start Exploring Disease History</h2>
          <p className="relative mt-3 max-w-lg text-canvas/70">Open the dashboard, pick a disease, and follow its path from first records to modern research.</p>
          <Link to="/dashboard" className="btn relative mt-7 bg-canvas text-ink hover:bg-canvas/90 !px-6 !py-3.5">Open dashboard <ArrowRight size={18} /></Link>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>DiseaseAtlas is an educational prototype. Content is demonstration data and must be verified before use in research or clinical contexts. It is not medical advice.</p>
          <p className="shrink-0">College project - CSE and Biotechnology</p>
        </div>
      </footer>
    </div>
  );
}
