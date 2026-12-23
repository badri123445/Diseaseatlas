import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Send, Sparkles, Plus, MessageSquare, FileText, Trash2, History as HistoryIcon, X } from 'lucide-react';
import { Badge, Button } from '../components/ui';
import { askAssistant, SAMPLE_QUESTIONS } from '../services/assistant';
import { cn } from '../lib/utils';
import type { ChatMessage, Conversation } from '../types';

const KEY = 'da.chats';
const uid = () => Math.random().toString(36).slice(2, 10);
const load = (): Conversation[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; } };

const inline = (s: string): ReactNode[] => s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') ? <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong> : p));
function Rich({ text }: { text: string }) {
  return (
    <div className="space-y-2.5 text-[0.93rem] leading-relaxed">
      {text.split('\n\n').map((block, i) => {
        const lines = block.split('\n');
        if (lines.every((l) => l.startsWith('- '))) return <ul key={i} className="list-disc space-y-1 pl-5">{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={i} className="list-decimal space-y-1 pl-5">{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ''))}</li>)}</ol>;
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}

export default function AIAssistant() {
  const [chats, setChats] = useState<Conversation[]>(load);
  const [activeId, setActiveId] = useState<string | null>(() => load()[0]?.id ?? null);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [hist, setHist] = useState(false);
  const [srcMsg, setSrcMsg] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);

  const active = chats.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];
  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
  const sourcesFor = messages.find((m) => m.id === srcMsg) ?? lastAssistant;

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(chats.slice(0, 20))); } catch { /* ignore */ } }, [chats]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages.length, busy]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setInput('');
    const um: ChatMessage = { id: uid(), role: 'user', text: t };
    let cid = activeId;
    if (!cid || !active) {
      cid = uid();
      setChats((c) => [{ id: cid!, title: t.slice(0, 46), updated: Date.now(), messages: [um] }, ...c]);
      setActiveId(cid);
    } else {
      setChats((c) => c.map((x) => (x.id === cid ? { ...x, messages: [...x.messages, um], updated: Date.now() } : x)));
    }
    setBusy(true);
    const r = await askAssistant(t);
    const am: ChatMessage = { id: uid(), role: 'assistant', text: r.text, sources: r.sources, followUps: r.followUps };
    setChats((c) => c.map((x) => (x.id === cid ? { ...x, messages: [...x.messages, am], updated: Date.now() } : x)));
    setSrcMsg(am.id);
    setBusy(false);
  };

  const remove = (id: string) => { setChats((c) => c.filter((x) => x.id !== id)); if (activeId === id) setActiveId(null); };

  const History = (
    <div className="flex h-full flex-col">
      <Button variant="brand" className="m-3" onClick={() => { setActiveId(null); setHist(false); }}><Plus size={16} />New conversation</Button>
      <p className="px-4 pb-2 text-xs font-medium text-muted">Conversation history</p>
      <ul className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-3 thin-scroll">
        {chats.length === 0 && <li className="px-3 py-4 text-sm text-muted">Your conversations will appear here.</li>}
        {chats.map((c) => (
          <li key={c.id} className="group flex items-center">
            <button onClick={() => { setActiveId(c.id); setHist(false); }} className={cn('flex min-w-0 flex-1 items-center gap-2 rounded-xl px-3 py-2 text-left text-sm', c.id === activeId ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-ink/5')}>
              <MessageSquare size={14} className="shrink-0" /><span className="truncate">{c.title}</span>
            </button>
            <button aria-label="Delete conversation" onClick={() => remove(c.id)} className="rounded-lg p-1.5 text-muted opacity-0 hover:text-red-500 group-hover:opacity-100 focus:opacity-100"><Trash2 size={14} /></button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2.5 text-3xl font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-accent"><Sparkles size={20} /></span>BioAI Research Assistant</h1>
          <p className="mt-1.5 text-muted">Explore disease knowledge using natural-language questions.</p>
        </div>
        <Button className="lg:hidden" onClick={() => setHist(true)}><HistoryIcon size={16} />History</Button>
      </div>

      <div className="grid h-[calc(100vh-15rem)] min-h-[520px] gap-4 lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_300px]">
        <aside className="card hidden overflow-hidden lg:block">{History}</aside>

        <section className="card flex min-h-0 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6 thin-scroll" aria-live="polite">
            {messages.length === 0 ? (
              <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center text-center">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"><Sparkles size={26} /></div>
                <h2 className="mt-4 text-xl font-semibold">Ask about disease history or biotechnology</h2>
                <p className="mt-1 text-sm text-muted">Answers come from the demo knowledge base and show the records they draw on.</p>
                <div className="mt-6 grid w-full gap-2">
                  {SAMPLE_QUESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-xl border border-line px-4 py-3 text-left text-sm transition hover:border-brand/50 hover:bg-brand/5">{s}</button>)}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className={cn('flex', m.role === 'user' && 'justify-end')}>
                  <div className={cn('max-w-[88%] rounded-2xl px-4 py-3', m.role === 'user' ? 'bg-ink text-canvas' : 'border border-line bg-surface')}>
                    {m.role === 'user' ? <p className="text-sm">{m.text}</p> : (
                      <>
                        <Rich text={m.text} />
                        {m.sources && <button onClick={() => setSrcMsg(m.id)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand xl:hidden"><FileText size={13} />{m.sources.length} sources</button>}
                        {m.followUps && m.id === lastAssistant?.id && !busy && (
                          <div className="mt-3 flex flex-wrap gap-2">{m.followUps.map((f) => <button key={f} onClick={() => send(f)} className="chip">{f}</button>)}</div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
            {busy && <div className="flex"><div className="typing flex gap-1 rounded-2xl border border-line px-4 py-3" aria-label="Assistant is thinking"><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-accent" /></div></div>}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-line p-3 sm:p-4">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question about diseases, vaccines or biotechnology..." aria-label="Message" className="input" />
            <Button variant="brand" type="submit" disabled={!input.trim() || busy} aria-label="Send"><Send size={17} /></Button>
          </form>
        </section>

        <aside className="card hidden overflow-y-auto p-4 xl:block">
          <h3 className="flex items-center gap-2 text-sm font-semibold"><FileText size={15} className="text-accent" />Sources and references</h3>
          <SourceList msg={sourcesFor} />
        </aside>
      </div>

      {hist && (
        <div className="fixed inset-0 z-[80] lg:hidden"><div className="absolute inset-0 bg-ink/30" onClick={() => setHist(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-surface shadow-lift"><button aria-label="Close history" onClick={() => setHist(false)} className="absolute right-2 top-2 rounded-lg p-1.5 text-muted"><X size={16} /></button><div className="pt-8">{History}</div></div>
        </div>
      )}
      {srcMsg && sourcesFor && (
        <div className="fixed inset-x-3 bottom-20 z-[80] xl:hidden"><div className="card p-4 shadow-lift"><div className="mb-1 flex items-center justify-between"><h3 className="text-sm font-semibold">Sources</h3><button aria-label="Close sources" onClick={() => setSrcMsg(null)}><X size={16} /></button></div><SourceList msg={sourcesFor} /></div></div>
      )}
      <p className="mt-3 text-xs text-muted">Prototype: replies are scripted. Connect a real RAG backend in src/services/assistant.ts.</p>
    </div>
  );
}

function SourceList({ msg }: { msg?: ChatMessage }) {
  if (!msg?.sources) return <p className="mt-3 text-sm text-muted">Sources for each answer will appear here.</p>;
  return (
    <ul className="mt-3 space-y-2">
      {msg.sources.map((s) => (
        <li key={s.title}>
          {s.path ? <Link to={s.path} className="block rounded-xl border border-line p-3 transition hover:border-brand/40"><Badge tone="accent">{s.type}</Badge><p className="mt-1.5 text-sm font-medium">{s.title}</p></Link>
            : <div className="rounded-xl border border-line p-3"><Badge tone="accent">{s.type}</Badge><p className="mt-1.5 text-sm font-medium">{s.title}</p></div>}
        </li>
      ))}
    </ul>
  );
}
