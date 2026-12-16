import { HistoricalEvent } from '../types/game';
import { POLICY_EVENTS_A } from './events_policies_a';
import { POLICY_EVENTS_B } from './events_policies_b';
export { FOREIGN_POLICIES, SOCIETY_POLICIES, ECONOMIC_POLICIES } from './egyptPolicies';

export const POLICY_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt_capitalist_oil_cartel',
    title: 'CAPITALIST OIL CARTEL',
    imageVariant: 'oil',
    triggerTurnOffset: 10,
    description:
      'It hasn’t escaped anyone’s notice that the combined oil production of the USA and its allies is large enough to influence the global market. While each producing state guards its autonomy, Washington’s influence shapes prices—putting pressure on Soviet foreign currency while Cairo weighs Arab producer solidarity.',
    choices: [
      {
        id: 'monitor_oil_cartel',
        label: 'A situation to monitor closely (+$4 transit duties)',
        effectsText: ['Budget +$4 · USA Prestige +15 · USSR Stability -1.'],
        effects: {
          budgetDelta: 4,
          usaPrestigeDelta: 15,
          countryUpdates: [{ countryId: 'ussr', stabilityDelta: -1 }],
        },
      },
      {
        id: 'push_arab_oil_sovereignty',
        label: 'Champion independent Arab oil leverage (+40 Prestige, +2 Third World)',
        effectsText: [
          'Prestige +40 · Third World Score +2 · Iraq & Libya Relations +10.',
        ],
        effects: {
          prestigeDelta: 40,
          thirdWorldDelta: 2,
          countryUpdates: [
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'libya', relationDelta: 10 },
          ],
        },
      },
    ],
  },
  ...POLICY_EVENTS_A,
  ...POLICY_EVENTS_B,
];
