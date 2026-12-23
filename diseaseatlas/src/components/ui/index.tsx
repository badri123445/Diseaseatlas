import { useEffect, type ReactNode, type ButtonHTMLAttributes, type ElementType } from 'react';
import { X, Search, Inbox, ChevronDown, AlertTriangle, History, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Confidence } from '../../types';

/* ---------- Surface ---------- */
export function Card({ className, children, hover, onClick }: { className?: string; children: ReactNode; hover?: boolean; onClick?: () => void }) {
  const Tag: ElementType = onClick ? 'button' : 'div';
  return (
    <Tag onClick={onClick} className={cn('card text-left', hover && 'card-hover', onClick && 'w-full cursor-pointer', className)}>
      {children}
    </Tag>
  );
}

const TONES = {
  brand: 'bg-brand/10 text-brand',
  accent: 'bg-accent/10 text-accent',
  bio: 'bg-bio/10 text-bio',
  amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  red: 'bg-red-500/10 text-red-700 dark:text-red-300',
  slate: 'bg-ink/5 text-muted',
};
export type Tone = keyof typeof TONES;
export function Badge({ tone = 'slate', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium', TONES[tone], className)}>{children}</span>;
}

export function ConfidenceBadge({ level }: { level: Confidence }) {
  if (level === 'Documented') return <Badge tone="bio"><ShieldCheck size={12} />Documented</Badge>;
  if (level === 'Historical estimate') return <Badge tone="amber"><History size={12} />Historical estimate</Badge>;
  return <Badge tone="red"><AlertTriangle size={12} />Data requires verification</Badge>;
}

export function StatusBadge({ status }: { status: string }) {
  const tone: Tone = status === 'Eradicated' ? 'bio' : status === 'Near eradication' ? 'accent' : status === 'Controlled' || status === 'Managed' ? 'brand' : status === 'Endemic' ? 'amber' : 'slate';
  return <Badge tone={tone}>{status}</Badge>;
}

/* ---------- Controls ---------- */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'brand' | 'outline' | 'ghost'; size?: 'sm' | 'md' };
export function Button({ variant = 'outline', size = 'md', className, ...p }: BtnProps) {
  return <button {...p} className={cn(`btn-${variant}`, size === 'sm' && '!px-3 !py-1.5 !text-xs', className)} />;
}

export function SearchInput({ value, onChange, placeholder, className, autoFocus }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string; autoFocus?: boolean }) {
  return (
    <div className={cn('relative', className)}>
      <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="input pl-10 pr-9" aria-label={placeholder} />
      {value && (
        <button aria-label="Clear search" onClick={() => onChange('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-ink"><X size={15} /></button>
      )}
    </div>
  );
}

export function SelectField({ label, value, onChange, options, className }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; className?: string }) {
  return (
    <label className={cn('block', className)}>
      <span className="label">{label}</span>
      <span className="relative block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="input appearance-none pr-9">
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
      </span>
    </label>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-surface p-1 thin-scroll">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={cn('whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition', value === t.id ? 'bg-ink text-canvas shadow-soft' : 'text-muted hover:text-ink')}>
          {t.label}{t.count !== undefined && <span className="ml-1.5 opacity-70">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return <button onClick={onClick} aria-pressed={active} className={cn('chip', active && 'chip-on')}>{children}</button>;
}

/* ---------- Layout helpers ---------- */
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h1 className="text-[1.75rem] font-semibold leading-tight sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1.5 text-[0.95rem] text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function SectionTitle({ title, hint, right }: { title: string; hint?: string; right?: ReactNode }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
      </div>
      {right}
    </div>
  );
}

export function SampleBanner({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-ink">
      <AlertTriangle size={17} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" />
      <p>{children}</p>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} aria-hidden />;
}

export function EmptyState({ title, text, action, icon: Icon = Inbox }: { title: string; text: string; action?: ReactNode; icon?: ElementType }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand"><Icon size={22} /></div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span role="tooltip" className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs font-medium text-canvas opacity-0 shadow-lift transition group-hover/tip:opacity-100 group-focus-within/tip:opacity-100">
        {text}
      </span>
    </span>
  );
}

/* ---------- Overlays ---------- */
function useEsc(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [open, onClose]);
}

export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  useEsc(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <div className="card relative z-10 w-full max-w-lg animate-pop p-6 shadow-lift">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button aria-label="Close" onClick={onClose} className="rounded-lg p-1 text-muted hover:bg-ink/5 hover:text-ink"><X size={18} /></button>
        </div>
        <div className="text-sm text-muted">{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEsc(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-drawerIn flex-col border-l border-line bg-surface shadow-lift">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h3 className="text-base font-semibold">{title}</h3>
          <button aria-label="Close panel" onClick={onClose} className="rounded-lg p-1.5 text-muted hover:bg-ink/5 hover:text-ink"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}

/* ---------- Responsive table: table on md+, stacked cards on mobile ---------- */
export interface Column<T> { key: string; header: string; render: (row: T) => ReactNode; primary?: boolean }
export function DataTable<T extends { id: string }>({ rows, columns }: { rows: T[]; columns: Column<T>[] }) {
  return (
    <>
      <div className="card hidden overflow-x-auto md:block thin-scroll">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              {columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.header}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line/70 last:border-0 hover:bg-brand/[.03]">
                {columns.map((c) => <td key={c.key} className={cn('px-4 py-3 align-top', c.primary && 'font-medium')}>{c.render(r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 md:hidden">
        {rows.map((r) => (
          <div key={r.id} className="card p-4">
            {columns.map((c) => (
              <div key={c.key} className={cn('flex justify-between gap-4 py-1 text-sm', c.primary && 'mb-1 border-b border-line pb-2 font-semibold')}>
                {!c.primary && <span className="shrink-0 text-muted">{c.header}</span>}
                <span className={cn(!c.primary && 'text-right')}>{c.render(r)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
