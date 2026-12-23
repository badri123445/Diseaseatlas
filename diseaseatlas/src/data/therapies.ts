import type { Treatment, Vaccine } from '../types';

let t = 0;
const tr = (disease: string, diseaseId: string, name: string, type: string, period: string, status: string, milestone: string): Treatment => ({ id: `tr-${++t}`, disease, diseaseId, name, type, period, status, milestone });
let v = 0;
const vx = (disease: string, diseaseId: string, name: string, year: string, type: string, target: string, status: string, note: string): Vaccine => ({ id: `vx-${++v}`, disease, diseaseId, name, year, type, target, status, note });

/** DEMO DATA. */
export const treatments: Treatment[] = [
  tr('Tuberculosis', 'tuberculosis', 'Streptomycin', 'Antibiotic', '1940s', 'Limited current use', 'First antibiotic with clear anti-TB activity'),
  tr('Tuberculosis', 'tuberculosis', 'Isoniazid', 'Antibiotic', '1950s', 'In clinical use', 'Cornerstone of first-line regimens'),
  tr('Tuberculosis', 'tuberculosis', 'Rifampicin', 'Antibiotic', '1960s', 'In clinical use', 'Shortened treatment duration; target is RNA polymerase'),
  tr('Tuberculosis', 'tuberculosis', 'Bedaquiline', 'Targeted antibiotic', '2012', 'In clinical use', 'New class targeting ATP synthase for drug-resistant TB'),
  tr('Smallpox', 'smallpox', 'Variolation', 'Traditional practice', 'Before 1796', 'Historical', 'Early deliberate inoculation'),
  tr('Smallpox', 'smallpox', 'Tecovirimat', 'Antiviral', '2018', 'Approved in some countries', 'Targets the viral p37 envelope protein'),
  tr('Malaria', 'malaria', 'Quinine', 'Natural product', '1600s onward', 'Limited current use', 'Isolated from cinchona bark'),
  tr('Malaria', 'malaria', 'Chloroquine', 'Synthetic antimalarial', '1940s', 'Limited by resistance', 'Widely used before resistance spread'),
  tr('Malaria', 'malaria', 'Artemisinin combination therapy', 'Natural-product-derived', '1970s discovery; 2000s standard', 'In clinical use', 'Current standard for uncomplicated falciparum malaria'),
  tr('Influenza', 'influenza', 'Oseltamivir', 'Antiviral', '1999', 'In clinical use', 'Neuraminidase inhibitor'),
  tr('Influenza', 'influenza', 'Baloxavir', 'Antiviral', '2018', 'In clinical use', 'Cap-dependent endonuclease inhibitor'),
  tr('Cholera', 'cholera', 'Oral rehydration therapy', 'Supportive therapy', '1960s - 1970s', 'In clinical use', 'Cheap, effective, scalable'),
  tr('Measles', 'measles', 'Vitamin A supplementation', 'Supportive therapy', '20th century', 'Recommended in some settings', 'Reduces complications in children'),
  tr('Polio', 'polio', 'Mechanical ventilation (iron lung)', 'Supportive device', '1920s - 1950s', 'Historical', 'Supported patients with respiratory paralysis'),
  tr('HIV/AIDS', 'hiv-aids', 'Zidovudine (AZT)', 'Antiretroviral', '1987', 'Limited current use', 'First approved antiretroviral'),
  tr('HIV/AIDS', 'hiv-aids', 'Combination antiretroviral therapy', 'Antiretroviral', '1996', 'In clinical use', 'Turned HIV into a manageable condition'),
  tr('HIV/AIDS', 'hiv-aids', 'Integrase inhibitors', 'Targeted antiretroviral', '2007 onward', 'In clinical use', 'Block viral DNA integration'),
  tr('COVID-19', 'covid-19', 'Remdesivir', 'Antiviral', '2020', 'In clinical use', 'RNA polymerase inhibitor'),
  tr('COVID-19', 'covid-19', 'Nirmatrelvir-ritonavir', 'Oral antiviral', '2021', 'In clinical use', 'Protease inhibitor taken by mouth'),
  tr('Plague', 'plague', 'Streptomycin and other antibiotics', 'Antibiotic', '1940s onward', 'In clinical use', 'Curative if started early'),
  tr('Sickle Cell Disease', 'sickle-cell-disease', 'Hydroxyurea', 'Small-molecule drug', '1998', 'In clinical use', 'Raises foetal haemoglobin'),
  tr('Sickle Cell Disease', 'sickle-cell-disease', 'Exagamglogene autotemcel', 'Gene-editing therapy', '2023', 'Approved', 'First approved CRISPR-based therapy'),
  tr('Type 1 Diabetes', 'type-1-diabetes', 'Insulin (animal-derived)', 'Hormone replacement', '1920s', 'Historical', 'Life-saving from the first clinical use'),
  tr('Type 1 Diabetes', 'type-1-diabetes', 'Recombinant human insulin', 'Biotechnology drug', '1982', 'In clinical use', 'First recombinant DNA drug'),
  tr('Type 1 Diabetes', 'type-1-diabetes', 'Teplizumab', 'Monoclonal antibody', '2022', 'Approved', 'Delays onset of stage 3 disease'),
  tr("Alzheimer's Disease", 'alzheimers-disease', 'Donepezil', 'Symptomatic drug', '1996', 'In clinical use', 'Cholinesterase inhibitor'),
  tr("Alzheimer's Disease", 'alzheimers-disease', 'Lecanemab', 'Monoclonal antibody', '2023', 'Approved', 'Targets amyloid-beta'),
  tr('Coronary Artery Disease', 'coronary-artery-disease', 'Statins', 'Small-molecule drug', '1987 onward', 'In clinical use', 'HMG-CoA reductase inhibitors lower LDL'),
  tr('Coronary Artery Disease', 'coronary-artery-disease', 'PCSK9 inhibitors', 'Monoclonal antibody', '2015', 'In clinical use', 'Lower LDL by increasing receptor availability'),
];

export const vaccines: Vaccine[] = [
  vx('Smallpox', 'smallpox', 'Vaccinia-based vaccine', '1796', 'Live vaccine', 'Variola virus', 'Disease eradicated', 'Jenner\'s cowpox vaccination began the field'),
  vx('Smallpox', 'smallpox', 'JYNNEOS', '2019', 'Non-replicating live vaccine', 'Orthopoxviruses', 'Approved', 'Newer-generation vaccine'),
  vx('Tuberculosis', 'tuberculosis', 'BCG', '1921', 'Live attenuated', 'M. bovis-derived strain', 'In use', 'Protects children from severe TB; variable adult protection'),
  vx('Plague', 'plague', 'Haffkine plague vaccine', '1897', 'Killed whole cell', 'Yersinia pestis', 'Historical', 'One of the earliest bacterial vaccines'),
  vx('Cholera', 'cholera', 'Oral cholera vaccines', '1990s onward', 'Killed whole cell (oral)', 'Vibrio cholerae O1', 'In use', 'Used in campaigns and outbreak response'),
  vx('Influenza', 'influenza', 'Seasonal influenza vaccines', '1940s onward', 'Inactivated, live and recombinant', 'Hemagglutinin and neuraminidase', 'In use (updated yearly)', 'Strains reviewed regularly'),
  vx('Polio', 'polio', 'Inactivated polio vaccine (Salk)', '1955', 'Inactivated', 'Poliovirus', 'In use', 'Injected vaccine'),
  vx('Polio', 'polio', 'Oral polio vaccine (Sabin)', '1961', 'Live attenuated', 'Poliovirus', 'In use', 'Oral campaigns drove eradication'),
  vx('Measles', 'measles', 'Measles vaccine', '1963', 'Live attenuated', 'Measles virus', 'In use', 'Often given as MMR (1971 onward)'),
  vx('Malaria', 'malaria', 'RTS,S/AS01', '2021 (WHO recommendation)', 'Recombinant protein', 'P. falciparum circumsporozoite protein', 'In rollout', 'Partial efficacy'),
  vx('Malaria', 'malaria', 'R21/Matrix-M', '2023 (WHO recommendation)', 'Recombinant protein', 'P. falciparum circumsporozoite protein', 'In rollout', 'Newer vaccine in the same family'),
  vx('COVID-19', 'covid-19', 'mRNA vaccines', '2020', 'Nucleoside-modified mRNA', 'SARS-CoV-2 spike protein', 'In use (updated)', 'Fast platform development'),
  vx('HIV/AIDS', 'hiv-aids', 'No licensed vaccine', 'n/a', 'Candidates in research', 'HIV-1 envelope', 'Research', 'Multiple trials; none approved'),
];

export const evolutionStages = [
  { era: 'Traditional treatment', period: 'Antiquity - 1700s', examples: 'Herbal remedies, cinchona bark, variolation', note: 'Experience-based, no knowledge of microbes.' },
  { era: 'Early medicine', period: '1800s - early 1900s', examples: 'Antiseptics, Salvarsan, serum therapy', note: 'Germ theory directs prevention and the first chemotherapy.' },
  { era: 'Antibiotics', period: '1928 - 1970s', examples: 'Penicillin, streptomycin, isoniazid', note: 'Bacterial infections become treatable.' },
  { era: 'Vaccines', period: '1796 - present', examples: 'Smallpox, polio, measles, HPV', note: 'Prevention at population scale.' },
  { era: 'Modern targeted therapies', period: '1990s - present', examples: 'Antiretrovirals, monoclonal antibodies, gene editing', note: 'Designed against a known molecular target.' },
];
