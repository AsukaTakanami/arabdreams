import { HistoricalEvent } from '../types/game';

export const PANAFRICAN_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt_conakry_1960',
    title: 'THE CONAKRY CONFERENCE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1960,
    triggerMonth: 4,
    description:
      'At the Afro-Asian Solidarity Council in Conakry, China openly challenges Nehru and Cairo, insisting anti-imperialism cannot be "neutral." Delegates cheer Beijing’s militancy.',
    choices: [
      {
        id: 'stay_silent_conakry',
        label: 'Stay silent as Beijing dominates (Prestige -10)',
        effectsText: ['Prestige -10 · China gains Third World influence.'],
        effects: { prestigeDelta: -10 },
      },
      {
        id: 'defend_neutralism_conakry',
        label: 'Defend Positive Neutralism alongside India (Prestige +50)',
        effectsText: [
          'Prestige +50 · Third World Score -2 · Foreign Policy: Positive Neutralism.',
          'India Relations +15 · China Relations -15.',
        ],
        effects: {
          prestigeDelta: 50,
          thirdWorldDelta: -2,
          foreignPolicy: 'positive_neutralism',
          countryUpdates: [
            { countryId: 'india', relationDelta: 15 },
            { countryId: 'china', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'back_beijing_conakry',
        label: 'Support the militant anti-imperialist line! (Prestige -50)',
        effectsText: [
          'Prestige -50 · Third World Score +3 · Foreign Policy: Aggressive Anti-Imperialism.',
          'China Relations +20.',
        ],
        effects: {
          prestigeDelta: -50,
          thirdWorldDelta: 3,
          foreignPolicy: 'aggressive_anti_imperialism',
          countryUpdates: [{ countryId: 'china', relationDelta: 20 }],
        },
      },
    ],
  },
  {
    id: 'evt_doubts_panafrican',
    title: 'DOUBTS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 10,
    requiresFlags: ['syria_seceded'],
    description:
      'Syria’s secession leaves Nasser questioning whether Middle Eastern politics will only bleed Egypt dry. Perhaps Egypt should pivot toward Africa—leading the newly independent African states—or double down on Pan-Arabism?',
    choices: [
      {
        id: 'stay_pan_arab',
        label: 'Continue on the path of Pan-Arabism! (Prestige +10)',
        effectsText: ['Prestige +10 · Reaffirms Pan-Arab mission across the Middle East.'],
        effects: {
          prestigeDelta: 10,
          setFlags: ['pan_arab_reaffirmed'],
        },
      },
      {
        id: 'pivot_pan_african',
        label: 'Radical change: pivot to Pan-Africanism! (Prestige -100)',
        effectsText: [
          'Prestige -100 · Popularity -10 · Foreign Policy shifts to Pan-Africanism.',
          'Sphere expands across Sub-Saharan Africa · Unlocks Pan-African guerrillas.',
        ],
        effects: {
          prestigeDelta: -100,
          popularityDelta: -10,
          foreignPolicy: 'pan_africanism',
          expandSphere: 'PAN_AFRICAN',
          setFlags: ['pan_african_pivot'],
        },
      },
    ],
  },
  {
    id: 'evt_union_african_states',
    title: 'THE UNION OF AFRICAN STATES',
    imageVariant: 'briefing',
    triggerYear: 1961,
    triggerMonth: 12,
    requiresForeignPolicy: 'pan_africanism',
    description:
      'Kwame Nkrumah’s Ghana, Guinea, and Mali form the Union of African States. Learning from Syria’s collapse, will Egypt champion gradual African economic integration or spark Pan-African revolution?',
    choices: [
      {
        id: 'uas_economic_cooperation',
        label: 'Encourage African economic cooperation (+2 Popularity)',
        effectsText: [
          'Popularity +2 · Ghana signs Economic Treaty with Cairo.',
          'Goal unlocked: Economic Treaties across Africa form the African Economic Union.',
        ],
        effects: {
          popularityDelta: 2,
          setFlags: ['uas_economic_path'],
          countryUpdates: [{ countryId: 'ghana', hasEconomicTreaty: true, relationDelta: 25, stabilityDelta: 1 }],
        },
      },
      {
        id: 'uas_revolution',
        label: 'Light the spark of West African revolution! (Cost $10, Prestige +50)',
        cost: 10,
        effectsText: [
          'Cost $10 · Prestige +50 · Popularity +5 · Third World Score +3.',
          'Foreign Policy shifts to Aggressive Anti-Imperialism.',
        ],
        effects: {
          budgetDelta: -10,
          prestigeDelta: 50,
          popularityDelta: 5,
          thirdWorldDelta: 3,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['uas_military_path'],
          countryUpdates: [
            { countryId: 'ghana', relationDelta: -15 },
            { countryId: 'nigeria', relationDelta: -15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_congo_crisis',
    title: 'THE CONGOLESE CRISIS',
    imageVariant: 'warroom',
    triggerYear: 1961,
    triggerMonth: 12,
    requiresForeignPolicy: 'pan_africanism',
    description:
      'Following Patrice Lumumba’s assassination, Antoine Gizenga’s Free Republic in Stanleyville requests Egyptian weapons through Sudan—even as Nkrumah opposes bypassing UN channels.',
    choices: [
      {
        id: 'support_gizenga',
        label: 'Send emergency aid to Stanleyville! (Cost $25)',
        cost: 25,
        effectsText: [
          'Cost $25 · Popularity +4 · Congo guerrilla strengthened.',
          'Ghana Relations -15.',
        ],
        effects: {
          budgetDelta: -25,
          popularityDelta: 4,
          countryUpdates: [
            {
              countryId: 'congo',
              stabilityDelta: -1,
              relationDelta: 25,
              guerrilla: { name: 'Simba Lumumbist Front', strength: 5, maxStrength: 8, alignment: 'Pan-Africanist' },
            },
            { countryId: 'ghana', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'side_with_nkrumah',
        label: 'Nkrumah is right — avoid a logistics disaster (Prestige -50)',
        effectsText: ['Prestige -50 · Ghana Relations +15 · Congo rebels weaken.'],
        effects: {
          prestigeDelta: -50,
          countryUpdates: [{ countryId: 'ghana', relationDelta: 15 }],
        },
      },
    ],
  },
  {
    id: 'evt_oau_1963',
    title: 'ORGANIZATION OF AFRICAN UNITY',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 5,
    description:
      'Thirty-two independent African leaders gather in Addis Ababa to bridge the Casablanca and Monrovia blocs and establish the Organization of African Unity (OAU), pledging solidarity against colonialism and apartheid.',
    choices: [
      {
        id: 'sign_oau_charter',
        label: 'A historic triumph for Africa! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Popularity +2 · Third World Score +2.',
          'Relations +10 with African states · South Africa Relations -15.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 2,
          thirdWorldDelta: 2,
          setFlags: ['oau_founded'],
          countryUpdates: [
            { countryId: 'ethiopia', relationDelta: 15 },
            { countryId: 'ghana', relationDelta: 15 },
            { countryId: 'algeria', bloc: 'NON_ALIGNED', government: 'Republic', guerrilla: null, relationDelta: 25 },
            { countryId: 'south_africa', relationDelta: -15 },
          ],
        },
      },
    ],
  },
];
