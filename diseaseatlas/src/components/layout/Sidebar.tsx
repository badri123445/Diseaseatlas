import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import Logo from './Logo';
import { MAIN_NAV, FOOT_NAV, type NavItem } from './nav';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

function Item({ item, collapsed, onNavigate, badge }: { item: NavItem; collapsed: boolean; onNavigate?: () => void; badge?: number }) {
  const Icon = item.icon;
  return (
    <NavLink to={item.to} onClick={onNavigate} title={collapsed ? item.label : undefined}
      className={({ isActive }) => cn('group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition', collapsed && 'justify-center px-0',
        isActive ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-ink/5 hover:text-ink')}>
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-brand" />}
          <Icon size={19} className="shrink-0" />
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {!collapsed && !!badge && <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] text-brand">{badge}</span>}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ collapsed, onNavigate, onClose }: { collapsed: boolean; onNavigate?: () => void; onClose?: () => void }) {
  const { saved } = useApp();
  const savedCount = saved.diseases.length;
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className={cn('flex h-16 items-center border-b border-line px-4', collapsed ? 'justify-center' : 'justify-between')}>
        <Logo collapsed={collapsed} />
        {onClose && <button aria-label="Close menu" onClick={onClose} className="rounded-lg p-1.5 text-muted hover:bg-ink/5"><X size={18} /></button>}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 thin-scroll" aria-label="Main">
        {MAIN_NAV.map((i) => <Item key={i.to} item={i} collapsed={collapsed} onNavigate={onNavigate} badge={i.to === '/saved' ? savedCount : undefined} />)}
      </nav>
      <div className="space-y-1 border-t border-line p-3">
        {FOOT_NAV.map((i) => <Item key={i.to} item={i} collapsed={collapsed} onNavigate={onNavigate} />)}
      </div>
    </div>
  );
}
