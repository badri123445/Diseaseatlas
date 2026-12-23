import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, SearchX } from 'lucide-react';
import { PageHeader, SearchInput, SelectField, Button, EmptyState, Skeleton } from '../components/ui';
import DiseaseCard from '../components/DiseaseCard';
import { getDiseases } from '../services/dataService';
import { PERIODS, matches } from '../lib/utils';
import { useLoading } from '../hooks/useLoading';

const ALL = 'all';
const opt = (label: string, items: string[]) => [{ value: ALL, label }, ...items.map((i) => ({ value: i, label: i }))];

export default function DiseaseExplorer() {
  const [params] = useSearchParams();
  const loading = useLoading(500);
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState(ALL);
  const [period, setPeriod] = useState(ALL);
  const [ptype, setPtype] = useState(ALL);
  const [trans, setTrans] = useState(ALL);
  const [vac, setVac] = useState(ALL);
  const [tre, setTre] = useState(ALL);
  const [sort, setSort] = useState('alpha');
  const [open, setOpen] = useState(false);

  const all = getDiseases();
  const results = useMemo(() => {
    const p = PERIODS.find((x) => x.id === period);
    const list = all.filter((d) =>
      matches(q, d.name, d.pathogen, d.category, d.pathogenType, d.transmission, d.symptoms.join(' '), d.description) &&
      (cat === ALL || d.category === cat) &&
      (!p || (d.sortYear >= p.from && d.sortYear <= p.to)) &&
      (ptype === ALL || d.pathogenType === ptype) &&
      (trans === ALL || d.transmissionGroup === trans) &&
      (vac === ALL || (vac === 'yes') === d.hasVaccine) &&
      (tre === ALL || (tre === 'yes') === d.hasTreatment));
    const sorters: Record<string, (a: typeof list[0], b: typeof list[0]) => number> = {
      alpha: (a, b) => a.name.localeCompare(b.name),
      historical: (a, b) => a.sortYear - b.sortYear,
      researched: (a, b) => b.researchScore - a.researchScore,
      updated: (a, b) => b.updated.localeCompare(a.updated),
    };
    return [...list].sort(sorters[sort]);
  }, [all, q, cat, period, ptype, trans, vac, tre, sort]);

  const active = [cat, period, ptype, trans, vac, tre].filter((x) => x !== ALL).length + (q ? 1 : 0);
  const reset = () => { setQ(''); setCat(ALL); setPeriod(ALL); setPtype(ALL); setTrans(ALL); setVac(ALL); setTre(ALL); };

  const filters = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <SelectField label="Disease category" value={cat} onChange={setCat} options={opt('All categories', ['Infectious', 'Genetic', 'Autoimmune', 'Neurological', 'Cardiovascular', 'Other'])} />
      <SelectField label="Time period (first record)" value={period} onChange={setPeriod} options={[{ value: ALL, label: 'All periods' }, ...PERIODS.map((p) => ({ value: p.id, label: p.label }))]} />
      <SelectField label="Pathogen type" value={ptype} onChange={setPtype} options={opt('All types', ['Virus', 'Bacterium', 'Parasite', 'Fungus', 'Not applicable'])} />
      <SelectField label="Transmission" value={trans} onChange={setTrans} options={opt('All routes', ['Airborne', 'Vector-borne', 'Waterborne / Foodborne', 'Bloodborne / Sexual', 'Contact / Zoonotic', 'Inherited / Non-communicable'])} />
      <SelectField label="Vaccine availability" value={vac} onChange={setVac} options={[{ value: ALL, label: 'Any' }, { value: 'yes', label: 'Vaccine available' }, { value: 'no', label: 'No vaccine' }]} />
      <SelectField label="Treatment availability" value={tre} onChange={setTre} options={[{ value: ALL, label: 'Any' }, { value: 'yes', label: 'Treatment available' }, { value: 'no', label: 'No specific treatment' }]} />
    </div>
  );

  return (
    <div>
      <PageHeader title="Disease Explorer" subtitle="Search the catalogue and open a disease to see its history, biology and treatment evolution." />
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput value={q} onChange={setQ} placeholder="Search by disease name, pathogen, symptom or category..." className="flex-1" />
          <Button className="sm:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open}><SlidersHorizontal size={16} />Filters{active > 0 && ` (${active})`}</Button>
        </div>
        <div className={`mt-4 ${open ? 'block' : 'hidden'} sm:block`}>{filters}</div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">{results.length} of {all.length} diseases{active > 0 && <button onClick={reset} className="ml-3 inline-flex items-center gap-1 font-medium text-brand"><X size={13} />Clear filters</button>}</p>
        <label className="flex items-center gap-2 text-sm text-muted">Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input !w-auto !py-2">
            <option value="alpha">Alphabetical</option><option value="historical">Historical</option><option value="researched">Most researched</option><option value="updated">Recently updated</option>
          </select>
        </label>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72" />)}</div>
        ) : results.length === 0 ? (
          <EmptyState icon={SearchX} title="No diseases match these filters" text="Try removing a filter or searching for a different term." action={<Button variant="brand" onClick={reset}>Clear all filters</Button>} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{results.map((d) => <DiseaseCard key={d.id} d={d} />)}</div>
        )}
      </div>
    </div>
  );
}
