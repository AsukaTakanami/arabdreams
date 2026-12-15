import { HistoricalEvent } from '../types/game';
export { INITIAL_RND_PROJECTS } from './egyptPolicies';

export const MEGAPROJECT_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt_aswan_dam_start',
    title: 'A DAM ON THE NILE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 1,
    forbidsFlags: ['aswan_started'],
    description:
      'Construction of the Aswan High Dam to control Nile flooding, irrigate the valley, and power Egypt’s industrialization is the crowning pledge of the Revolution. Both superpowers offer preliminary financing, unlocking our first R&D Mega-Project and the Pharaonic Projects policy.',
    choices: [
      {
        id: 'launch_aswan_rd',
        label: 'Let’s get to work! (+$5/month & unlock Aswan R&D)',
        effectsText: [
          'Unlocks Aswan High Dam in R&D (+$5/mo foreign aid added to budget).',
          'Unlocks Pharaonic Projects society policy · Third World Score -1.',
          'Leaving the Dam unfunded later costs -1 Popularity/turn.',
        ],
        effects: {
          arabAidDelta: 5,
          thirdWorldDelta: -1,
          unlockRnD: ['aswan_dam'],
          setFlags: ['aswan_started', 'pharaonic_unlocked'],
        },
      },
    ],
  },
  {
    id: 'evt_aswan_completed',
    title: 'THE ASWAN DAM STARTS OPERATIONS!',
    imageVariant: 'briefing',
    requiresFlags: ['aswan_completed_ready'],
    forbidsFlags: ['aswan_completed_done'],
    description:
      'After years of heroic engineering, the Aswan High Dam is complete! Nile floods are forever tamed, Lake Nasser fills behind the turbines, and electricity illuminates villages across Upper and Lower Egypt.',
    choices: [
      {
        id: 'tamed_the_nile',
        label: 'We have tamed the Nile! (Prestige +500, +$5/mo)',
        effectsText: [
          'Prestige +500 · Popularity +10 · Development +30 · +$5/month permanent revenue.',
        ],
        effects: {
          prestigeDelta: 500,
          popularityDelta: 10,
          developmentDelta: 30,
          baseIncome: 5,
          arabAidDelta: 5,
          setFlags: ['aswan_completed_done'],
          clearFlags: ['aswan_completed_ready'],
        } as unknown as HistoricalEvent['choices'][0]['effects'],
      },
    ],
  },
  {
    id: 'evt_qattara_project',
    title: 'THE QATTARA PROJECT',
    imageVariant: 'oil',
    requiresFlags: ['aswan_completed_done'],
    forbidsFlags: ['qattara_offered'],
    description:
      'German engineer Friedrich Bassler proposes excavating a 75km canal from the Mediterranean into the below-sea-level Qattara Depression to generate limitless desert hydroelectricity—even suggesting peaceful nuclear blasts if Egypt possesses the bomb!',
    choices: [
      {
        id: 'dig_qattara_conventional',
        label: 'Excavate the Qattara Canal via R&D! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Unlocks Qattara Depression Hydro Project in R&D.',
        ],
        effects: {
          prestigeDelta: 50,
          unlockRnD: ['qattara_canal'],
          setFlags: ['qattara_offered'],
        },
      },
      {
        id: 'reject_qattara',
        label: 'What a silly desert mirage',
        effectsText: ['Declines Bassler’s hydroelectric scheme.'],
        effects: { setFlags: ['qattara_offered'] },
      },
    ],
  },
  {
    id: 'evt_helwan_300',
    title: 'THE HELWAN HA-300',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1969,
    triggerMonth: 5,
    description:
      'Egypt’s indigenous supersonic interceptor designed by Willy Messerschmitt, the Helwan HA-300, is plagued by engine delays after Mossad threats drove out German engineers. Scrap the fighter or pour funds into domestic aerospace?',
    choices: [
      {
        id: 'scrap_ha300',
        label: 'Send that hunk of junk to the scrapyard (Prestige -50)',
        effectsText: ['Prestige -50 · Saves industrial budget for Soviet MiGs.'],
        effects: { prestigeDelta: -50 },
      },
      {
        id: 'fund_ha300',
        label: 'Redouble aerospace investment! (Cost $10, Military +1)',
        cost: 10,
        effectsText: ['Cost $10 · Military Competence +1 · Development +5.'],
        effects: {
          budgetDelta: -10,
          militaryDelta: 1,
          developmentDelta: 5,
        },
      },
    ],
  },
];
