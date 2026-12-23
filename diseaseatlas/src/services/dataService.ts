/**
 * DATA ACCESS LAYER
 * -----------------
 * Every page reads data through this file. Today it returns local demo data.
 * To connect a real database or REST API, replace the bodies of these functions
 * (and make them async, e.g. with TanStack Query). Pages and components do not
 * need to change their data shapes, because the types live in src/types.ts.
 */
import { diseases, categoryDistribution } from '../data/diseases';
import { timelineEvents } from '../data/timeline';
import { outbreaks, outbreakRegions } from '../data/outbreaks';
import { treatments, vaccines, evolutionStages } from '../data/therapies';
import { pathogens } from '../data/pathogens';
import { biotechAreas, pipeline, impactChains, research, researchTopics } from '../data/biotech';
import { matches } from '../lib/utils';
import type { Disease, Outbreak, Pathogen, ResearchItem } from '../types';

export const getDiseases = () => diseases;
export const getDisease = (id?: string): Disease | undefined => diseases.find((d) => d.id === id);
export const getTimelineEvents = () => timelineEvents;
export const getOutbreaks = () => outbreaks;
export const getOutbreak = (id?: string): Outbreak | undefined => outbreaks.find((o) => o.id === id);
export const getOutbreakRegions = () => outbreakRegions;
export const getTreatments = () => treatments;
export const getVaccines = () => vaccines;
export const getEvolutionStages = () => evolutionStages;
export const getPathogens = () => pathogens;
export const getPathogen = (id?: string): Pathogen | undefined => pathogens.find((p) => p.id === id);
export const getBiotechAreas = () => biotechAreas;
export const getPipeline = () => pipeline;
export const getImpactChains = () => impactChains;
export const getResearch = () => research;
export const getResearchItem = (id: string): ResearchItem | undefined => research.find((r) => r.id === id);
export const getResearchTopics = () => researchTopics;
export const getCategoryDistribution = () => categoryDistribution;
export const getOutbreaksForDisease = (id: string) => outbreaks.filter((o) => o.diseaseId === id);

/** Sample numbers for the dashboard. Replace with aggregate queries. */
export const getDashboardStats = () => [
  { key: 'diseases', label: 'Diseases Catalogued', value: 512, trend: 4.2, note: 'Across 6 categories' },
  { key: 'outbreaks', label: 'Historical Outbreaks', value: 1043, trend: 2.1, note: 'Documented and estimated' },
  { key: 'vaccines', label: 'Vaccines', value: 158, trend: 3.4, note: 'Licensed and historical' },
  { key: 'treatments', label: 'Treatments', value: 647, trend: 5.8, note: 'Drugs, devices, therapies' },
  { key: 'pathogens', label: 'Pathogens', value: 342, trend: 1.2, note: 'Viruses, bacteria, parasites' },
  { key: 'research', label: 'Research Discoveries', value: 215, trend: -0.6, note: 'Milestones recorded' },
] as const;

export type SearchGroup = 'Diseases' | 'Pathogens' | 'Outbreaks' | 'Treatments' | 'Vaccines' | 'Research' | 'Biotechnology';
export interface SearchHit { id: string; group: SearchGroup; title: string; category: string; description: string; path: string }
export const SEARCH_GROUPS: SearchGroup[] = ['Diseases', 'Pathogens', 'Outbreaks', 'Treatments', 'Vaccines', 'Research', 'Biotechnology'];

export function searchAll(q: string): SearchHit[] {
  if (!q.trim()) return [];
  const hits: SearchHit[] = [];
  diseases.forEach((d) => matches(q, d.name, d.pathogen, d.category, d.description, d.symptoms.join(' ')) &&
    hits.push({ id: d.id, group: 'Diseases', title: d.name, category: d.category, description: d.description, path: `/diseases/${d.id}` }));
  pathogens.forEach((p) => matches(q, p.name, p.type, p.diseases.join(' '), p.characteristics.join(' ')) &&
    hits.push({ id: p.id, group: 'Pathogens', title: p.name, category: p.type, description: `${p.genome}. ${p.characteristics[0]}.`, path: `/pathogens?open=${p.id}` }));
  outbreaks.forEach((o) => matches(q, o.name, o.disease, o.pathogen, o.region, o.significance) &&
    hits.push({ id: o.id, group: 'Outbreaks', title: o.name, category: `${o.startYear < 0 ? Math.abs(o.startYear) + ' BCE' : o.startYear}`, description: o.significance, path: `/outbreaks?open=${o.id}` }));
  treatments.forEach((t) => matches(q, t.name, t.disease, t.type, t.milestone) &&
    hits.push({ id: t.id, group: 'Treatments', title: t.name, category: t.disease, description: t.milestone, path: `/treatments?tab=treatments&q=${encodeURIComponent(t.name)}` }));
  vaccines.forEach((x) => matches(q, x.name, x.disease, x.type, x.target) &&
    hits.push({ id: x.id, group: 'Vaccines', title: x.name, category: x.disease, description: `${x.type}. ${x.note}`, path: `/treatments?tab=vaccines&q=${encodeURIComponent(x.name)}` }));
  research.forEach((r) => matches(q, r.title, r.topic, r.field, r.summary) &&
    hits.push({ id: r.id, group: 'Research', title: r.title, category: `${r.year}`, description: r.summary, path: `/research?q=${encodeURIComponent(r.title)}` }));
  biotechAreas.forEach((b) => matches(q, b.title, b.blurb, b.examples.join(' ')) &&
    hits.push({ id: b.id, group: 'Biotechnology', title: b.title, category: 'Technology', description: b.blurb, path: `/biotechnology#${b.id}` }));
  return hits;
}
