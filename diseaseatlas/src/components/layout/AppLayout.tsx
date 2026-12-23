import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Microscope, History, Sparkles, MoreHorizontal } from 'lucide-react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { cn } from '../../lib/utils';

const BOTTOM = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/diseases', label: 'Diseases', icon: Microscope },
  { to: '/timeline', label: 'Timeline', icon: History },
  { to: '/assistant', label: 'Assistant', icon: Sparkles },
];

export default function AppLayout() {
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 1100);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => { setDrawer(false); window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <div className="min-h-screen">
      {/* Desktop / tablet sidebar */}
      <aside className={cn('fixed inset-y-0 left-0 z-40 hidden border-r border-line transition-[width] duration-300 md:block', collapsed ? 'w-[76px]' : 'w-64')}>
        <Sidebar collapsed={collapsed} />
      </aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[70] md:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-72 shadow-lift">
            <Sidebar collapsed={false} onNavigate={() => setDrawer(false)} onClose={() => setDrawer(false)} />
          </div>
        </div>
      )}

      <div className={cn('transition-[padding] duration-300', collapsed ? 'md:pl-[76px]' : 'md:pl-64')}>
        <Topbar onMenu={() => setDrawer(true)} onToggleCollapse={() => setCollapsed((c) => !c)} />
        <main key={pathname} className="mx-auto max-w-[1360px] animate-pageIn px-4 pb-28 pt-6 sm:px-6 md:pb-12 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
        {BOTTOM.map((b) => (
          <NavLink key={b.to} to={b.to} className={({ isActive }) => cn('flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium', isActive ? 'text-brand' : 'text-muted')}>
            <b.icon size={20} />{b.label}
          </NavLink>
        ))}
        <button onClick={() => setDrawer(true)} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-muted"><MoreHorizontal size={20} />More</button>
      </nav>
    </div>
  );
}
