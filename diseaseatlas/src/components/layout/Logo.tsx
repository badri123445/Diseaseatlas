import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden>
      <rect width="36" height="36" rx="10" fill="rgb(var(--ink))" />
      <path d="M11 7c0 7 14 7 14 14s-14 7-14 8M25 7c0 7-14 7-14 14s14 7 14 8" stroke="rgb(var(--accent))" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M13 12h10M12 18h12M13 24h10" stroke="rgb(var(--canvas))" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export default function Logo({ collapsed, to = '/dashboard', className }: { collapsed?: boolean; to?: string; className?: string }) {
  return (
    <Link to={to} className={cn('flex items-center gap-2.5', className)} aria-label="DiseaseAtlas home">
      <LogoMark />
      {!collapsed && <span className="font-display text-xl font-semibold tracking-tight">Disease<span className="text-accent">Atlas</span></span>}
    </Link>
  );
}
