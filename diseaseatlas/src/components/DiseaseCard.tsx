import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ArrowRight, Bug, Clock, Share2 } from 'lucide-react';
import type { Disease } from '../types';
import { Badge, StatusBadge, Tooltip } from './ui';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

const catTone = { Infectious: 'brand', Genetic: 'bio', Autoimmune: 'accent', Neurological: 'slate', Cardiovascular: 'amber', Other: 'slate' } as const;

export default function DiseaseCard({ d }: { d: Disease }) {
  const { isSaved, toggleSaved } = useApp();
  const saved = isSaved('diseases', d.id);
  return (
    <article className="card card-hover group flex flex-col p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone={catTone[d.category]}>{d.category}</Badge>
          <StatusBadge status={d.status} />
        </div>
        <Tooltip text={saved ? 'Remove from saved' : 'Save disease'}>
          <button aria-label={saved ? `Remove ${d.name} from saved` : `Save ${d.name}`} aria-pressed={saved} onClick={() => toggleSaved('diseases', d.id, d.name)}
            className={cn('rounded-lg p-1.5 transition', saved ? 'text-brand' : 'text-muted hover:bg-ink/5 hover:text-ink')}>
            {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>
        </Tooltip>
      </div>
      <h3 className="text-lg font-semibold leading-snug">{d.name}</h3>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex gap-2"><Bug size={15} className="mt-0.5 shrink-0 text-accent" /><div><dt className="sr-only">Causative agent</dt><dd className="text-ink">{d.pathogen}</dd></div></div>
        <div className="flex gap-2"><Clock size={15} className="mt-0.5 shrink-0 text-accent" /><div><dt className="sr-only">First record</dt><dd className="line-clamp-2 text-muted">{d.firstRecord}</dd></div></div>
        <div className="flex gap-2"><Share2 size={15} className="mt-0.5 shrink-0 text-accent" /><div><dt className="sr-only">Transmission</dt><dd className="line-clamp-2 text-muted">{d.transmission}</dd></div></div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <Badge tone={d.hasVaccine ? 'bio' : 'slate'}>{d.hasVaccine ? 'Vaccine available' : 'No vaccine'}</Badge>
        <Badge tone={d.hasTreatment ? 'bio' : 'slate'}>{d.hasTreatment ? 'Treatment available' : 'No specific treatment'}</Badge>
      </div>
      <Link to={`/diseases/${d.id}`} className="btn-outline mt-5 w-full justify-between">View details <ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></Link>
    </article>
  );
}
