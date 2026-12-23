import type { BiotechArea, PipelineStage, ResearchItem } from '../types';

export const biotechAreas: BiotechArea[] = [
  { id: 'genomics', title: 'Genomics', icon: 'Dna', blurb: 'Reading whole genomes of pathogens and patients to understand disease and track spread.', examples: ['M. tuberculosis genome (1998)', 'P. falciparum genome (2002)', 'SARS-CoV-2 genome shared in 2020'], diseaseIds: ['tuberculosis', 'malaria', 'covid-19'] },
  { id: 'diagnostics', title: 'Molecular Diagnostics', icon: 'Microscope', blurb: 'Detecting nucleic acids or proteins to diagnose infection and genetic disease quickly.', examples: ['PCR', 'Xpert MTB/RIF cartridge test', 'Newborn screening for haemoglobin variants'], diseaseIds: ['tuberculosis', 'hiv-aids', 'sickle-cell-disease'] },
  { id: 'genetic-engineering', title: 'Genetic Engineering', icon: 'Scissors', blurb: 'Editing or transferring genes to produce medicines or correct disease-causing mutations.', examples: ['Recombinant insulin (1982)', 'CRISPR-Cas9 editing', 'Gene therapy vectors'], diseaseIds: ['type-1-diabetes', 'sickle-cell-disease'] },
  { id: 'vaccines', title: 'Vaccines', icon: 'Syringe', blurb: 'Teaching the immune system to recognise a pathogen without causing disease.', examples: ['Live attenuated (measles)', 'Inactivated (Salk polio)', 'Recombinant protein (malaria)', 'mRNA (COVID-19)'], diseaseIds: ['measles', 'polio', 'malaria', 'covid-19'] },
  { id: 'protein-engineering', title: 'Protein Engineering', icon: 'Atom', blurb: 'Designing antibodies and enzymes with improved function or specificity.', examples: ['Monoclonal antibodies', 'Insulin analogues', 'Anti-PCSK9 antibodies'], diseaseIds: ['alzheimers-disease', 'coronary-artery-disease', 'type-1-diabetes'] },
  { id: 'bioinformatics', title: 'Bioinformatics', icon: 'Database', blurb: 'Using algorithms and databases to interpret biological sequence and structure data.', examples: ['Sequence alignment', 'Phylogenetic analysis of outbreaks', 'Resistance mutation databases'], diseaseIds: ['influenza', 'covid-19', 'tuberculosis'] },
  { id: 'drug-discovery', title: 'Drug Discovery', icon: 'FlaskConical', blurb: 'Finding molecules that act on a disease target, from screening to clinical trials.', examples: ['Structure-based HIV protease inhibitors', 'Bedaquiline for TB', 'Nirmatrelvir against the SARS-CoV-2 protease'], diseaseIds: ['hiv-aids', 'tuberculosis', 'covid-19'] },
  { id: 'ai', title: 'AI in Biotechnology', icon: 'Cpu', blurb: 'Machine learning for protein structure prediction, target discovery and literature mining.', examples: ['AlphaFold structure prediction', 'ML-guided antibody design', 'Pattern discovery in surveillance data'], diseaseIds: ['alzheimers-disease', 'covid-19'] },
];

export const pipeline: PipelineStage[] = [
  { id: 'sample', title: 'Biological Sample', icon: 'TestTube', text: 'Blood, tissue, swabs, water or soil are collected and handled under controlled conditions so that nucleic acids and proteins are preserved.', example: 'A nasal swab or sputum sample' },
  { id: 'data', title: 'Data Generation', icon: 'Dna', text: 'Instruments convert biology into data: sequencers read DNA and RNA, mass spectrometers measure proteins, and microscopes capture images.', example: 'Whole-genome sequencing of a pathogen' },
  { id: 'bioinformatics', title: 'Bioinformatics', icon: 'Database', text: 'Software cleans, aligns and annotates raw data, comparing it with reference genomes and databases.', example: 'Aligning reads to a reference genome' },
  { id: 'analysis', title: 'Analysis', icon: 'BarChart3', text: 'Statistical and machine-learning models look for variants, expression changes, phylogenetic relationships and resistance mutations.', example: 'Building an outbreak family tree' },
  { id: 'discovery', title: 'Biological Discovery', icon: 'Lightbulb', text: 'Patterns are tested in the laboratory to confirm mechanisms, such as how a mutation changes a protein or evades a drug.', example: 'Linking a mutation to drug resistance' },
  { id: 'treatment', title: 'Treatment Development', icon: 'Pill', text: 'Validated targets lead to drugs, antibodies or vaccines that move through preclinical and clinical evaluation.', example: 'A protease inhibitor entering trials' },
];

export const impactChains = [
  { id: 'covid', label: 'COVID-19', nodes: [['Disease', 'COVID-19'], ['Pathogen', 'SARS-CoV-2'], ['Gene / Protein', 'Spike protein'], ['Drug / Vaccine', 'mRNA vaccines'], ['Modern research', 'Variant genomic surveillance']] },
  { id: 'hiv', label: 'HIV/AIDS', nodes: [['Disease', 'HIV/AIDS'], ['Pathogen', 'HIV-1'], ['Gene / Protein', 'Reverse transcriptase, protease, integrase'], ['Drug / Vaccine', 'Antiretroviral therapy'], ['Modern research', 'Long-acting prevention; antibody-guided vaccines']] },
  { id: 'tb', label: 'Tuberculosis', nodes: [['Disease', 'Tuberculosis'], ['Pathogen', 'M. tuberculosis'], ['Gene / Protein', 'rpoB (RNA polymerase)'], ['Drug / Vaccine', 'Rifampicin; BCG'], ['Modern research', 'Resistance genomics; rapid molecular tests']] },
  { id: 'flu', label: 'Influenza', nodes: [['Disease', 'Influenza'], ['Pathogen', 'Influenza A virus'], ['Gene / Protein', 'Hemagglutinin, neuraminidase'], ['Drug / Vaccine', 'Seasonal vaccines; oseltamivir'], ['Modern research', 'Broadly protective vaccine design']] },
] as const;

let r = 0;
const rs = (title: string, year: number, topic: string, field: string, group: ResearchItem['group'], summary: string, ref: string, diseaseId?: string): ResearchItem => ({ id: `rs-${++r}`, title, year, topic, field, group, summary, ref, diseaseId });

/** DEMO DATA. The most recent entries stop at the demo dataset's last update. */
export const research: ResearchItem[] = [
  rs('Smallpox vaccination demonstrated', 1796, 'Smallpox', 'Immunology', 'Historical', 'Jenner showed that cowpox inoculation protected against smallpox, creating the first vaccine.', 'E. Jenner, 1798', 'smallpox'),
  rs('Germ theory applied to tuberculosis', 1882, 'Tuberculosis', 'Microbiology', 'Historical', 'Koch identified the TB bacillus and set out criteria for linking microbes to disease.', 'R. Koch, 1882', 'tuberculosis'),
  rs('Penicillin discovered', 1928, 'Antibiotics', 'Microbiology', 'Historical', 'Fleming observed that a mould inhibited bacterial growth, leading to the first widely used antibiotic.', 'A. Fleming, Br J Exp Pathol, 1929'),
  rs('Poliovirus grown in cell culture', 1949, 'Polio', 'Virology', 'Historical', 'Enders, Weller and Robbins cultured poliovirus in non-neural tissue, enabling vaccines.', 'Science 109, 1949', 'polio'),
  rs('Structure of DNA', 1953, 'Molecular biology', 'Biochemistry', 'Biotechnology', 'The double-helix model explained how genetic information could be copied.', 'Watson & Crick, Nature, 1953'),
  rs('Inactivated polio vaccine field trial', 1955, 'Polio', 'Vaccinology', 'Vaccine', 'A large field trial supported the Salk inactivated vaccine.', 'Francis Field Trial report, 1955', 'polio'),
  rs('Monoclonal antibody technology', 1975, 'Antibodies', 'Immunology', 'Biotechnology', 'Hybridoma technology produced antibodies of defined specificity.', 'Kohler & Milstein, Nature, 1975'),
  rs('DNA sequencing by chain termination', 1977, 'Sequencing', 'Genomics', 'Biotechnology', 'A practical method for determining DNA sequences.', 'Sanger et al., PNAS, 1977'),
  rs('Recombinant human insulin', 1982, 'Diabetes', 'Genetic engineering', 'Drug', 'The first recombinant DNA medicine to reach patients.', 'Regulatory approval, 1982', 'type-1-diabetes'),
  rs('Identification of HIV', 1983, 'HIV/AIDS', 'Virology', 'Historical', 'A retrovirus was isolated from a patient with lymphadenopathy.', 'Barre-Sinoussi et al., Science, 1983', 'hiv-aids'),
  rs('Polymerase chain reaction', 1985, 'Molecular diagnostics', 'Molecular biology', 'Biotechnology', 'Enzymatic amplification of DNA made detection of tiny amounts possible.', 'Saiki et al., Science, 1985'),
  rs('Combination antiretroviral therapy', 1996, 'HIV/AIDS', 'Pharmacology', 'Drug', 'Triple-drug regimens suppressed viral load and reduced AIDS-related deaths.', 'Clinical trial reports, 1996', 'hiv-aids'),
  rs('M. tuberculosis genome sequence', 1998, 'Tuberculosis', 'Genomics', 'Biotechnology', 'The complete genome identified genes involved in lipid metabolism and virulence.', 'Cole et al., Nature, 1998', 'tuberculosis'),
  rs('Human Genome Project completed', 2003, 'Human genetics', 'Genomics', 'Biotechnology', 'A reference sequence for the human genome became available.', 'International Human Genome Sequencing Consortium', undefined),
  rs('Artemisinin recognised with a Nobel Prize', 2015, 'Malaria', 'Pharmacology', 'Drug', 'Tu Youyou\'s discovery of artemisinin was recognised by the Nobel Prize in Physiology or Medicine.', 'Nobel Prize 2015', 'malaria'),
  rs('CRISPR-Cas9 as a programmable nuclease', 2012, 'Gene editing', 'Genetic engineering', 'Biotechnology', 'RNA-guided DNA cleavage by Cas9 provided a general editing tool.', 'Jinek et al., Science, 2012'),
  rs('SARS-CoV-2 genome released', 2020, 'COVID-19', 'Genomics', 'Recent', 'Rapid genome sharing enabled diagnostics and vaccine design within weeks.', 'Wu et al. and Zhou et al., Nature, 2020', 'covid-19'),
  rs('mRNA vaccines authorised', 2020, 'COVID-19', 'Vaccinology', 'Vaccine', 'Nucleoside-modified mRNA vaccines in lipid nanoparticles received emergency authorisation.', 'Regulatory authorisations, December 2020', 'covid-19'),
  rs('AlphaFold 2 structure predictions', 2021, 'Protein structure', 'Computational biology', 'Recent', 'Deep learning predicted protein structures with high accuracy in a community benchmark.', 'Jumper et al., Nature, 2021'),
  rs('First malaria vaccine recommended by WHO', 2021, 'Malaria', 'Vaccinology', 'Vaccine', 'RTS,S/AS01 was recommended for children in regions with moderate to high transmission.', 'WHO, October 2021', 'malaria'),
  rs('Gene-editing therapy for sickle cell disease', 2023, 'Sickle cell disease', 'Gene therapy', 'Recent', 'A CRISPR-based therapy raising foetal haemoglobin was approved in the UK and US.', 'Regulatory approvals, 2023', 'sickle-cell-disease'),
  rs('Anti-amyloid antibody approved', 2023, "Alzheimer's disease", 'Neuroscience', 'Drug', 'Lecanemab received full approval in the US for early disease.', 'FDA, 2023', 'alzheimers-disease'),
  rs('R21/Matrix-M malaria vaccine recommended', 2023, 'Malaria', 'Vaccinology', 'Vaccine', 'A second recombinant malaria vaccine was recommended by WHO.', 'WHO, October 2023', 'malaria'),
  rs('Nobel Prize for protein structure prediction and design', 2024, 'Protein science', 'Computational biology', 'Recent', 'Recognised computational protein design and structure prediction.', 'Nobel Prize in Chemistry 2024'),
];

export const researchTopics = ['Antimicrobial resistance', 'Gene editing', 'mRNA technology', 'Protein structure', 'Vaccine platforms', 'Genomic surveillance', 'Neurodegeneration', 'Zoonosis'];
