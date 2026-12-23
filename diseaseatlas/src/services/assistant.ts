/**
 * AI ASSISTANT SERVICE (mock)
 * ---------------------------
 * `askAssistant` is the single integration point for a real backend.
 * To connect a RAG service, replace the body with something like:
 *
 *   const res = await fetch('/api/assistant', { method: 'POST', body: JSON.stringify({ question, history }) });
 *   return (await res.json()) as AssistantReply;
 *
 * The reply shape (text + sources + followUps) is what the UI already renders.
 */
import type { AssistantReply } from '../types';

export const SAMPLE_QUESTIONS = [
  'How did tuberculosis treatment evolve?',
  'What are the major discoveries related to vaccines?',
  'Compare two infectious diseases.',
  'Explain the biotechnology behind modern vaccine development.',
  'What important discoveries changed disease research?',
];

const KB: { keys: string[]; reply: AssistantReply }[] = [
  {
    keys: ['tuberculosis'],
    reply: {
      text: `Tuberculosis treatment moved through three broad phases.\n\n**Before the 1940s:** care relied on rest, nutrition and sanatoria. There was no curative drug.\n\n**Mid-20th century:** streptomycin entered clinical use in 1944, followed by isoniazid and rifampicin. Combining drugs made cure possible and reduced resistance.\n\n**Modern era:** molecular tests such as Xpert MTB/RIF (endorsed by WHO in 2010) detect resistance genes quickly, and bedaquiline (approved in 2012) added a new drug class for resistant disease.\n\nThis is a demo answer built from the platform's sample data. Verify details against the cited references.`,
      sources: [
        { title: 'Tuberculosis - disease record', type: 'Disease', path: '/diseases/tuberculosis' },
        { title: 'Streptomycin used against tuberculosis (1944)', type: 'Timeline', path: '/timeline' },
        { title: 'M. tuberculosis genome sequence (1998)', type: 'Research', path: '/research' },
      ],
      followUps: ['What is BCG and how was it developed?', 'How does genome sequencing help TB control?'],
    },
  },
  {
    keys: ['major discoveries', 'discoveries related to vaccines', 'vaccine discoveries', 'discoveries related'],
    reply: {
      text: `Key vaccine milestones in the sample dataset:\n\n- **1796:** Jenner's smallpox vaccination\n- **1885:** Pasteur's rabies vaccine\n- **1955 and 1961:** Salk and Sabin polio vaccines\n- **1963 and 1971:** measles vaccine, then the MMR combination\n- **2020:** nucleoside-modified mRNA vaccines authorised for COVID-19\n- **2021 and 2023:** WHO recommends the first two malaria vaccines\n\nEach step used the tools of its time, from cowpox material to cell culture to RNA engineering.`,
      sources: [
        { title: 'Smallpox - disease record', type: 'Disease', path: '/diseases/smallpox' },
        { title: 'Vaccines table', type: 'Vaccines', path: '/treatments?tab=vaccines' },
        { title: 'Timeline: Vaccine events', type: 'Timeline', path: '/timeline' },
      ],
      followUps: ['Explain the biotechnology behind modern vaccine development.'],
    },
  },
  {
    keys: ['compare'],
    reply: {
      text: `Here is a quick framework for comparing two infectious diseases, using measles and malaria as an example:\n\n- **Pathogen:** virus (measles) versus parasite (malaria)\n- **Transmission:** airborne versus mosquito-borne\n- **Prevention:** a highly effective vaccine since 1963 versus partially effective vaccines recommended since 2021\n- **Treatment:** supportive care versus artemisinin combination therapy\n\nOpen the Compare page to choose any two diseases from the catalogue.`,
      sources: [
        { title: 'Compare diseases', type: 'Tool', path: '/compare?a=measles&b=malaria' },
        { title: 'Measles - disease record', type: 'Disease', path: '/diseases/measles' },
        { title: 'Malaria - disease record', type: 'Disease', path: '/diseases/malaria' },
      ],
      followUps: ['How did tuberculosis treatment evolve?'],
    },
  },
  {
    keys: ['biotechnology behind', 'modern vaccine', 'mrna'],
    reply: {
      text: `Modern vaccine development typically follows these steps:\n\n1. **Genome sequencing** identifies the pathogen and its surface proteins.\n2. **Antigen selection** picks a target, such as the SARS-CoV-2 spike protein.\n3. **Platform choice:** recombinant protein, viral vector or mRNA in lipid nanoparticles.\n4. **Preclinical testing** in cells and animals.\n5. **Clinical trials** in phases to assess safety and efficacy.\n6. **Manufacturing and surveillance**, including genomic tracking of variants.\n\nThe mRNA platform shortened early development because the vaccine is designed from sequence data.`,
      sources: [
        { title: 'COVID-19 - biotechnology connection', type: 'Disease', path: '/diseases/covid-19' },
        { title: 'Biotechnology: Vaccines', type: 'Biotechnology', path: '/biotechnology#vaccines' },
        { title: 'mRNA vaccines authorised (2020)', type: 'Research', path: '/research' },
      ],
      followUps: ['What are the major discoveries related to vaccines?'],
    },
  },
  {
    keys: ['important discoveries', 'changed disease research', 'discoveries changed'],
    reply: {
      text: `Several discoveries changed how diseases are studied:\n\n- **Germ theory (1800s):** Snow, Pasteur and Koch tied diseases to specific causes.\n- **Antibiotics (1928 onward):** bacterial infections became treatable.\n- **Cell culture (1949):** viruses could be grown for research and vaccines.\n- **DNA structure, sequencing and PCR:** reading and amplifying genetic material.\n- **Genome projects:** from bacteria in 1995 to the human genome in 2003.\n- **CRISPR (2012) and AI structure prediction (2020):** precise editing and faster target discovery.`,
      sources: [
        { title: 'Evolution of Disease Knowledge', type: 'Timeline', path: '/timeline' },
        { title: 'Research discoveries', type: 'Research', path: '/research' },
      ],
      followUps: ['How did tuberculosis treatment evolve?'],
    },
  },
  {
    keys: ['hiv', 'aids'],
    reply: {
      text: `HIV research shows how quickly biotechnology can act on a new disease. The virus was identified in 1983, an antibody test followed in 1985, and zidovudine was approved in 1987. Combination therapy in 1996 made long-term control possible. Today, long-acting prevention and antibody-guided vaccine design are active research areas, but there is no licensed vaccine.`,
      sources: [{ title: 'HIV/AIDS - disease record', type: 'Disease', path: '/diseases/hiv-aids' }, { title: 'HIV-1 - pathogen record', type: 'Pathogen', path: '/pathogens?open=hiv-1' }],
      followUps: ['Explain the biotechnology behind modern vaccine development.'],
    },
  },
];

const FALLBACK: AssistantReply = {
  text: `I could not find a close match for that question in the demo knowledge base.\n\nTry asking about a disease in the catalogue (for example malaria or HIV/AIDS), about vaccine history, or about the biotechnology behind disease research. A connected backend would retrieve passages from a real literature database and cite them here.`,
  sources: [{ title: 'Disease Explorer', type: 'Tool', path: '/diseases' }, { title: 'Research discoveries', type: 'Research', path: '/research' }],
  followUps: SAMPLE_QUESTIONS.slice(0, 3),
};

export async function askAssistant(question: string): Promise<AssistantReply> {
  await new Promise((r) => setTimeout(r, 900 + Math.random() * 500));
  const q = question.toLowerCase();
  const hit = KB.find((e) => e.keys.some((k) => q.includes(k)));
  return hit ? hit.reply : FALLBACK;
}
