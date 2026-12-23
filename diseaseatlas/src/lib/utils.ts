export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export const formatYear = (y: number) => (y < 0 ? `${Math.abs(y)} BCE` : `${y}`);

export const ERAS = [
  { id: 'ancient', label: 'Ancient History', short: 'Ancient', from: -100000, to: 1499 },
  { id: '1500s', label: '1500s', short: '1500s', from: 1500, to: 1599 },
  { id: '1600s', label: '1600s', short: '1600s', from: 1600, to: 1699 },
  { id: '1700s', label: '1700s', short: '1700s', from: 1700, to: 1799 },
  { id: '1800s', label: '1800s', short: '1800s', from: 1800, to: 1899 },
  { id: '1900s', label: '1900s', short: '1900s', from: 1900, to: 1999 },
  { id: '2000s', label: '2000s', short: '2000s', from: 2000, to: 2019 },
  { id: 'modern', label: 'Modern Biotechnology', short: '2020+', from: 2020, to: 3000 },
] as const;

export const eraOf = (year: number) => ERAS.find((e) => year >= e.from && year <= e.to)!;

export const PERIODS = [
  { id: 'pre1500', label: 'Before 1500', from: -100000, to: 1499 },
  { id: '1500-1799', label: '1500 - 1799', from: 1500, to: 1799 },
  { id: '1800s', label: '1800s', from: 1800, to: 1899 },
  { id: '1900s', label: '1900s', from: 1900, to: 1999 },
  { id: '2000+', label: '2000 and later', from: 2000, to: 3000 },
];

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const matches = (q: string, ...fields: (string | undefined)[]) => {
  const n = norm(q.trim());
  if (!n) return true;
  const hay = norm(fields.filter(Boolean).join(' '));
  return n.split(/\s+/).every((w) => hay.includes(w));
};

export const downloadJson = (name: string, data: unknown) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
};
