import { HistoricalEvent } from '../types/game';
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
        effectsText: [
          'Budget +$4 · USA Prestige +15 · USSR Stability -1.',
        ],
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
  {
    id: 'evt_drowning_in_steel',
    title: 'DROWNING IN STEEL',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'heavy_industry',
    minPolicyMonths: 48,
    description:
      'Helwan’s blast furnaces pour record rivers of steel and cement, yet imports of raw materials drain foreign currency while state enterprises bloat without market discipline. Pivot to Light Industry or double down on Helwan?',
    choices: [
      {
        id: 'keep_heavy_steel',
        label: 'More steel for the Republic! (Prestige +50, Budget -$10)',
        effectsText: ['Prestige +50 · Budget -$10 · Development +12.'],
        effects: {
          prestigeDelta: 50,
          budgetDelta: -10,
          developmentDelta: 12,
        },
      },
      {
        id: 'pivot_light_industry',
        label: 'Shift toward Light Industrialization for consumers',
        effectsText: ['Economic Policy shifts to Light Industrialization · Popularity +4.'],
        effects: {
          popularityDelta: 4,
          economicPolicy: 'light_industry',
        },
      },
    ],
  },
  {
    id: 'evt_infitah_food_riots',
    title: 'THE EGYPTIAN BREAD RIOTS',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 12,
    description:
      'Cutting state bread and sugar subsidies under Infitah sparks "Intifadat al-Haramiya" riots from Alexandria to Aswan! Crowds burn luxury cars and demand Nasserist price controls return.',
    choices: [
      {
        id: 'restore_subsidies',
        label: 'Restore food subsidies immediately! (-$5/mo, Popularity +6)',
        effectsText: [
          'Popularity +6 · Budget -$10 · Economic Policy exits Infitah to Light Industry.',
        ],
        effects: {
          budgetDelta: -10,
          popularityDelta: 6,
          economicPolicy: 'light_industry',
        },
      },
      {
        id: 'crush_bread_riots',
        label: 'Keep Infitah open — deploy security forces (Prestige -75)',
        effectsText: ['Prestige -75 · Popularity -12 · Ikhwan Strength +2 · Development +8.'],
        effects: {
          prestigeDelta: -75,
          popularityDelta: -12,
          ikhwanDelta: 2,
          developmentDelta: 8,
        },
      },
    ],
  },
];
