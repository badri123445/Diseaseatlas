export type Category = 'Infectious' | 'Genetic' | 'Autoimmune' | 'Neurological' | 'Cardiovascular' | 'Other';
export type PathogenType = 'Virus' | 'Bacterium' | 'Parasite' | 'Fungus' | 'Other agent' | 'Not applicable';
export type TransmissionGroup =
  | 'Airborne'
  | 'Vector-borne'
  | 'Waterborne / Foodborne'
  | 'Bloodborne / Sexual'
  | 'Contact / Zoonotic'
  | 'Inherited / Non-communicable';
export type Confidence = 'Documented' | 'Historical estimate' | 'Data requires verification';
export type DiseaseStatus = 'Eradicated' | 'Near eradication' | 'Ongoing' | 'Endemic' | 'Controlled' | 'Managed';

export interface Ref { title: string; source: string; url?: string }

export interface HistoryItem {
  year: number;
  title: string;
  detail: string;
  type: 'Record' | 'Discovery' | 'Outbreak' | 'Event';
  confidence: Confidence;
}

export interface Disease {
  id: string;
  name: string;
  category: Category;
  pathogenId?: string;
  pathogen: string;
  pathogenType: PathogenType;
  firstRecord: string;
  firstRecordConfidence: Confidence;
  sortYear: number;
  transmission: string;
  transmissionGroup: TransmissionGroup;
  status: DiseaseStatus;
  statusNote: string;
  hasVaccine: boolean;
  hasTreatment: boolean;
  researchScore: number; // demo value 0-100
  updated: string; // demo ISO date
  description: string;
  cause: string;
  symptoms: string[];
  risk: string[];
  prevention: string[];
  history: HistoryItem[];
  biology: { organism: string; characteristics: string[]; molecules: string[] };
  treatmentEvolution: { stage: 'Historical' | 'Early scientific' | 'Modern'; period: string; title: string; detail: string }[];
  treatmentSummary: string;
  vaccine: { availability: string; milestone: string; breakthrough: string; status: string };
  biotech: string[];
  research: { milestones: string[]; current: string[]; topics: string[] };
  refs: Ref[];
}

export type EventKind = 'Disease' | 'Discovery' | 'Vaccine' | 'Treatment' | 'Biotechnology';
export interface TimelineEvent {
  id: string;
  year: number;
  kind: EventKind;
  title: string;
  who: string;
  importance: string;
  biotech: string;
  diseaseId?: string;
  confidence: Confidence;
}

export interface Outbreak {
  id: string;
  name: string;
  diseaseId?: string;
  disease: string;
  pathogen: string;
  startYear: number;
  endYear?: number;
  region: 'Europe' | 'Asia' | 'Africa' | 'Americas' | 'Global';
  regions: string[];
  lat: number;
  lon: number;
  scale: string; // text, never presented as an exact number unless documented
  significance: string;
  confidence: Confidence;
  source: string;
}

export interface Treatment {
  id: string; disease: string; diseaseId: string; name: string; type: string; period: string; status: string; milestone: string;
}
export interface Vaccine {
  id: string; disease: string; diseaseId: string; name: string; year: string; type: string; target: string; status: string; note: string;
}

export interface Pathogen {
  id: string;
  name: string;
  type: Exclude<PathogenType, 'Not applicable'>;
  diseases: string[];
  diseaseIds: string[];
  characteristics: string[];
  genome: string;
  transmission: string;
  research: string[];
  target: string;
  interventions: string[];
}

export interface ResearchItem {
  id: string; title: string; year: number; topic: string; field: string;
  group: 'Recent' | 'Historical' | 'Biotechnology' | 'Vaccine' | 'Drug';
  summary: string; ref: string; diseaseId?: string;
}

export interface BiotechArea { id: string; title: string; icon: string; blurb: string; examples: string[]; diseaseIds: string[] }
export interface PipelineStage { id: string; title: string; icon: string; text: string; example: string }

export interface AssistantReply { text: string; sources: { title: string; type: string; path?: string }[]; followUps: string[] }
export interface ChatMessage { id: string; role: 'user' | 'assistant'; text: string; sources?: AssistantReply['sources']; followUps?: string[] }
export interface Conversation { id: string; title: string; updated: number; messages: ChatMessage[] }
