import type { Disease } from '../types';
import { tuberculosis, smallpox, malaria, influenza, cholera } from './diseases.part1';
import { measles, polio, hiv, covid, plague, sickleCell, diabetes1, alzheimers, cad } from './diseases.part2';

/** DEMO DATA. Replace with an API call (see services/dataService.ts). */
export const diseases: Disease[] = [
  tuberculosis, smallpox, malaria, influenza, cholera, measles, polio, hiv, covid, plague, sickleCell, diabetes1, alzheimers, cad,
];

/** Sample catalogue distribution used by the dashboard donut chart (demo values). */
export const categoryDistribution = [
  { name: 'Infectious', value: 212 },
  { name: 'Genetic', value: 84 },
  { name: 'Autoimmune', value: 52 },
  { name: 'Neurological', value: 61 },
  { name: 'Cardiovascular', value: 47 },
  { name: 'Other', value: 56 },
];
