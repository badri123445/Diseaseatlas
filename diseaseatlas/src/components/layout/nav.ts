import { LayoutDashboard, Microscope, History, Globe, Syringe, Bug, Dna, BookOpen, Sparkles, Bookmark, Settings, LifeBuoy, type LucideIcon } from 'lucide-react';

export interface NavItem { to: string; label: string; icon: LucideIcon }
export const MAIN_NAV: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/diseases', label: 'Disease Explorer', icon: Microscope },
  { to: '/timeline', label: 'Disease Timeline', icon: History },
  { to: '/outbreaks', label: 'Outbreaks', icon: Globe },
  { to: '/treatments', label: 'Treatments & Vaccines', icon: Syringe },
  { to: '/pathogens', label: 'Pathogens', icon: Bug },
  { to: '/biotechnology', label: 'Biotechnology', icon: Dna },
  { to: '/research', label: 'Research', icon: BookOpen },
  { to: '/assistant', label: 'AI Assistant', icon: Sparkles },
  { to: '/saved', label: 'Saved Diseases', icon: Bookmark },
];
export const FOOT_NAV: NavItem[] = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help', icon: LifeBuoy },
];
