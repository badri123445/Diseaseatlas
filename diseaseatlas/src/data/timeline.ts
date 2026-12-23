import type { TimelineEvent, EventKind, Confidence } from '../types';

let n = 0;
const ev = (year: number, kind: EventKind, title: string, who: string, importance: string, biotech: string, diseaseId?: string, confidence: Confidence = 'Documented'): TimelineEvent => ({
  id: `ev-${++n}`, year, kind, title, who, importance, biotech, diseaseId, confidence,
});

/** DEMO DATA: curated milestones. Verify dates and attributions before citing. */
export const timelineEvents: TimelineEvent[] = [
  ev(-1157, 'Disease', 'Possible smallpox lesions on a royal mummy', 'Archaeological interpretation', 'Often cited as early physical evidence of smallpox; the diagnosis is debated.', 'Ancient DNA methods now test such claims directly.', 'smallpox', 'Historical estimate'),
  ev(-430, 'Disease', 'Plague of Athens', 'Thucydides (historian)', 'A detailed historical account of an epidemic; the causative disease remains debated.', 'Ancient DNA from burials has been used to propose candidate pathogens.', undefined, 'Data requires verification'),
  ev(541, 'Disease', 'Plague of Justinian', 'Contemporary chroniclers', 'The first recorded plague pandemic.', 'Ancient DNA supports Yersinia pestis as the cause.', 'plague', 'Historical estimate'),
  ev(910, 'Discovery', 'Measles distinguished from smallpox', 'Rhazes (al-Razi), attributed', 'An early clinical description separating two eruptive diseases.', 'Clinical phenotyping later complemented by virology.', 'measles', 'Historical estimate'),
  ev(1347, 'Disease', 'Black Death reaches Europe', 'Contemporary chroniclers', 'The second plague pandemic reshaped societies and public health practice, including quarantine.', 'Genome reconstruction from victims (2011).', 'plague', 'Historical estimate'),

  ev(1520, 'Disease', 'Smallpox epidemic in Mexico', 'Historical sources', 'A devastating epidemic following European contact; mortality estimates are debated.', 'Evolutionary studies of orthopoxviruses.', 'smallpox', 'Historical estimate'),
  ev(1546, 'Discovery', 'Early theory of contagion', 'Girolamo Fracastoro', 'Proposed that disease spreads by transferable "seeds".', 'Anticipated later germ theory.', undefined),
  ev(1580, 'Disease', 'Early well-documented influenza pandemic', 'Historical sources', 'Often dated as the first widely documented pandemic of influenza-like illness.', 'Modern genomic surveillance now tracks influenza lineages.', 'influenza', 'Historical estimate'),

  ev(1630, 'Treatment', 'Cinchona bark used for fevers in Europe', 'Jesuit missionaries and physicians', 'Source of quinine, the first effective antimalarial.', 'Natural-product chemistry and, later, synthetic drugs.', 'malaria', 'Historical estimate'),
  ev(1676, 'Discovery', 'Microorganisms observed', 'Antonie van Leeuwenhoek', 'First detailed descriptions of microscopic life.', 'Microscopy underpins modern cell biology.', undefined),

  ev(1721, 'Treatment', 'Variolation introduced to Britain', 'Lady Mary Wortley Montagu and physicians', 'Deliberate inoculation reduced smallpox risk but carried danger.', 'Early evidence for controlled immune priming.', 'smallpox'),
  ev(1796, 'Vaccine', 'First smallpox vaccination', 'Edward Jenner', 'Started the era of vaccination.', 'Concept later expanded to recombinant and mRNA vaccines.', 'smallpox'),

  ev(1840, 'Discovery', 'Argument for germ theory', 'Jacob Henle', 'Proposed that living agents cause infectious disease.', 'Foundation for microbiology.', undefined),
  ev(1854, 'Discovery', 'Cholera mapped to a water pump', 'John Snow', 'A founding case of epidemiology.', 'Today analysed with genomic epidemiology and geographic information systems.', 'cholera'),
  ev(1861, 'Discovery', 'Spontaneous generation challenged', 'Louis Pasteur', 'Supported the idea that microbes arise from other microbes.', 'Sterile technique underlies cell culture.', undefined),
  ev(1876, 'Discovery', 'Anthrax bacterium shown to cause disease', 'Robert Koch', 'First demonstration linking a specific microbe to a specific disease.', 'Culture-based microbiology.', undefined),
  ev(1880, 'Discovery', 'Malaria parasite observed in blood', 'Alphonse Laveran', 'Identified the causal agent of malaria.', 'Parasite genomics today.', 'malaria'),
  ev(1882, 'Discovery', 'Tubercle bacillus identified', 'Robert Koch', 'Showed that tuberculosis is an infectious disease with a specific cause.', 'Whole-genome sequencing of M. tuberculosis (1998).', 'tuberculosis'),
  ev(1885, 'Vaccine', 'First rabies vaccination of a person', 'Louis Pasteur', 'Extended vaccination to a laboratory-attenuated agent.', 'Attenuation methods inform vaccine design.', undefined),
  ev(1894, 'Discovery', 'Plague bacillus identified', 'Alexandre Yersin', 'Established the cause of plague.', 'Comparative genomics reveals plague evolution.', 'plague'),
  ev(1897, 'Discovery', 'Mosquito transmission of malaria shown', 'Ronald Ross', 'Identified the vector and life cycle stage in mosquitoes.', 'Vector genetics and gene-drive research.', 'malaria'),
  ev(1898, 'Discovery', 'Filterable infectious agents described', 'Martinus Beijerinck', 'An early step in recognising viruses as a distinct class of pathogens.', 'Virology and viral genomics.', undefined),

  ev(1908, 'Discovery', 'Poliovirus identified', 'Karl Landsteiner and Erwin Popper', 'Showed polio is caused by a virus.', 'Cell culture of polioviruses (1949).', 'polio'),
  ev(1910, 'Treatment', 'Salvarsan introduced', 'Paul Ehrlich and colleagues', 'An early synthetic chemotherapy for syphilis.', 'Pioneered targeted drug discovery.', undefined),
  ev(1928, 'Treatment', 'Penicillin discovered', 'Alexander Fleming', 'Began the antibiotic era.', 'Microbial fermentation at scale.', undefined),
  ev(1933, 'Discovery', 'Human influenza virus isolated', 'Smith, Andrewes and Laidlaw', 'Allowed development of vaccines.', 'Growth of viruses in eggs and later cell culture.', 'influenza'),
  ev(1944, 'Treatment', 'Streptomycin used against tuberculosis', 'Selman Waksman, Albert Schatz and clinicians', 'First effective antibiotic against TB.', 'Screening of soil microbes for drugs.', 'tuberculosis'),
  ev(1953, 'Biotechnology', 'Structure of DNA proposed', 'James Watson and Francis Crick (with Franklin and Wilkins)', 'Opened molecular biology.', 'Basis of all later genomic technology.', undefined),
  ev(1955, 'Vaccine', 'Inactivated polio vaccine licensed', 'Jonas Salk', 'A mass-immunisation milestone.', 'Cell-culture production of virus.', 'polio'),
  ev(1961, 'Vaccine', 'Oral polio vaccine licensed', 'Albert Sabin', 'Enabled mass campaigns and gut immunity.', 'Attenuated virus selection.', 'polio'),
  ev(1963, 'Vaccine', 'First measles vaccine licensed', 'John Enders and colleagues', 'Led to large reductions in measles worldwide.', 'Tissue-culture attenuation.', 'measles'),
  ev(1975, 'Biotechnology', 'Monoclonal antibodies', 'Georges Kohler and Cesar Milstein', 'Created a tool for diagnostics and therapy.', 'Foundation of antibody drugs such as anti-amyloid and anti-PCSK9 therapies.', undefined),
  ev(1977, 'Biotechnology', 'DNA sequencing by chain termination', 'Frederick Sanger and colleagues', 'Made reading genomes possible.', 'Later scaled into automated sequencing.', undefined),
  ev(1980, 'Disease', 'Smallpox declared eradicated', 'World Health Assembly', 'The only human disease eradicated so far.', 'Surveillance and vaccination campaigns.', 'smallpox'),
  ev(1982, 'Biotechnology', 'Recombinant human insulin approved', 'Genentech and Eli Lilly', 'First recombinant DNA medicine.', 'Genetic engineering of bacteria.', 'type-1-diabetes'),
  ev(1983, 'Discovery', 'HIV identified', 'Francoise Barre-Sinoussi, Luc Montagnier and colleagues', 'Allowed blood screening and drug development.', 'Retrovirology, PCR-based viral load tests.', 'hiv-aids'),
  ev(1985, 'Biotechnology', 'PCR method published', 'Kary Mullis and colleagues (Cetus)', 'Revolutionised molecular diagnostics.', 'Basis of modern infectious disease tests.', undefined),
  ev(1987, 'Treatment', 'Zidovudine approved for HIV; first statin approved', 'Regulators (FDA)', 'Marked the first antiretroviral and the start of statin therapy.', 'Structure-guided drug discovery.', 'hiv-aids'),
  ev(1990, 'Biotechnology', 'First gene therapy trial', 'Blaese, Anderson and colleagues', 'Tested gene transfer for an inherited immune disorder.', 'Viral vectors for gene delivery.', undefined),
  ev(1995, 'Biotechnology', 'First bacterial genome sequenced', 'Fleischmann et al.', 'Haemophilus influenzae sequenced by whole-genome shotgun.', 'Started microbial genomics.', undefined),
  ev(1996, 'Treatment', 'Combination antiretroviral therapy', 'Clinical researchers', 'Transformed HIV into a manageable condition.', 'Drug combinations based on viral enzymes.', 'hiv-aids'),

  ev(2002, 'Biotechnology', 'Malaria parasite genome published', 'Gardner et al.', 'Identified candidate drug and vaccine targets.', 'Genomics-guided drug discovery.', 'malaria'),
  ev(2003, 'Biotechnology', 'Human Genome Project completed', 'International consortium', 'A reference map for human genetics.', 'Enabled genetic disease research and precision medicine.', undefined),
  ev(2006, 'Vaccine', 'HPV vaccine licensed', 'Regulators and manufacturers', 'First vaccine designed to prevent a virus-linked cancer.', 'Recombinant virus-like particle technology.', undefined),
  ev(2010, 'Biotechnology', 'Rapid TB test endorsed by WHO', 'WHO', 'Detects TB and rifampicin resistance in hours.', 'Cartridge-based molecular diagnostics.', 'tuberculosis'),
  ev(2012, 'Biotechnology', 'CRISPR-Cas9 programmable gene editing', 'Jennifer Doudna and Emmanuelle Charpentier (with colleagues)', 'A precise, programmable genome-editing tool.', 'Basis of gene-editing therapies.', 'sickle-cell-disease'),
  ev(2015, 'Treatment', 'Nobel Prize for artemisinin', 'Tu Youyou', 'Recognised an antimalarial discovered in the 1970s.', 'Natural product discovery.', 'malaria'),
  ev(2019, 'Vaccine', 'First Ebola vaccine approved', 'Regulators and manufacturers', 'A recombinant viral-vector vaccine for Zaire ebolavirus.', 'Viral vector platform.', undefined),

  ev(2020, 'Biotechnology', 'SARS-CoV-2 genome shared; mRNA vaccines authorised', 'Global research community', 'Genome to vaccine authorisation within a year.', 'Bioinformatics, mRNA-lipid nanoparticle delivery.', 'covid-19'),
  ev(2020, 'Biotechnology', 'AlphaFold 2 protein-structure predictions', 'DeepMind', 'AI predictions of protein structure reached near-experimental accuracy in a benchmark.', 'AI in biotechnology for target identification.', undefined),
  ev(2021, 'Vaccine', 'First malaria vaccine recommended', 'WHO', 'A landmark for parasitic disease prevention.', 'Recombinant protein vaccine design.', 'malaria'),
  ev(2023, 'Treatment', 'Gene-editing therapy for sickle cell disease approved', 'Regulators', 'The first approved CRISPR-based medicine.', 'Ex vivo stem-cell editing.', 'sickle-cell-disease'),
  ev(2023, 'Treatment', 'Lecanemab approved for early Alzheimer\'s disease', 'FDA', 'Anti-amyloid antibody therapy.', 'Antibody engineering and biomarkers.', 'alzheimers-disease'),
  ev(2023, 'Biotechnology', 'Nobel Prize for nucleoside-modified mRNA', 'Katalin Kariko and Drew Weissman', 'Recognised the research that enabled mRNA vaccines.', 'RNA therapeutics.', 'covid-19'),
  ev(2024, 'Biotechnology', 'Nobel Prize in Chemistry for protein design and structure prediction', 'David Baker, Demis Hassabis and John Jumper', 'Recognised computational protein design and structure prediction.', 'AI-driven drug and enzyme design.', undefined),
];
