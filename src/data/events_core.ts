import { HistoricalEvent } from '../types/game';
import { CORE_EVENTS_EARLY } from './events_core_early';
import { CORE_EVENTS_LATE } from './events_core_late';

export const CORE_EVENTS: HistoricalEvent[] = [
  ...CORE_EVENTS_EARLY,
  ...CORE_EVENTS_LATE,
];
