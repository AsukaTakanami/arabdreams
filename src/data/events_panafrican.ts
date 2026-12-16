import { HistoricalEvent } from '../types/game';
import { PANAFRICAN_EVENTS_A } from './events_panafrican_a';
import { PANAFRICAN_EVENTS_B } from './events_panafrican_b';

export const PANAFRICAN_EVENTS: HistoricalEvent[] = [
  ...PANAFRICAN_EVENTS_A,
  ...PANAFRICAN_EVENTS_B,
];
