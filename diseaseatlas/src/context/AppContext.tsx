import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export type Theme = 'light' | 'dark' | 'system';
export interface Settings {
  name: string; email: string; institution: string; theme: Theme;
  notifyOutbreaks: boolean; notifyResearch: boolean; notifyDigest: boolean;
  showSampleBanners: boolean; reduceMotion: boolean;
}
export interface SavedState { diseases: string[]; research: string[]; timelines: string[] }
type ToastTone = 'success' | 'info' | 'warning';
interface ToastItem { id: number; message: string; tone: ToastTone }

const DEFAULT_SETTINGS: Settings = {
  name: 'Student Researcher', email: 'student@university.edu', institution: 'Department of Biotechnology',
  theme: 'light', notifyOutbreaks: true, notifyResearch: true, notifyDigest: false, showSampleBanners: true, reduceMotion: false,
};
const DEFAULT_SAVED: SavedState = { diseases: [], research: [], timelines: [] };

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? ({ ...initial, ...JSON.parse(raw) } as T) : initial;
    } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } }, [key, value]);
  return [value, setValue] as const;
}

interface Ctx {
  settings: Settings; updateSettings: (p: Partial<Settings>) => void;
  isDark: boolean; toggleTheme: () => void;
  saved: SavedState; isSaved: (kind: keyof SavedState, id: string) => boolean;
  toggleSaved: (kind: keyof SavedState, id: string, label?: string) => void; clearSaved: () => void;
  toast: (message: string, tone?: ToastTone) => void;
}
const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useStored<Settings>('da.settings', DEFAULT_SETTINGS);
  const [saved, setSaved] = useStored<SavedState>('da.saved', DEFAULT_SAVED);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const fn = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);

  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && systemDark);
  useEffect(() => { document.documentElement.classList.toggle('dark', isDark); }, [isDark]);
  useEffect(() => { document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion); }, [settings.reduceMotion]);

  const toast = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const value = useMemo<Ctx>(() => ({
    settings,
    updateSettings: (p) => setSettings((s) => ({ ...s, ...p })),
    isDark,
    toggleTheme: () => setSettings((s) => ({ ...s, theme: isDark ? 'light' : 'dark' })),
    saved,
    isSaved: (kind, id) => saved[kind].includes(id),
    toggleSaved: (kind, id, label) => {
      const has = saved[kind].includes(id);
      setSaved((s) => ({ ...s, [kind]: has ? s[kind].filter((x) => x !== id) : [...s[kind], id] }));
      toast(has ? `Removed${label ? ` ${label}` : ''} from saved` : `Saved${label ? ` ${label}` : ''}`, has ? 'info' : 'success');
    },
    clearSaved: () => { setSaved(DEFAULT_SAVED); toast('Saved items cleared', 'info'); },
    toast,
  }), [settings, saved, isDark, toast, setSettings, setSaved]);

  const icons = { success: CheckCircle2, info: Info, warning: AlertTriangle };
  const tones = { success: 'text-bio', info: 'text-brand', warning: 'text-amber-500' };

  return (
    <AppCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-20 right-4 z-[100] flex flex-col gap-2 md:bottom-6" role="status" aria-live="polite">
        {toasts.map((t) => {
          const Icon = icons[t.tone];
          return (
            <div key={t.id} className="pointer-events-auto flex max-w-sm animate-toastIn items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm shadow-lift">
              <Icon size={18} className={tones[t.tone]} />
              <span className="flex-1">{t.message}</span>
              <button aria-label="Dismiss" onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} className="text-muted hover:text-ink"><X size={14} /></button>
            </div>
          );
        })}
      </div>
    </AppCtx.Provider>
  );
}
