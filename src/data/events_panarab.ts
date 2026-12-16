import { HistoricalEvent } from '../types/game';
import { PANARAB_EVENTS_A } from './events_panarab_a';
import { PANARAB_EVENTS_B } from './events_panarab_b';

export const PANARAB_EVENTS: HistoricalEvent[] = [
  ...PANARAB_EVENTS_A,
  ...PANARAB_EVENTS_B,
];
