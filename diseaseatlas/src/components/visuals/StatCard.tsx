import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function StatCard({ icon: Icon, label, value, trend, note, tone }: { icon: LucideIcon; label: string; value: number; trend: number; note: string; tone: string }) {
  const up = trend >= 0;
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div className={cn('grid h-10 w-10 place-items-center rounded-xl', tone)}><Icon size={19} /></div>
        <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium', up ? 'bg-bio/10 text-bio' : 'bg-red-500/10 text-red-600 dark:text-red-300')}>
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{up ? '+' : ''}{trend}%
        </span>
      </div>
      <p className="mt-4 font-display text-3xl font-semibold tabular-nums">{value.toLocaleString()}</p>
      <p className="mt-0.5 text-sm font-medium">{label}</p>
      <p className="mt-0.5 text-xs text-muted">{note}</p>
    </div>
  );
}
