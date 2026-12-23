import { useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, Menu, Moon, PanelLeft, Sun, Search as SearchIcon, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { searchAll } from '../../services/dataService';
import { Badge, Tooltip } from '../ui';
import { cn } from '../../lib/utils';

const NOTES = [
  { t: 'New milestone added', d: 'Malaria vaccine R21/Matrix-M added to the vaccine table.', time: 'Demo' },
  { t: 'Data verification flag', d: 'Several historical outbreak figures are marked as estimates.', time: 'Demo' },
  { t: 'Research digest', d: 'Biotechnology page now links CRISPR milestones to diseases.', time: 'Demo' },
];

export default function Topbar({ onMenu, onToggleCollapse }: { onMenu: () => void; onToggleCollapse: () => void }) {
  const { isDark, toggleTheme, settings } = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const [bell, setBell] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setFocus(false);
      if (!bellRef.current?.contains(e.target as Node)) setBell(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); wrap.current?.querySelector('input')?.focus(); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  const quick = q.trim() ? searchAll(q).slice(0, 6) : [];
  const submit = () => { if (!q.trim()) return; nav(`/search?q=${encodeURIComponent(q.trim())}`); setFocus(false); };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-line bg-canvas/85 px-3 backdrop-blur-xl sm:gap-3 sm:px-6">
      <button aria-label="Open menu" onClick={onMenu} className="rounded-xl p-2 text-muted hover:bg-ink/5 md:hidden"><Menu size={20} /></button>
      <button aria-label="Toggle sidebar" onClick={onToggleCollapse} className="hidden rounded-xl p-2 text-muted hover:bg-ink/5 md:block"><PanelLeft size={20} /></button>

      <div ref={wrap} className="relative max-w-xl flex-1">
        <SearchIcon size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Search diseases, pathogens, treatments..." aria-label="Global search" className="input !rounded-full pl-10 pr-14" />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] text-muted sm:block">Ctrl K</kbd>
        {focus && q.trim() && (
          <div className="card absolute left-0 right-0 top-12 z-40 animate-pop overflow-hidden p-1.5 shadow-lift">
            {quick.length === 0 ? (
              <p className="px-3 py-4 text-center text-sm text-muted">No matches for "{q}"</p>
            ) : (
              <>
                {quick.map((h) => (
                  <Link key={h.group + h.id} to={h.path} onClick={() => { setFocus(false); setQ(''); }} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-brand/5">
                    <Badge tone="brand" className="w-24 shrink-0 justify-center">{h.group}</Badge>
                    <span className="truncate text-sm font-medium">{h.title}</span>
                  </Link>
                ))}
                <button onClick={submit} className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-brand hover:bg-brand/5">
                  See all results <ArrowUpRight size={15} />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Tooltip text={isDark ? 'Light theme' : 'Dark theme'}>
          <button aria-label="Toggle theme" onClick={toggleTheme} className="rounded-xl p-2 text-muted hover:bg-ink/5 hover:text-ink">{isDark ? <Sun size={19} /> : <Moon size={19} />}</button>
        </Tooltip>
        <div ref={bellRef} className="relative">
          <button aria-label="Notifications" aria-expanded={bell} onClick={() => setBell((b) => !b)} className="relative rounded-xl p-2 text-muted hover:bg-ink/5 hover:text-ink">
            <Bell size={19} />
            {settings.notifyResearch && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent ring-2 ring-canvas" />}
          </button>
          {bell && (
            <div className="card absolute right-0 top-12 z-40 w-80 max-w-[85vw] animate-pop p-2 shadow-lift">
              <p className="px-3 py-2 text-sm font-semibold">Notifications</p>
              {NOTES.map((n) => (
                <div key={n.t} className="rounded-xl px-3 py-2.5 hover:bg-brand/5">
                  <div className="flex items-center justify-between gap-2"><p className="text-sm font-medium">{n.t}</p><span className="text-[11px] text-muted">{n.time}</span></div>
                  <p className="mt-0.5 text-xs text-muted">{n.d}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <Link to="/settings" aria-label="Profile and settings" className={cn('ml-1 flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-1 shadow-soft sm:pr-3')}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-semibold text-canvas">{(settings.name || 'U').split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()}</span>
          <span className="hidden max-w-[110px] truncate text-sm font-medium sm:block">{settings.name}</span>
        </Link>
      </div>
    </header>
  );
}
