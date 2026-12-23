import { useState, type ReactNode } from 'react';
import { Sun, Moon, Monitor, Download, Trash2 } from 'lucide-react';
import { PageHeader, Card, SectionTitle, Button, Modal } from '../components/ui';
import { useApp, type Theme } from '../context/AppContext';
import { downloadJson, cn } from '../lib/utils';

function Toggle({ label, hint, on, onChange }: { label: string; hint?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div><p className="text-sm font-medium">{label}</p>{hint && <p className="text-xs text-muted">{hint}</p>}</div>
      <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cn('relative h-6 w-11 shrink-0 rounded-full transition', on ? 'bg-brand' : 'bg-ink/20')}>
        <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', on ? 'left-[22px]' : 'left-0.5')} />
      </button>
    </div>
  );
}
const Block = ({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) => <Card className="p-5 sm:p-6"><SectionTitle title={title} hint={hint} />{children}</Card>;

export default function Settings() {
  const { settings, updateSettings, saved, clearSaved, toast } = useApp();
  const [confirm, setConfirm] = useState(false);
  const total = saved.diseases.length + saved.research.length + saved.timelines.length;
  const themes: { id: Theme; label: string; icon: typeof Sun }[] = [{ id: 'light', label: 'Light', icon: Sun }, { id: 'dark', label: 'Dark', icon: Moon }, { id: 'system', label: 'System', icon: Monitor }];

  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" subtitle="Profile, preferences and saved data. Everything is stored locally in your browser." />
      <div className="space-y-5">
        <Block title="Profile">
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="label">Full name</span><input className="input" value={settings.name} onChange={(e) => updateSettings({ name: e.target.value })} /></label>
            <label><span className="label">Email</span><input type="email" className="input" value={settings.email} onChange={(e) => updateSettings({ email: e.target.value })} /></label>
            <label className="sm:col-span-2"><span className="label">Institution</span><input className="input" value={settings.institution} onChange={(e) => updateSettings({ institution: e.target.value })} /></label>
          </div>
        </Block>

        <Block title="Theme">
          <div className="grid grid-cols-3 gap-3">
            {themes.map((t) => (
              <button key={t.id} onClick={() => updateSettings({ theme: t.id })} aria-pressed={settings.theme === t.id} className={cn('flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition', settings.theme === t.id ? 'border-brand bg-brand/5 text-brand' : 'border-line text-muted hover:border-brand/40')}>
                <t.icon size={20} />{t.label}
              </button>
            ))}
          </div>
        </Block>

        <Block title="Preferences">
          <div className="divide-y divide-line">
            <Toggle label="Show sample-data notices" hint="Banners that mark demonstration figures" on={settings.showSampleBanners} onChange={(v) => updateSettings({ showSampleBanners: v })} />
            <Toggle label="Reduce motion" hint="Turns off most animations" on={settings.reduceMotion} onChange={(v) => updateSettings({ reduceMotion: v })} />
          </div>
        </Block>

        <Block title="Notification settings">
          <div className="divide-y divide-line">
            <Toggle label="Outbreak updates" on={settings.notifyOutbreaks} onChange={(v) => updateSettings({ notifyOutbreaks: v })} />
            <Toggle label="New research milestones" on={settings.notifyResearch} onChange={(v) => updateSettings({ notifyResearch: v })} />
            <Toggle label="Weekly digest" on={settings.notifyDigest} onChange={(v) => updateSettings({ notifyDigest: v })} />
          </div>
        </Block>

        <Block title="Saved data" hint={`${saved.diseases.length} diseases, ${saved.research.length} research items, ${saved.timelines.length} timeline events`}>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => { downloadJson('diseaseatlas-saved.json', saved); toast('Saved data exported'); }}><Download size={16} />Export as JSON</Button>
            <Button disabled={!total} onClick={() => setConfirm(true)} className="hover:!border-red-500/50 hover:!text-red-600"><Trash2 size={16} />Clear saved data</Button>
          </div>
        </Block>

        <Block title="About DiseaseAtlas">
          <p className="text-sm leading-relaxed text-muted">DiseaseAtlas is an educational prototype that connects disease history with biotechnology. Version 1.0 uses local demonstration data, which must be verified against primary sources before use in research. Nothing here is medical advice.</p>
        </Block>
      </div>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Clear all saved data?" footer={<><Button onClick={() => setConfirm(false)}>Cancel</Button><Button variant="primary" onClick={() => { clearSaved(); setConfirm(false); }}>Clear saved data</Button></>}>
        This removes {total} saved items from this browser. This cannot be undone.
      </Modal>
    </div>
  );
}
