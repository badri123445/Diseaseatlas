import { Link } from 'react-router-dom';
import { PageHeader, Card } from '../components/ui';

const FAQ = [
  ['Is the data real?', 'The records are a curated demonstration dataset summarising well-known milestones. Dates, figures and attributions must be verified against the references shown before use in research.'],
  ['What do "Historical estimate" and "Data requires verification" mean?', 'Historical estimate marks information that scholars date or quantify with uncertainty. Data requires verification marks items whose cause or details are debated or not yet checked against primary sources.'],
  ['Where is my saved data stored?', 'In your browser local storage. It is not sent anywhere. Use Settings to export or clear it.'],
  ['How do I connect a real backend?', 'Replace the functions in src/services/dataService.ts for data and src/services/assistant.ts for the AI assistant. See the README.'],
  ['Keyboard shortcuts', 'Press Ctrl+K (or Cmd+K) to focus the global search. Press Escape to close panels and dialogs.'],
];

export default function Help() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Help" subtitle="Answers about the data, the prototype and how to use the platform." />
      <div className="space-y-3">{FAQ.map(([q, a]) => <Card key={q} className="p-5"><h3 className="font-semibold">{q}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{a}</p></Card>)}</div>
      <p className="mt-6 text-sm text-muted">Back to the <Link to="/dashboard" className="font-medium text-brand">dashboard</Link>.</p>
    </div>
  );
}
