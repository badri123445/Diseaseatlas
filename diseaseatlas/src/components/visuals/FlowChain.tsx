import { ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

/** Chain of labelled nodes: horizontal on large screens, vertical on small screens (or always with `vertical`). */
export default function FlowChain({ nodes, className, vertical }: { nodes: readonly (readonly [string, string])[]; className?: string; vertical?: boolean }) {
  const accents = ['text-brand bg-brand/10', 'text-accent bg-accent/10', 'text-bio bg-bio/10', 'text-brand bg-brand/10', 'text-accent bg-accent/10'];
  return (
    <ol className={cn('flex flex-col items-stretch gap-1', !vertical && 'lg:flex-row lg:gap-0', className)}>
      {nodes.map(([label, value], i) => (
        <li key={label + i} className={cn('flex flex-1 flex-col items-center', !vertical && 'lg:flex-row')}>
          <div className="w-full flex-1 rounded-2xl border border-line bg-surface p-3.5 shadow-soft">
            <span className={cn('mb-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium', accents[i % accents.length])}>{label}</span>
            <p className="text-sm font-medium leading-snug">{value}</p>
          </div>
          {i < nodes.length - 1 && (
            <>
              {!vertical && <ChevronRight className="mx-1 hidden shrink-0 text-muted lg:block" size={18} />}
              <ChevronDown className={cn('my-0.5 shrink-0 text-muted', !vertical && 'lg:hidden')} size={18} />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
