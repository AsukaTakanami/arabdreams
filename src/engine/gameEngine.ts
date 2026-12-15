import {
  ARAB_GUERRILLA_NAMES,
  EGYPT_EVENTS,
  PAN_AFRICAN_GUERRILLA_NAMES,
  TELEX_POOLS,
} from '../data/egyptContent';
import {
  ECONOMIC_POLICIES,
  FOREIGN_POLICIES,
  INITIAL_RND_PROJECTS,
  SOCIETY_POLICIES,
} from '../data/egyptPolicies';
import { EGYPT_SCENARIOS } from '../data/egyptScenarios';
import { BASE_WORLD_COUNTRIES, getScenarioCountryOverrides } from '../data/worldMapPaths';
import {
  ActionReport,
  DifficultyLevel,
  EconomicPolicyId,
  EventChoice,
  ForeignPolicyId,
  GameState,
  GuerrillaGroup,
  HistoricalEvent,
  MonthlyActivity,
  ScenarioConfig,
  SocietyPolicyId,
  WorldCountry,
} from '../types/game';

export const GUERRILLA_TRAIT_DESCRIPTIONS: Record<string, string> = {
  'Rural Guerrilla':
    'this guerrilla has supporters among rural populations, which supply and inform the rebels. Fighting them without displacing or constraining populations is complicated.',
  'Urban Guerrilla':
    'this movement operates clandestine cells within dense cities, staging bombings, strikes, and assassinations while blending into civilian districts.',
  'Extraterritorial Base':
    'This guerrilla can recklessly hide in neighbouring countries, making its eradication almost impossible without international cooperation. Weapons deliveries to this guerrilla are also more effective.',
  Marxist:
    'this guerrilla takes its instructions from revolutionary vanguard networks aligned with Moscow or Beijing (as long as the USSR exists).',
  Nasserist:
    'inspired by Voice of the Arabs and Cairo’s July Revolution, this movement fights for Pan-Arab unity, republicanism, and anti-imperialist liberation.',
  'Pan-Africanist':
    'this movement wages anti-colonial and continental liberation struggle linked with African solidarity fronts in Cairo, Accra, and Algiers.',
  Islamist:
    'this armed group wages religious insurgency opposing both secular nationalism and foreign hegemony.',
  'Anti-Colonial':
    'this independence movement mobilizes broad nationalist coalitions to expel colonial administration and settler rule.',
  Royalist:
    'traditional tribal and dynastic fighters backed by conservative monarchies seeking restoration.',
  Separatist:
    'regional autonomy or secessionist fighters exploiting provincial neglect and central weakness.',
};

export function getCountryGuerrillas(country: WorldCountry): GuerrillaGroup[] {
  if (country.guerrillas && country.guerrillas.length > 0) {
    return country.guerrillas;
  }
  if (country.guerrilla) {
    return [country.guerrilla];
  }
  return [];
}

function getRelDescriptorText(val: number): { text: string; color: string } {
  if (val >= 60) return { text: 'Very Good', color: 'text-[#4ade80]' };
  if (val >= 25) return { text: 'Kind', color: 'text-[#4ade80]' };
  if (val > -20) return { text: 'Average', color: 'text-[#eab308]' };
  if (val > -55) return { text: 'Distrustful', color: 'text-[#fb923c]' };
  return { text: 'Very Poor', color: 'text-[#ef4444]' };
}

function syncCountryGuerrillas(country: WorldCountry, list: GuerrillaGroup[]): WorldCountry {
  return {
    ...country,
    guerrillas: list,
    guerrilla: list[0] ?? null,
    hasAlert: list.length > 0 ? true : country.hasAlert,
  };
}

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DIFFICULTY_BUDGET_MOD: Record<DifficultyLevel, number> = {
  TUTORIAL: 6,
  NORMAL: 2,
  DIFFICULT: 0,
  HARDCORE: -2,
  GULAG: -4,
};

const CORE_ARAB_SPHERE_IDS = [
  'libya',
  'sudan',
  'jordan',
  'lebanon',
  'syria',
  'iraq',
  'kuwait',
  'saudi',
  'north_yemen',
];

const EGYPT_NEIGHBOR_IDS = new Set(['libya', 'sudan', 'israel', 'jordan', 'saudi']);

const COUNTRY_NEIGHBORS: Record<string, string[]> = {
  libya: ['egypt', 'tunisia', 'algeria', 'niger', 'chad', 'sudan'],
  sudan: ['egypt', 'libya', 'chad', 'central_african_rep', 'ethiopia', 'congo', 'uganda', 'kenya'],
  israel: ['egypt', 'jordan', 'lebanon', 'syria'],
  jordan: ['egypt', 'israel', 'syria', 'iraq', 'saudi'],
  saudi: ['egypt', 'jordan', 'iraq', 'kuwait', 'qatar', 'uae', 'oman', 'north_yemen', 'south_yemen'],
  syria: ['israel', 'lebanon', 'jordan', 'iraq', 'turkey'],
  lebanon: ['israel', 'syria'],
  iraq: ['syria', 'jordan', 'saudi', 'kuwait', 'iran', 'turkey'],
  kuwait: ['iraq', 'saudi'],
  qatar: ['saudi', 'uae'],
  uae: ['saudi', 'qatar', 'oman'],
  oman: ['saudi', 'uae', 'south_yemen'],
  north_yemen: ['saudi', 'south_yemen'],
  south_yemen: ['saudi', 'north_yemen', 'oman'],
  tunisia: ['libya', 'algeria'],
  algeria: ['libya', 'tunisia', 'morocco', 'mauritania', 'mali', 'niger'],
  morocco: ['algeria', 'western_sahara'],
  chad: ['libya', 'sudan', 'niger', 'nigeria', 'cameroon', 'central_african_rep'],
  ethiopia: ['sudan', 'somalia', 'djibouti', 'kenya'],
  congo: ['sudan', 'central_african_rep', 'congo_brazzaville', 'uganda', 'rwanda', 'burundi', 'tanzania', 'zambia', 'angola'],
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function getScenarioById(id: string): ScenarioConfig {
  return EGYPT_SCENARIOS.find((s) => s.id === id) ?? EGYPT_SCENARIOS[0];
}

function getMonthsBetween(startY: number, startM: number, endY: number, endM: number): number {
  return (endY - startY) * 12 + (endM - startM) + 1;
}

export function getPolicyCost(
  state: GameState,
  track: 'foreign' | 'society' | 'economic',
  targetId: string
): number {
  const currentId =
    track === 'foreign'
      ? state.foreignPolicy
      : track === 'society'
        ? state.societyPolicy
        : state.economicPolicy;

  const isLeavingFailState =
    currentId === 'military_deep_state' ||
    currentId === 'dying_dream' ||
    currentId === 'economic_stagnation';
  if (isLeavingFailState) return 500;

  if (
    track === 'foreign' &&
    targetId === 'pan_arabism' &&
    (state.egypt.leaderName.includes('Nasser') || state.flags.includes('uar_formed'))
  ) {
    return 100;
  }
  if (
    track === 'foreign' &&
    targetId === 'pan_africanism' &&
    state.flags.includes('pan_african_pivot')
  ) {
    return 100;
  }
  if (
    track === 'foreign' &&
    (targetId === 'positive_neutralism' || targetId === 'aggressive_anti_imperialism') &&
    state.egypt.traits.includes('non_aligned_leader')
  ) {
    return 0;
  }
  if (track === 'society' && targetId === 'popular_mobilization' && state.egypt.popularity >= 80) {
    return 100;
  }

  const list =
    track === 'foreign'
      ? FOREIGN_POLICIES
      : track === 'society'
        ? SOCIETY_POLICIES
        : ECONOMIC_POLICIES;
  const def = list.find((p) => p.id === targetId);
  return def?.baseSwitchCost ?? 150;
}

export function canSwitchPolicy(
  state: GameState,
  track: 'foreign' | 'society' | 'economic',
  targetId: string
): { allowed: boolean; reason?: string; cost: number } {
  const currentId =
    track === 'foreign'
      ? state.foreignPolicy
      : track === 'society'
        ? state.societyPolicy
        : state.economicPolicy;
  const currentMonths =
    track === 'foreign'
      ? state.foreignPolicyMonths
      : track === 'society'
        ? state.societyPolicyMonths
        : state.economicPolicyMonths;

  const cost = getPolicyCost(state, track, targetId);

  if (currentId === targetId) {
    return { allowed: false, reason: 'Policy already active.', cost };
  }
  if (
    targetId === 'military_deep_state' ||
    targetId === 'dying_dream' ||
    targetId === 'economic_stagnation'
  ) {
    return { allowed: false, reason: 'Crisis fail-states cannot be selected manually.', cost };
  }

  const list =
    track === 'foreign'
      ? FOREIGN_POLICIES
      : track === 'society'
        ? SOCIETY_POLICIES
        : ECONOMIC_POLICIES;
  const currentDef = list.find((p) => p.id === currentId);
  const reqMonths = currentDef?.removalCooldownMonths ?? 12;

  if (currentMonths < reqMonths) {
    return {
      allowed: false,
      reason: `Policy locked for ${reqMonths - currentMonths} more month(s) (${reqMonths}-mo cycle).`,
      cost,
    };
  }
  if (state.policyCooldown > 0) {
    return {
      allowed: false,
      reason: `Global policy cooldown active (${state.policyCooldown} mo remaining).`,
      cost,
    };
  }

  // Specific locks from egypt_26947fe9.txt
  if (track === 'foreign') {
    if (targetId === 'aggressive_anti_imperialism' && state.egypt.thirdWorldScore < -5) {
      return { allowed: false, reason: 'Locked while Third World score is below -5.', cost };
    }
    if (targetId === 'pro_soviet' && state.foreignPolicy === 'pro_american') {
      return { allowed: false, reason: 'Locked: move away from Pro-American Alignment first.', cost };
    }
    if (targetId === 'pro_american' && state.foreignPolicy === 'pro_soviet') {
      return { allowed: false, reason: 'Locked: move away from Pro-Soviet Alignment first.', cost };
    }
  }
  if (track === 'society') {
    if (targetId === 'pharaonic_projects' && !state.flags.includes('pharaonic_unlocked')) {
      return { allowed: false, reason: 'Unlocked once Aswan High Dam construction begins.', cost };
    }
    if (targetId === 'islamist_concessions' && state.countries.saudi?.isProtectorate) {
      return { allowed: false, reason: 'Locked: political Islam collapsed after Arabia joined UAR.', cost };
    }
  }
  if (track === 'economic') {
    if (targetId === 'extractive_economy') {
      const oilProvinces = Object.values(state.countries).filter(
        (c) => (c.isProtectorate || c.id === 'egypt') && c.isOilProducer
      ).length;
      if (oilProvinces < 2) {
        return {
          allowed: false,
          reason: `Requires 2+ oil-producing UAR provinces (currently ${oilProvinces}).`,
          cost,
        };
      }
    }
  }

  if (state.egypt.prestige < cost) {
    return { allowed: false, reason: `Requires ${cost} Prestige.`, cost };
  }

  return { allowed: true, cost };
}

export function switchPolicy(
  state: GameState,
  track: 'foreign' | 'society' | 'economic',
  targetId: string
): { state: GameState; error?: string } {
  const check = canSwitchPolicy(state, track, targetId);
  if (!check.allowed) {
    return { state, error: check.reason };
  }

  const next: GameState = {
    ...state,
    egypt: {
      ...state.egypt,
      prestige: state.egypt.prestige - check.cost,
    },
    policyCooldown: 6,
  };

  if (track === 'foreign') {
    next.foreignPolicy = targetId as ForeignPolicyId;
    next.foreignPolicyMonths = 0;
  } else if (track === 'society') {
    next.societyPolicy = targetId as SocietyPolicyId;
    next.societyPolicyMonths = 0;
    if (targetId === 'islamist_concessions') {
      next.egypt.ikhwanStrength = clamp(next.egypt.ikhwanStrength + 10, 0, 20);
    }
    if (state.societyPolicy === 'military_deep_state') {
      next.egypt.militaryCompetence = clamp(next.egypt.militaryCompetence + 1, 1, 10);
    }
  } else {
    next.economicPolicy = targetId as EconomicPolicyId;
    next.economicPolicyMonths = 0;
  }

  return { state: next };
}

export function computeMonthlyNetBudget(state: GameState): {
  grossIncome: number;
  expenses: number;
  net: number;
  breakdown: Array<{ label: string; amount: number }>;
} {
  if (state.suezWarActive) {
    return {
      grossIncome: 5,
      expenses: 0,
      net: 5,
      breakdown: [{ label: 'Suez War Emergency Treasury', amount: 5 }],
    };
  }

  const fDef = FOREIGN_POLICIES.find((p) => p.id === state.foreignPolicy);
  const sDef = SOCIETY_POLICIES.find((p) => p.id === state.societyPolicy);
  const eDef = ECONOMIC_POLICIES.find((p) => p.id === state.economicPolicy);

  const oilProtectorates = Object.values(state.countries).filter(
    (c) => c.isProtectorate && c.isOilProducer
  ).length;
  const oilRevenue = state.egypt.oilIncome + oilProtectorates * 5;
  const thirdWorldBonus =
    state.egypt.thirdWorldScore <= -6 || state.egypt.thirdWorldScore >= 8 ? 5 : 0;
  const diffMod = DIFFICULTY_BUDGET_MOD[state.difficulty];

  const grossIncome =
    state.egypt.baseIncome +
    state.egypt.suezIncome +
    oilRevenue +
    state.egypt.arabAidIncome +
    thirdWorldBonus +
    Math.max(0, diffMod);

  const policyNetExpense =
    (fDef?.monthlyCostDelta ?? 0) +
    (sDef?.monthlyCostDelta ?? 0) +
    (eDef?.monthlyCostDelta ?? 0);

  const rndExpense = state.rndProjects
    .filter((p) => p.active && !p.completed)
    .reduce((acc, p) => acc + p.monthlyCost, 0);

  const expenses =
    policyNetExpense +
    rndExpense +
    state.egypt.corruption +
    (diffMod < 0 ? Math.abs(diffMod) : 0);

  const net = grossIncome - expenses;

  const breakdown = [
    { label: 'Domestic Base Revenue', amount: state.egypt.baseIncome },
    ...(state.egypt.suezIncome > 0
      ? [{ label: 'Suez Canal Tolls', amount: state.egypt.suezIncome }]
      : []),
    ...(oilRevenue > 0 ? [{ label: 'Arabian & Sinai Oil', amount: oilRevenue }] : []),
    ...(state.egypt.arabAidIncome > 0
      ? [{ label: 'Foreign / Arab Aid', amount: state.egypt.arabAidIncome }]
      : []),
    ...(thirdWorldBonus > 0
      ? [{ label: 'Third World / Bloc Dividend', amount: thirdWorldBonus }]
      : []),
    { label: 'Policy Spendings (Agri/Ind/Arms/Soc)', amount: -policyNetExpense },
    ...(rndExpense > 0 ? [{ label: 'R&D & Mega-Projects', amount: -rndExpense }] : []),
    ...(state.egypt.corruption > 0
      ? [{ label: 'Deep State / Corruption', amount: -state.egypt.corruption }]
      : []),
  ];

  return { grossIncome, expenses, net, breakdown };
}

export function toggleRnDProject(state: GameState, projectId: string): GameState {
  const rndProjects = state.rndProjects.map((p) =>
    p.id === projectId && p.unlocked && !p.completed ? { ...p, active: !p.active } : p
  );
  return { ...state, rndProjects };
}

export function createInitialGameState(
  scenarioId: string,
  difficulty: DifficultyLevel
): GameState {
  const scenario = getScenarioById(scenarioId);
  const countries: Record<string, WorldCountry> = {};

  const scenarioOverrides = getScenarioCountryOverrides(scenario.id);

  for (const base of BASE_WORLD_COUNTRIES) {
    const timelineOverride = scenarioOverrides[base.id];
    const override = scenario.countryOverrides?.[base.id];
    const merged: WorldCountry = {
      ...base,
      ...(timelineOverride ?? {}),
      ...(override ?? {}),
    };
    if (merged.guerrillas && merged.guerrillas.length > 0) {
      merged.guerrilla = merged.guerrillas[0];
    } else if (merged.guerrilla) {
      merged.guerrillas = [merged.guerrilla];
    } else {
      merged.guerrillas = [];
    }
    countries[base.id] = merged;
  }

  // If UAR already formed at scenario start, expand sphere
  if (scenario.initialFlags.includes('uar_formed')) {
    for (const id of [
      'saudi',
      'north_yemen',
      'south_yemen',
      'oman',
      'uae',
      'qatar',
      'morocco',
      'algeria',
      'tunisia',
    ]) {
      if (countries[id]) {
        countries[id] = { ...countries[id], inEgyptSphere: true, contestation: 'Nasserism' };
      }
    }
  }

  const rndProjects = INITIAL_RND_PROJECTS.map((p) => {
    if (p.id === 'aswan_dam' && scenario.initialFlags.includes('aswan_started')) {
      const startProgress =
        scenario.startYear >= 1964 ? 48 : scenario.startYear >= 1963 ? 35 : scenario.startYear >= 1959 ? 16 : 0;
      return { ...p, unlocked: true, active: true, progress: startProgress };
    }
    return { ...p };
  });

  const initialFlags = [...scenario.initialFlags];
  if (scenario.initialFlags.includes('aswan_started')) {
    initialFlags.push('pharaonic_unlocked');
  }

  const totalMonths = getMonthsBetween(
    scenario.startYear,
    scenario.startMonth,
    scenario.endYear,
    scenario.endMonth
  );

  const initialState: GameState = {
    scenarioId: scenario.id,
    difficulty,
    turn: 0,
    totalMonths,
    startYear: scenario.startYear,
    startMonth: scenario.startMonth,
    year: scenario.startYear,
    month: scenario.startMonth,
    defcon: scenario.startingDefcon,
    usaPrestige: scenario.usaStartPrestige,
    ussrPrestige: scenario.ussrStartPrestige,
    lastMonthEgyptPrestigeDelta: 0,
    lastMonthUsaPrestigeDelta: 0,
    lastMonthUssrPrestigeDelta: 0,
    egypt: { ...scenario.initialEgypt },
    foreignPolicy: scenario.initialForeignPolicy,
    societyPolicy: scenario.initialSocietyPolicy,
    economicPolicy: scenario.initialEconomicPolicy,
    foreignPolicyMonths: 12,
    societyPolicyMonths: 12,
    economicPolicyMonths: 12,
    policyCooldown: 0,
    flags: initialFlags,
    rndProjects,
    countries,
    triggeredEventIds: [],
    activeEvent: null,
    speakUsedThisTurn: false,
    suezWarActive: false,
    enemyForces: 0,
    monthlyReport: [],
    tickerItems: [
      {
        id: 'init-1',
        column: 'world',
        actorFlag: '🇪🇬',
        text: `${scenario.title}: ${scenario.openingText.slice(0, 118)}...`,
      },
      {
        id: 'init-2',
        column: 'world',
        actorFlag: '🇨🇳',
        text: 'China: modernization of the armed forces',
      },
    ],
    outcome: null,
  };

  // Opening event if present
  const opening = EGYPT_EVENTS.find(
    (e) =>
      e.triggerTurnOffset === 0 &&
      (!e.scenarioIds || e.scenarioIds.includes(scenario.id))
  );
  if (opening) {
    initialState.activeEvent = opening;
    initialState.triggeredEventIds.push(opening.id);
  } else {
    initialState.activeEvent = {
      id: `opening_${scenario.id}`,
      title: scenario.title,
      imageVariant: 'briefing',
      description: scenario.openingText,
      choices: [
        {
          id: 'begin_scenario',
          label: 'Assume Command in Cairo',
          effectsText: [
            `Leader: ${scenario.initialEgypt.leaderName} · Budget: $${scenario.initialEgypt.budget}.`,
            `Starting Foreign Policy: ${
              FOREIGN_POLICIES.find((p) => p.id === scenario.initialForeignPolicy)?.title ?? ''
            }.`,
          ],
          effects: { prestigeDelta: 5 },
        },
      ],
    };
  }

  return initialState;
}

export type CountryActionType =
  | 'improve_relations'
  | 'economic_aid'
  | 'sign_defense_treaty'
  | 'sign_economic_treaty'
  | 'create_opposition'
  | 'fund_guerrilla'
  | 'uar_create_militia'
  | 'uar_speak_to_people'
  | 'invade_or_pressure';

export function performCountryAction(
  state: GameState,
  countryId: string,
  actionType: CountryActionType
): { state: GameState; message: string; success: boolean; error?: string } {
  const target = state.countries[countryId];
  if (!target || target.id === 'egypt') {
    return { state, message: 'Cannot target Egypt with external diplomacy.', success: false, error: 'Invalid target.' };
  }

  const nextCountries = { ...state.countries };
  const updated: WorldCountry = { ...target };
  const nextEgypt = { ...state.egypt };
  const nextFlags = [...state.flags];
  let defcon = state.defcon;

  // Helpers for policy bonuses
  const isArab = Boolean(target.isArab);
  const isAfrican = Boolean(target.isAfrican);
  const isNonAligned = target.bloc === 'NON_ALIGNED';

  const diploBonus =
    (state.foreignPolicy === 'non_interference' ? -3 : 0) +
    (state.foreignPolicy === 'positive_neutralism' && isNonAligned ? 1 : 0) +
    (state.foreignPolicy === 'aggressive_anti_imperialism' && isNonAligned ? 3 : 0) +
    (state.foreignPolicy === 'pan_arabism' && isArab ? 1 : 0) +
    (state.foreignPolicy === 'pan_africanism' && isAfrican ? 1 : 0) +
    (state.foreignPolicy === 'pro_soviet' && target.bloc.startsWith('USSR') ? 1 : 0) +
    (state.foreignPolicy === 'pro_american' && target.bloc.startsWith('USA') ? 1 : 0) +
    (state.foreignPolicy === 'pro_american' && isNonAligned ? -1 : 0) +
    (state.societyPolicy === 'garden_of_socialism' && target.government === 'PeoplesRepublic' ? 1 : 0) +
    (state.societyPolicy === 'popular_mobilization' && target.inEgyptSphere ? -2 : 0) +
    (state.egypt.popularity >= 75 && target.inEgyptSphere ? -1 : 0) +
    (state.egypt.traits.includes('non_aligned_leader') && isNonAligned ? 2 : 0);

  const subvertBonus =
    (state.foreignPolicy === 'non_interference' ? -3 : 0) +
    (state.foreignPolicy === 'aggressive_anti_imperialism' ? 1 : 0) +
    (state.foreignPolicy === 'aggressive_anti_imperialism' &&
    (target.government === 'Colony' || target.isProtectorate)
      ? 3
      : 0) +
    (state.foreignPolicy === 'pan_arabism' && isArab ? 2 : 0) +
    (state.foreignPolicy === 'pan_africanism' && isAfrican ? 2 : 0) +
    (state.societyPolicy === 'popular_mobilization' && target.inEgyptSphere ? 2 : 0) +
    (state.societyPolicy === 'dying_dream' && isArab ? -3 : 0) +
    (state.egypt.traits.includes('voice_of_arabs') && target.inEgyptSphere ? 2 : 0) +
    (state.egypt.traits.includes('anti_imperialist_beacon') && target.government === 'Colony'
      ? 4
      : 0) +
    (state.egypt.popularity >= 70 && target.inEgyptSphere ? 2 : 0);

  if (actionType === 'improve_relations') {
    if (
      ((target.id === 'uk' || target.id === 'france') && nextEgypt.traits.includes('suez_occupied')) ||
      (target.id === 'israel' && nextEgypt.traits.includes('sinai_occupied'))
    ) {
      const err =
        'Nasser is already in enough trouble as it is: it would be political suicide to attempt mending relations with a country that has seized Egyptian territory!';
      return { state, message: err, success: false, error: err };
    }
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }
    nextEgypt.budget -= 5;
    const gain = clamp(12 + diploBonus * 3 + Math.round(nextEgypt.thirdWorldScore / 2), 4, 28);
    updated.relationWithEgypt = clamp(updated.relationWithEgypt + gain, -100, 100);
    nextEgypt.prestige += 5;
    nextCountries[countryId] = updated;
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `Cairo envoys improve ties with ${target.name} (+${gain} Relations, +5 Prestige).`,
    };
  }

  if (actionType === 'economic_aid') {
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }
    nextEgypt.budget -= 5;
    updated.relationWithEgypt = clamp(updated.relationWithEgypt + 15 + diploBonus * 2, -100, 100);
    updated.stability = clamp(updated.stability + 1, 1, 10);
    let extraNote = '';
    if (updated.isProtectorate) {
      updated.neglect = Math.max(0, updated.neglect - 5);
      extraNote = ' · Neglect -5';
    }
    if (state.societyPolicy === 'pharaonic_projects') {
      nextEgypt.development = clamp(nextEgypt.development + 2, 0, 300);
    }
    nextEgypt.prestige += 8;
    nextCountries[countryId] = updated;
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `Economic Aid dispatched to ${target.name} (Stability +1, Relations +15${extraNote}).`,
    };
  }

  if (actionType === 'sign_defense_treaty') {
    if (updated.hasDefenseTreaty) {
      return { state, message: 'Defense treaty already active.', success: false, error: 'Already signed.' };
    }
    const arabUnited = nextEgypt.traits.includes('arab_united');
    const panAfricanGuerrillaVictory = target.guerrilla?.alignment === 'Pan-Africanist';
    if (!target.inEgyptSphere && !arabUnited && !panAfricanGuerrillaVictory) {
      const err =
        'What could little Egypt ever do to protect a country from aggression? We will not be taken seriously outside our sphere of influence.';
      return { state, message: err, success: false, error: err };
    }
    if (target.government === 'Monarchy' && !state.flags.includes('naksa_occurred') && !arabUnited) {
      const err =
        'Nasser has thoroughly alienated Middle Eastern monarchies—why would a king ally with someone advocating his overthrow?';
      return { state, message: err, success: false, error: err };
    }
    if (target.government === 'IslamicState') {
      const err =
        'Nasser’s secular Egypt and a hardline Islamic state combined? Sworn enemies will never form a lasting defense pact.';
      return { state, message: err, success: false, error: err };
    }
    if (
      target.government === 'PeoplesRepublic' &&
      state.foreignPolicy !== 'pro_soviet' &&
      !arabUnited
    ) {
      const err =
        'Despite friendly moments with Moscow, Nasser jails domestic communists—an alliance with a People’s Republic is blocked unless Egypt adopts Pro-Soviet Alignment.';
      return { state, message: err, success: false, error: err };
    }
    const threshold = clamp(45 - diploBonus * 5, 20, 65);
    if (target.relationWithEgypt < threshold) {
      const err = `${target.name} relations (${target.relationWithEgypt}) must reach at least ${threshold} to sign a Defense Pact.`;
      return { state, message: err, success: false, error: err };
    }
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }

    nextEgypt.budget -= 5;
    updated.hasDefenseTreaty = true;
    updated.hasEconomicTreaty = true;
    updated.bloc = 'PLAYER';
    nextEgypt.prestige += target.prestigeValue;

    // If UAR exists & target is Arab republic/dictatorship, can integrate as protectorate!
    let msg = `Defense Pact signed with ${target.name} (+${target.prestigeValue} Prestige)!`;
    if (state.flags.includes('uar_formed') && target.isArab && target.id !== 'israel') {
      updated.isProtectorate = true;
      updated.neglect = 10;
      msg = `${target.name} joins the United Arab Republic (+${target.prestigeValue} Prestige)!`;
      if (target.id === 'iraq') nextFlags.push('iraq_in_uar');
    }

    nextCountries[countryId] = updated;
    const nextState = checkSphereMilestones({
      ...state,
      egypt: nextEgypt,
      countries: nextCountries,
      flags: Array.from(new Set(nextFlags)),
    });
    return { state: nextState, success: true, message: msg };
  }

  if (actionType === 'sign_economic_treaty') {
    if (updated.hasEconomicTreaty) {
      return { state, message: 'Economic treaty already signed.', success: false, error: 'Already signed.' };
    }
    const threshold = clamp(35 - diploBonus * 5 - Math.round(nextEgypt.thirdWorldScore), 15, 60);
    if (target.relationWithEgypt < threshold) {
      const err = `${target.name} relations (${target.relationWithEgypt}) must reach at least ${threshold} for an Economic Treaty.`;
      return { state, message: err, success: false, error: err };
    }
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }
    nextEgypt.budget -= 5;
    updated.hasEconomicTreaty = true;
    nextEgypt.prestige += 20;
    nextCountries[countryId] = updated;
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `Economic & Trade Agreement signed with ${target.name} (+20 Prestige).`,
    };
  }

  if (actionType === 'create_opposition') {
    if (updated.opposition === 'EGYPT') {
      return { state, message: 'Pro-Egyptian opposition already active there.', success: false, error: 'Already exists.' };
    }
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }
    nextEgypt.budget -= 5;
    const chance = clamp(0.45 + subvertBonus * 0.08 + (10 - target.stability) * 0.04, 0.2, 0.95);
    if (Math.random() <= chance) {
      updated.opposition = 'EGYPT';
      updated.stability = clamp(updated.stability - 1, 1, 10);
      nextEgypt.prestige += 15;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries },
        success: true,
        message: `Nasserist opposition cell organized inside ${target.name} (-1 Stability, +15 Prestige).`,
      };
    }
    return {
      state: { ...state, egypt: nextEgypt },
      success: false,
      message: `Security forces in ${target.name} disrupted Cairo’s clandestine organizers.`,
    };
  }

  if (actionType === 'fund_guerrilla') {
    if (!state.flags.includes('nasser_in_charge')) {
      const err = 'Egypt cannot organize armed guerrillas until Gamal Abdel Nasser leads the state.';
      return { state, message: err, success: false, error: err };
    }
    const isSubSaharan = isAfrican && !isArab;
    const canPanAfrican = state.foreignPolicy === 'pan_africanism' && isSubSaharan;
    const canAntiColonial =
      target.government === 'Colony' && nextEgypt.traits.includes('anti_imperialist_beacon');
    if (!target.inEgyptSphere && !isArab && !canPanAfrican && !canAntiColonial) {
      const err = `Cairo lacks guerrilla reach in ${target.name} (outside Arab sphere / Pan-African mandate).`;
      return { state, message: err, success: false, error: err };
    }
    if (nextEgypt.budget < 10) {
      return { state, message: 'Insufficient budget ($10 required).', success: false, error: 'Need $10.' };
    }
    nextEgypt.budget -= 10;

    if (updated.guerrilla || (updated.guerrillas && updated.guerrillas.length > 0)) {
      const list = [...getCountryGuerrillas(updated)];
      const idx = Math.max(
        0,
        list.findIndex((g) => g.alignment === 'Nasserist' || g.alignment === 'Pan-Africanist')
      );
      const targetG = list[idx];
      const nextStr = Math.min(targetG.maxStrength, targetG.strength + 2);
      list[idx] = { ...targetG, strength: nextStr };
      const synced = syncCountryGuerrillas(updated, list);
      synced.stability = clamp(updated.stability - 1, 1, 10);
      nextEgypt.prestige += 20;

      // Guerrilla victory check!
      if (nextStr >= targetG.maxStrength || synced.stability <= 2) {
        synced.guerrilla = null;
        synced.guerrillas = [];
        synced.government = 'Republic';
        synced.bloc = state.flags.includes('uar_formed') && isArab ? 'PLAYER' : 'NON_ALIGNED';
        synced.stability = 5;
        synced.relationWithEgypt = 80;
        synced.hasAlert = false;
        if (state.flags.includes('uar_formed') && isArab && synced.id !== 'israel') {
          synced.isProtectorate = true;
          synced.hasDefenseTreaty = true;
          synced.hasEconomicTreaty = true;
          synced.neglect = 10;
          if (synced.id === 'iraq') nextFlags.push('iraq_in_uar');
        } else if (canPanAfrican) {
          synced.hasDefenseTreaty = true;
        }
        nextEgypt.prestige += target.prestigeValue * 2;
        nextEgypt.popularity = clamp(nextEgypt.popularity + 5, 0, 100);
        nextCountries[countryId] = synced;
        return {
          state: checkSphereMilestones({
            ...state,
            egypt: nextEgypt,
            countries: nextCountries,
            flags: Array.from(new Set(nextFlags)),
          }),
          success: true,
          message: `Revolutionary victory in ${target.name}! New Nasserist government aligns with Cairo (+${
            target.prestigeValue * 2
          } Prestige)!`,
        };
      }

      nextCountries[countryId] = synced;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries },
        success: true,
        message: `Arms delivered to ${targetG.name} in ${target.name} (Strength ${nextStr}/${targetG.maxStrength}).`,
      };
    }

    const pool = canPanAfrican ? PAN_AFRICAN_GUERRILLA_NAMES : ARAB_GUERRILLA_NAMES;
    const gName = pool[Math.floor(Math.random() * pool.length)];
    const newG: GuerrillaGroup = {
      id: `${countryId}_${Date.now()}`,
      name: gName,
      flag: updated.flag,
      strength: 2,
      maxStrength: 6,
      alignment: canPanAfrican ? 'Pan-Africanist' : 'Nasserist',
      relationWithEgypt: 70,
      relationWithUSA: -40,
      relationWithUSSR: 25,
      traits: [
        'Rural Guerrilla',
        canPanAfrican ? 'Pan-Africanist' : 'Nasserist',
      ],
    };
    const syncedNew = syncCountryGuerrillas(updated, [newG]);
    syncedNew.hasAlert = true;
    syncedNew.stability = clamp(updated.stability - 1, 1, 10);
    nextEgypt.prestige += 25;
    nextCountries[countryId] = syncedNew;
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `${gName} takes up arms inside ${target.name}! (+25 Prestige)`,
    };
  }

  if (actionType === 'uar_create_militia') {
    if (!target.isProtectorate) {
      return { state, message: 'Only available in UAR protectorates.', success: false, error: 'Not a protectorate.' };
    }
    if (nextEgypt.budget < 5) {
      return { state, message: 'Insufficient budget ($5 required).', success: false, error: 'Need $5.' };
    }
    nextEgypt.budget -= 5;
    const chance = clamp(0.5 + (nextEgypt.popularity - 50) * 0.005 - updated.neglect * 0.003, 0.2, 0.95);
    if (Math.random() <= chance) {
      updated.stability = clamp(updated.stability + 1, 1, 10);
      updated.opposition = null;
      const currentList = getCountryGuerrillas(updated);
      if (currentList.length > 0) {
        const nextList = currentList
          .map((g) => {
            if (g.alignment === 'Nasserist' || g.alignment === 'Pan-Africanist') return g;
            const rem = g.strength - 2;
            return rem > 0 ? { ...g, strength: rem } : null;
          })
          .filter((g): g is GuerrillaGroup => g !== null);
        Object.assign(updated, syncCountryGuerrillas(updated, nextList));
      }
      nextEgypt.prestige += 15;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries },
        success: true,
        message: `Popular Nasserist Organization secures ${target.name} (Stability +1, hostile cells suppressed).`,
      };
    }
    return {
      state: { ...state, egypt: nextEgypt },
      success: false,
      message: `Influenced by enemy propaganda, militias in ${target.name} hesitate to muster.`,
    };
  }

  if (actionType === 'uar_speak_to_people') {
    if (!target.isProtectorate) {
      return { state, message: 'Only available in UAR protectorates.', success: false, error: 'Not a protectorate.' };
    }
    if (state.speakUsedThisTurn) {
      return {
        state,
        message: 'Nasser can only visit one UAR province per month.',
        success: false,
        error: 'Already used this month.',
      };
    }
    if (state.flags.includes('nasser_passed')) {
      return { state, message: 'Speak to the People requires Gamal Abdel Nasser.', success: false, error: 'Nasser has passed.' };
    }
    const bonus = state.societyPolicy === 'popular_mobilization' ? 0.15 : 0;
    const chance = clamp(0.55 + (nextEgypt.popularity - 40) * 0.006 + bonus, 0.25, 0.95);
    if (Math.random() <= chance) {
      updated.neglect = Math.max(0, updated.neglect - 10);
      updated.stability = clamp(updated.stability + 1, 1, 10);
      if (updated.stability >= 6 && updated.opposition) {
        updated.opposition = null;
      }
      nextEgypt.popularity = clamp(nextEgypt.popularity + 1, 0, 100);
      nextEgypt.prestige += 20;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries, speakUsedThisTurn: true },
        success: true,
        message: `Nasser’s fiery address in ${target.name} rallies crowds! (Neglect -10, Stability +1, Popularity +1).`,
      };
    }
    return {
      state: { ...state, speakUsedThisTurn: true },
      success: false,
      message: `Cynical crowds in ${target.name} ignore Nasser’s broadcast this month.`,
    };
  }

  if (actionType === 'invade_or_pressure') {
    const bordersProtectorate = Object.values(state.countries).some(
      (c) => c.isProtectorate && (COUNTRY_NEIGHBORS[c.id] ?? []).includes(target.id)
    );
    const canInvade =
      nextEgypt.traits.includes('arab_united') ||
      EGYPT_NEIGHBOR_IDS.has(target.id) ||
      bordersProtectorate;

    if (!canInvade) {
      const err =
        'You and what army? Egypt lacks power-projection beyond its borders and UAR protectorates until Arab unity is achieved.';
      return { state, message: err, success: false, error: err };
    }
    if (nextEgypt.budget < 10) {
      return { state, message: 'Insufficient budget ($10 required).', success: false, error: 'Need $10.' };
    }
    nextEgypt.budget -= 10;
    defcon = clamp(defcon - 1, 1, 5);
    const power = nextEgypt.militaryCompetence + (nextEgypt.traits.includes('egyptian_nukes') ? 4 : 0);
    if (power >= target.stability) {
      updated.relationWithEgypt = clamp(updated.relationWithEgypt - 20, -100, 100);
      updated.stability = clamp(updated.stability - 2, 1, 10);
      nextEgypt.prestige += 40;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries, defcon },
        success: true,
        message: `Egyptian military pressure forces concessions along ${target.name}’s border! (+40 Prestige, DEFCON ${defcon}).`,
      };
    }
    nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 20);
    return {
      state: { ...state, egypt: nextEgypt, defcon },
      success: false,
      message: `${target.name} holds the border against Cairo’s military pressure (-20 Prestige).`,
    };
  }

  return { state, message: 'Unknown action.', success: false };
}

export type GuerrillaActionType =
  | 'contact_or_suppress'
  | 'aid_small'
  | 'aid_medium'
  | 'aid_heavy';

export function performGuerrillaAction(
  state: GameState,
  countryId: string,
  guerrillaIndex: number,
  actionType: GuerrillaActionType
): {
  state: GameState;
  message: string;
  success: boolean;
  error?: string;
  report?: ActionReport;
} {
  const target = state.countries[countryId];
  if (!target) {
    return { state, message: 'Invalid country.', success: false, error: 'Invalid target.' };
  }

  const list = [...getCountryGuerrillas(target)];
  const g = list[guerrillaIndex];
  if (!g) {
    return { state, message: 'Selected guerrilla no longer active.', success: false, error: 'Not found.' };
  }

  const cost =
    actionType === 'aid_heavy' ? 25 : actionType === 'aid_medium' ? 10 : 5;
  if (state.egypt.budget < cost) {
    return {
      state,
      message: `Insufficient budget ($${cost} required).`,
      success: false,
      error: `Need $${cost}.`,
    };
  }

  const nextCountries = { ...state.countries };
  const nextEgypt = { ...state.egypt, budget: state.egypt.budget - cost };
  const nextFlags = [...state.flags];
  const beforeRel = getRelDescriptorText(target.relationWithEgypt);
  const beforePrestige = state.egypt.prestige;
  const beforeStrength = g.strength;

  const isHostileToCairo =
    g.alignment === 'Royalist' || (g.alignment === 'Separatist' && target.isProtectorate);

  if (actionType === 'contact_or_suppress') {
    if (isHostileToCairo) {
      // Counter-insurgency sweep ($5)
      const nextStr = Math.max(0, g.strength - 1);
      if (nextStr <= 0) {
        list.splice(guerrillaIndex, 1);
      } else {
        list[guerrillaIndex] = { ...g, strength: nextStr };
      }
      nextEgypt.prestige += 15;
      const updated = syncCountryGuerrillas(target, list);
      nextCountries[countryId] = updated;
      const afterRel = getRelDescriptorText(updated.relationWithEgypt);
      const report: ActionReport = {
        category: 'SUBVERSION',
        targetName: g.name,
        lines: [
          nextStr <= 0
            ? `${g.name} has been disbanded by security operations!`
            : `Counter-insurgency pressure weakened ${g.name} (-1 Strength).`,
          `Budget left: ${nextEgypt.budget}`,
        ],
        budgetLeft: nextEgypt.budget,
        before: {
          relationsWithTargetLabel: beforeRel.text,
          relationsWithTargetColor: beforeRel.color,
          prestige: beforePrestige,
          guerrillaStrength: beforeStrength,
        },
        after: {
          relationsWithTargetLabel: afterRel.text,
          relationsWithTargetColor: afterRel.color,
          prestige: nextEgypt.prestige,
          guerrillaStrength: nextStr,
        },
      };
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries },
        success: true,
        message: `Counter-operations degraded ${g.name} in ${target.name} (+15 Prestige).`,
        report,
      };
    }

    // Establish / deepen Cairo liaison with guerrilla ($5)
    const relGain = 20;
    const nextGRel = clamp((g.relationWithEgypt ?? 20) + relGain, -100, 100);
    list[guerrillaIndex] = { ...g, relationWithEgypt: nextGRel };
    const updated = syncCountryGuerrillas(target, list);
    updated.relationWithEgypt = clamp(target.relationWithEgypt - 5, -100, 100);
    nextEgypt.prestige += 10;
    nextCountries[countryId] = updated;
    const afterRel = getRelDescriptorText(updated.relationWithEgypt);
    const report: ActionReport = {
      category: 'DIPLOMACY',
      targetName: g.name,
      lines: [
        `Cairo intelligence established direct liaison channels with ${g.name}.`,
        `Your relations with ${g.name} improved (+${relGain}).`,
        `Budget left: ${nextEgypt.budget}`,
      ],
      budgetLeft: nextEgypt.budget,
      before: {
        relationsWithTargetLabel: beforeRel.text,
        relationsWithTargetColor: beforeRel.color,
        prestige: beforePrestige,
        guerrillaStrength: beforeStrength,
      },
      after: {
        relationsWithTargetLabel: afterRel.text,
        relationsWithTargetColor: afterRel.color,
        prestige: nextEgypt.prestige,
        guerrillaStrength: g.strength,
      },
    };
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `Established clandestine ties with ${g.name} (+10 Prestige).`,
      report,
    };
  }

  // Military Aid ($5 / $10 / $25)
  const hasExtraterritorial = g.traits?.includes('Extraterritorial Base');
  const baseGain =
    actionType === 'aid_heavy' ? 5 : actionType === 'aid_medium' ? 3 : hasExtraterritorial ? 2 : 1;
  const relPenalty = actionType === 'aid_heavy' ? 25 : actionType === 'aid_medium' ? 15 : 10;
  const prestigeDelta = actionType === 'aid_heavy' ? 35 : actionType === 'aid_medium' ? 20 : 10;

  const nextStr = Math.min(g.maxStrength, g.strength + baseGain);
  list[guerrillaIndex] = {
    ...g,
    strength: nextStr,
    relationWithEgypt: clamp((g.relationWithEgypt ?? 20) + 15, -100, 100),
  };

  let updated = syncCountryGuerrillas(target, list);
  updated.relationWithEgypt = clamp(target.relationWithEgypt - relPenalty, -100, 100);
  updated.stability = clamp(
    target.stability - (actionType === 'aid_heavy' ? 2 : 1),
    1,
    10
  );
  nextEgypt.prestige += prestigeDelta;

  // Regional neighbors react to arms trafficking
  const neighborIds = COUNTRY_NEIGHBORS[countryId] ?? [];
  const warningCountries: string[] = [];
  for (const nId of neighborIds.slice(0, 3)) {
    const neighbor = nextCountries[nId];
    if (neighbor && neighbor.id !== 'egypt' && !neighbor.isProtectorate) {
      nextCountries[nId] = {
        ...neighbor,
        relationWithEgypt: clamp(neighbor.relationWithEgypt - 5, -100, 100),
      };
      warningCountries.push(neighbor.name);
    }
  }

  let victoryMsg: string | null = null;
  if (nextStr >= g.maxStrength || updated.stability <= 1) {
    list.splice(guerrillaIndex, 1);
    updated = syncCountryGuerrillas(updated, list);
    updated.government =
      g.alignment === 'Marxist' ? 'PeoplesRepublic' : 'Republic';
    updated.bloc =
      g.alignment === 'Marxist'
        ? 'USSR_SPHERE'
        : state.flags.includes('uar_formed') && target.isArab
          ? 'PLAYER'
          : 'NON_ALIGNED';
    updated.stability = 5;
    updated.relationWithEgypt = 80;
    updated.colonialMaster = undefined;
    if (state.flags.includes('uar_formed') && target.isArab && updated.id !== 'israel') {
      updated.isProtectorate = true;
      updated.hasDefenseTreaty = true;
      updated.hasEconomicTreaty = true;
      updated.neglect = 10;
      if (updated.id === 'iraq') nextFlags.push('iraq_in_uar');
    }
    nextEgypt.prestige += target.prestigeValue * 2;
    nextEgypt.popularity = clamp(nextEgypt.popularity + 4, 0, 100);
    victoryMsg = `${g.name} has overthrown the government of ${target.name}! (+${
      target.prestigeValue * 2
    } Prestige)`;
  }

  nextCountries[countryId] = updated;
  const afterRel = getRelDescriptorText(updated.relationWithEgypt);
  const lines = [
    'Your aid has reinforced the guerrilla',
    "Your relations with this country's government are deteriorating (if they could be even worse)",
  ];
  if (victoryMsg) lines.unshift(victoryMsg);

  const report: ActionReport = {
    category: 'MILITARY AID',
    targetName: g.name,
    lines,
    warningCountries: warningCountries.length > 0 ? warningCountries : undefined,
    budgetLeft: nextEgypt.budget,
    before: {
      relationsWithTargetLabel: beforeRel.text,
      relationsWithTargetColor: beforeRel.color,
      prestige: beforePrestige,
      guerrillaStrength: beforeStrength,
    },
    after: {
      relationsWithTargetLabel: afterRel.text,
      relationsWithTargetColor: afterRel.color,
      prestige: nextEgypt.prestige,
      guerrillaStrength: nextStr,
    },
  };

  return {
    state: checkSphereMilestones({
      ...state,
      egypt: nextEgypt,
      countries: nextCountries,
      flags: Array.from(new Set(nextFlags)),
    }),
    success: true,
    message:
      victoryMsg ??
      `Delivered $${cost} arms aid to ${g.name} in ${target.name} (Strength ${nextStr}/${g.maxStrength}).`,
    report,
  };
}

function checkSphereMilestones(state: GameState): GameState {
  const nextFlags = [...state.flags];
  const protectorates = Object.values(state.countries).filter((c) => c.isProtectorate);
  if (protectorates.length >= 3 && !nextFlags.includes('uar_3_protectorates')) {
    nextFlags.push('uar_3_protectorates');
  }

  const allArabDef = CORE_ARAB_SPHERE_IDS.every(
    (id) => state.countries[id]?.hasDefenseTreaty || state.countries[id]?.isProtectorate
  );
  if (allArabDef && !nextFlags.includes('arab_unity_achieved')) {
    nextFlags.push('arab_unity_achieved');
  }

  return { ...state, flags: nextFlags };
}

export function resolveEventChoice(state: GameState, choice: EventChoice): GameState {
  const eff = choice.effects;
  const nextEgypt = { ...state.egypt };
  const nextCountries = { ...state.countries };
  let nextFlags = [...state.flags];
  let nextForeign = state.foreignPolicy;
  let nextSociety = state.societyPolicy;
  let nextEconomic = state.economicPolicy;
  let nextForeignMonths = state.foreignPolicyMonths;
  let nextSocietyMonths = state.societyPolicyMonths;
  let nextEconomicMonths = state.economicPolicyMonths;
  let nextDefcon = state.defcon;
  let nextUsaPrestige = state.usaPrestige;
  let nextUssrPrestige = state.ussrPrestige;
  let suezWarActive = state.suezWarActive;
  let enemyForces = state.enemyForces;
  let rndProjects = [...state.rndProjects];
  let outcome = state.outcome;

  if (eff.budgetDelta) nextEgypt.budget += eff.budgetDelta;
  if (eff.prestigeDelta) nextEgypt.prestige = Math.max(0, nextEgypt.prestige + eff.prestigeDelta);
  if (eff.popularityDelta) nextEgypt.popularity = clamp(nextEgypt.popularity + eff.popularityDelta, 0, 100);
  if (eff.popularityDivide) nextEgypt.popularity = clamp(Math.floor(nextEgypt.popularity / eff.popularityDivide), 0, 100);
  if (eff.setPopularity !== undefined) nextEgypt.popularity = clamp(eff.setPopularity, 0, 100);
  if (eff.thirdWorldDelta) nextEgypt.thirdWorldScore = clamp(nextEgypt.thirdWorldScore + eff.thirdWorldDelta, -10, 10);
  if (eff.setThirdWorld !== undefined) nextEgypt.thirdWorldScore = clamp(eff.setThirdWorld, -10, 10);
  if (eff.ikhwanDelta) nextEgypt.ikhwanStrength = clamp(nextEgypt.ikhwanStrength + eff.ikhwanDelta, 0, 20);
  if (eff.militaryDelta) nextEgypt.militaryCompetence = clamp(nextEgypt.militaryCompetence + eff.militaryDelta, 1, 10);
  if (eff.developmentDelta) nextEgypt.development = clamp(nextEgypt.development + eff.developmentDelta, 0, 300);
  if (eff.suezIncomeDelta) nextEgypt.suezIncome = Math.max(0, nextEgypt.suezIncome + eff.suezIncomeDelta);
  if (eff.oilIncomeDelta) nextEgypt.oilIncome = Math.max(0, nextEgypt.oilIncome + eff.oilIncomeDelta);
  if (eff.arabAidDelta) nextEgypt.arabAidIncome = Math.max(0, nextEgypt.arabAidIncome + eff.arabAidDelta);
  if (eff.defconDelta) nextDefcon = clamp(nextDefcon + eff.defconDelta, 1, 5);
  if (eff.usaPrestigeDelta) nextUsaPrestige = Math.max(0, nextUsaPrestige + eff.usaPrestigeDelta);
  if (eff.ussrPrestigeDelta) nextUssrPrestige = Math.max(0, nextUssrPrestige + eff.ussrPrestigeDelta);

  if (eff.newLeader) nextEgypt.leaderName = eff.newLeader;
  if (eff.newNationName) nextEgypt.nationName = eff.newNationName;
  if (eff.foreignPolicy) {
    nextForeign = eff.foreignPolicy;
    nextForeignMonths = 0;
  }
  if (eff.societyPolicy) {
    nextSociety = eff.societyPolicy;
    nextSocietyMonths = 0;
  }
  if (eff.economicPolicy) {
    nextEconomic = eff.economicPolicy;
    nextEconomicMonths = 0;
  }

  if (eff.addTraits) {
    nextEgypt.traits = Array.from(new Set([...nextEgypt.traits, ...eff.addTraits]));
  }
  if (eff.removeTraits) {
    nextEgypt.traits = nextEgypt.traits.filter((t) => !eff.removeTraits?.includes(t));
  }
  if (eff.setFlags) {
    nextFlags = Array.from(new Set([...nextFlags, ...eff.setFlags]));
  }
  if (eff.clearFlags) {
    nextFlags = nextFlags.filter((f) => !eff.clearFlags?.includes(f));
  }

  if (eff.unlockRnD) {
    rndProjects = rndProjects.map((p) =>
      eff.unlockRnD?.includes(p.id) ? { ...p, unlocked: true } : p
    );
  }
  if (eff.unlockAllRnD) {
    rndProjects = rndProjects.map((p) => ({ ...p, unlocked: true }));
  }

  if (eff.expandSphere === 'UAR') {
    for (const id of [
      'saudi',
      'north_yemen',
      'south_yemen',
      'oman',
      'uae',
      'qatar',
      'morocco',
      'algeria',
      'tunisia',
    ]) {
      if (nextCountries[id]) {
        nextCountries[id] = {
          ...nextCountries[id],
          inEgyptSphere: true,
          contestation: 'Nasserism',
        };
      }
    }
  } else if (eff.expandSphere === 'PAN_AFRICAN') {
    for (const c of Object.values(nextCountries)) {
      if (c.isAfrican) {
        nextCountries[c.id] = {
          ...c,
          inEgyptSphere: true,
          contestation: c.isArab ? c.contestation : 'Pan-Africanism',
        };
      }
    }
  } else if (eff.expandSphere === 'VICTORY') {
    for (const c of Object.values(nextCountries)) {
      if (c.isArab && c.hasDefenseTreaty) {
        nextCountries[c.id] = {
          ...c,
          isProtectorate: true,
          bloc: 'PLAYER',
        };
      }
    }
  }

  if (eff.countryUpdates) {
    for (const cu of eff.countryUpdates) {
      const prev = nextCountries[cu.countryId];
      if (!prev) continue;
      const updatedGuerrillas =
        cu.guerrillas !== undefined
          ? cu.guerrillas
          : cu.guerrilla !== undefined
            ? cu.guerrilla
              ? [cu.guerrilla]
              : []
            : prev.guerrillas;
      nextCountries[cu.countryId] = {
        ...prev,
        bloc: cu.bloc ?? prev.bloc,
        government: cu.government ?? prev.government,
        relationWithEgypt: clamp(prev.relationWithEgypt + (cu.relationDelta ?? 0), -100, 100),
        stability: clamp(prev.stability + (cu.stabilityDelta ?? 0), 1, 10),
        isProtectorate: cu.isProtectorate ?? prev.isProtectorate,
        hasDefenseTreaty: cu.hasDefenseTreaty ?? prev.hasDefenseTreaty,
        hasEconomicTreaty: cu.hasEconomicTreaty ?? prev.hasEconomicTreaty,
        inEgyptSphere: cu.inEgyptSphere ?? prev.inEgyptSphere,
        opposition: cu.opposition !== undefined ? cu.opposition : prev.opposition,
        contestation: cu.contestation !== undefined ? cu.contestation : prev.contestation,
        guerrilla:
          cu.guerrilla !== undefined
            ? cu.guerrilla
            : updatedGuerrillas?.[0] ?? prev.guerrilla,
        guerrillas: updatedGuerrillas,
        neglect: clamp(prev.neglect + (cu.neglectDelta ?? 0), 0, 100),
        hasAlert: cu.hasAlert !== undefined ? cu.hasAlert : prev.hasAlert,
      };
    }
  }

  // Special event-specific branching
  if (eff.setFlags?.includes('suez_war_started')) {
    suezWarActive = true;
    enemyForces = 25;
  }
  if (eff.setFlags?.includes('portsaid_peoples_war')) {
    enemyForces += 5;
  }
  if (eff.clearFlags?.includes('suez_war_started')) {
    suezWarActive = false;
    enemyForces = 0;
  }
  if (eff.setFlags?.includes('amer_confronted_1962')) {
    if (nextEgypt.popularity >= 70) {
      nextEgypt.militaryCompetence = clamp(nextEgypt.militaryCompetence + 3, 1, 10);
      nextEgypt.popularity = clamp(nextEgypt.popularity + 5, 0, 100);
      nextEgypt.corruption = Math.max(0, nextEgypt.corruption - 5);
      nextFlags.push('amer_eliminated');
    } else {
      nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 250);
      nextEgypt.popularity = Math.floor(nextEgypt.popularity / 2);
      nextEgypt.militaryCompetence = clamp(nextEgypt.militaryCompetence - 2, 1, 10);
      nextSociety = 'military_deep_state';
      nextSocietyMonths = 0;
      nextEgypt.traits = Array.from(new Set([...nextEgypt.traits, 'discredited']));
    }
  }
  if (eff.setFlags?.includes('fajr_launched')) {
    const winProb = clamp(
      0.3 + (nextEgypt.militaryCompetence - 3) * 0.1 + (nextFlags.includes('amer_eliminated') ? 0.15 : 0),
      0.15,
      0.9
    );
    nextFlags.push(Math.random() <= winProb ? 'barakah_pending' : 'naksa_pending');
  }
  if (eff.setFlags?.includes('waited_1967')) {
    const defendProb = clamp(
      0.15 + (nextEgypt.militaryCompetence - 4) * 0.1 + (nextFlags.includes('amer_eliminated') ? 0.2 : 0),
      0.1,
      0.8
    );
    nextFlags.push(Math.random() <= defendProb ? 'barakah_pending' : 'naksa_pending');
  }
  if (eff.setFlags?.includes('nasser_passed')) {
    if (nextFlags.includes('vp_boghdadi')) {
      nextEgypt.leaderName = 'Abdel Latif Boghdadi';
    } else if (nextFlags.includes('vp_sabri')) {
      nextEgypt.leaderName = 'Ali Sabri';
      nextForeign = 'pro_soviet';
      nextSociety = 'garden_of_socialism';
    } else if (nextFlags.includes('vp_mohieddin')) {
      nextEgypt.leaderName = 'Zakaria Mohieddin';
      nextForeign = 'pro_american';
    } else if (nextFlags.includes('vp_assad')) {
      nextEgypt.leaderName = 'Hafez al-Assad';
      nextSociety = 'militarized_society';
      nextForeign = 'positive_neutralism';
    } else {
      nextEgypt.leaderName = 'Anwar el-Sadat';
    }
  }

  if (eff.endGameStatus) {
    outcome = {
      status: eff.endGameStatus,
      title: eff.endGameTitle ?? 'CAMPAIGN ENDED',
      reason: eff.endGameReason ?? 'The era of Gamal Abdel Nasser has concluded.',
    };
  }

  let nextActiveEvent: HistoricalEvent | null = null;
  const triggered = [...state.triggeredEventIds];
  if (eff.triggerNextEventId) {
    const chained = EGYPT_EVENTS.find((e) => e.id === eff.triggerNextEventId);
    if (chained && !triggered.includes(chained.id)) {
      nextActiveEvent = chained;
      triggered.push(chained.id);
    }
  }
  // Immediate follow-up if 1967 battle flag just set
  if (!nextActiveEvent && (nextFlags.includes('barakah_pending') || nextFlags.includes('naksa_pending'))) {
    const targetId = nextFlags.includes('barakah_pending') ? 'evt_six_day_barakah' : 'evt_six_day_naksa';
    const ev = EGYPT_EVENTS.find((e) => e.id === targetId);
    if (ev && !triggered.includes(ev.id)) {
      nextActiveEvent = ev;
      triggered.push(ev.id);
    }
  }

  return checkSphereMilestones({
    ...state,
    egypt: nextEgypt,
    countries: nextCountries,
    flags: nextFlags,
    foreignPolicy: nextForeign,
    societyPolicy: nextSociety,
    economicPolicy: nextEconomic,
    foreignPolicyMonths: nextForeignMonths,
    societyPolicyMonths: nextSocietyMonths,
    economicPolicyMonths: nextEconomicMonths,
    defcon: nextDefcon,
    usaPrestige: nextUsaPrestige,
    ussrPrestige: nextUssrPrestige,
    suezWarActive,
    enemyForces,
    rndProjects,
    triggeredEventIds: triggered,
    activeEvent: nextActiveEvent,
    outcome,
  });
}

function isEventEligible(ev: HistoricalEvent, state: GameState): boolean {
  if (state.triggeredEventIds.includes(ev.id)) return false;
  if (ev.scenarioIds && !ev.scenarioIds.includes(state.scenarioId)) return false;
  if (ev.triggerTurnOffset !== undefined && state.turn < ev.triggerTurnOffset) return false;
  if (ev.triggerYear !== undefined && ev.triggerMonth !== undefined) {
    const currYM = state.year * 12 + state.month;
    const reqYM = ev.triggerYear * 12 + ev.triggerMonth;
    if (currYM < reqYM) return false;
    // Don't fire dated historical triggers years late unless special
    if (currYM > reqYM + 2 && !ev.requiresFlags?.length) return false;
  }
  if (ev.requiresFlags && !ev.requiresFlags.every((f) => state.flags.includes(f))) return false;
  if (ev.forbidsFlags && ev.forbidsFlags.some((f) => state.flags.includes(f))) return false;
  if (ev.minPopularity !== undefined && state.egypt.popularity < ev.minPopularity) return false;
  if (ev.maxPopularity !== undefined && state.egypt.popularity > ev.maxPopularity) return false;
  if (ev.minThirdWorld !== undefined && state.egypt.thirdWorldScore < ev.minThirdWorld) return false;
  if (ev.maxThirdWorld !== undefined && state.egypt.thirdWorldScore > ev.maxThirdWorld) return false;
  if (ev.requiresForeignPolicy && state.foreignPolicy !== ev.requiresForeignPolicy) return false;
  if (ev.requiresSocietyPolicy && state.societyPolicy !== ev.requiresSocietyPolicy) return false;
  if (ev.requiresEconomicPolicy && state.economicPolicy !== ev.requiresEconomicPolicy) return false;
  if (ev.minPolicyMonths !== undefined) {
    const m = ev.requiresEconomicPolicy
      ? state.economicPolicyMonths
      : ev.requiresSocietyPolicy
        ? state.societyPolicyMonths
        : state.foreignPolicyMonths;
    if (m < ev.minPolicyMonths) return false;
  }
  if (ev.probability !== undefined && Math.random() > ev.probability) return false;
  return true;
}

export function advanceMonth(state: GameState): GameState {
  if (state.outcome || state.activeEvent) return state;

  const scenario = getScenarioById(state.scenarioId);
  const nextTurn = state.turn + 1;
  let nextMonth = state.month + 1;
  let nextYear = state.year;
  if (nextMonth > 12) {
    nextMonth = 1;
    nextYear += 1;
  }

  const nextEgypt = { ...state.egypt };
  const nextCountries = { ...state.countries };
  const nextFlags = [...state.flags];
  let defcon = state.defcon;
  let usaPrestige = state.usaPrestige;
  let ussrPrestige = state.ussrPrestige;
  const startEgyptPrestige = nextEgypt.prestige;
  const startUsaPrestige = usaPrestige;
  const startUssrPrestige = ussrPrestige;
  const enemyCol: MonthlyActivity[] = [];
  const worldCol: MonthlyActivity[] = [];

  // 1. Monthly Budget
  const { net } = computeMonthlyNetBudget(state);
  nextEgypt.budget += net;
  if (nextEgypt.budget < 0) {
    nextEgypt.popularity = clamp(nextEgypt.popularity - 2, 0, 100);
    nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 15);
    enemyCol.push({
      id: `def-${nextTurn}`,
      column: 'enemy',
      actorFlag: '🇪🇬',
      actionTag: 'DEFICIT',
      text: 'Treasury shortfall strains Cairo subsidies (-2 Popularity, -15 Prestige)',
    });
  }

  // 2. R&D Mega-Projects Progress
  const pharaonicMult = state.societyPolicy === 'pharaonic_projects' ? 1.5 : 1;
  const heavyMult = state.economicPolicy === 'heavy_industry' ? 1.25 : 1;
  const rndProjects = state.rndProjects.map((proj) => {
    if (!proj.unlocked || proj.completed) return proj;
    if (proj.id === 'aswan_dam' && !proj.active) {
      nextEgypt.popularity = clamp(nextEgypt.popularity - 1, 0, 100);
      worldCol.push({
        id: `aswan-idle-${nextTurn}`,
        column: 'world',
        actorFlag: '🇪🇬',
        text: 'Egypt: no funding provided for the Aswan High Dam! (-1 Popularity)',
      });
      return proj;
    }
    if (!proj.active) return proj;

    let step = 1.35 * pharaonicMult;
    if (proj.id === 'aswan_dam') step *= 1.1;
    if (proj.id === 'arab_nukes' && state.foreignPolicy === 'aggressive_anti_imperialism') step *= 1.35;
    if (proj.id !== 'arab_nukes') step *= heavyMult;

    const newProg = Math.min(100, Number((proj.progress + step).toFixed(1)));
    const justCompleted = newProg >= 100 && !proj.completed;
    if (justCompleted) {
      nextEgypt.prestige += proj.prestigeReward;
      if (proj.id === 'aswan_dam') {
        nextFlags.push('aswan_completed_ready');
      } else if (proj.id === 'arab_nukes') {
        nextEgypt.traits = Array.from(new Set([...nextEgypt.traits, 'egyptian_nukes']));
        worldCol.push({
          id: `nukes-done-${nextTurn}`,
          column: 'world',
          actorFlag: '🇪🇬',
          text: 'UAR: Inshas Atomic Deterrent completed! (+350 Prestige)',
        });
      } else {
        nextEgypt.development = clamp(nextEgypt.development + 20, 0, 300);
        nextEgypt.baseIncome += 5;
        worldCol.push({
          id: `proj-done-${proj.id}-${nextTurn}`,
          column: 'world',
          actorFlag: '🇪🇬',
          text: `UAR: ${proj.title} inaugurated! (+${proj.prestigeReward} Prestige, +$5/mo)`,
        });
      }
    }
    return { ...proj, progress: newProg, active: justCompleted ? false : proj.active, completed: justCompleted || proj.completed };
  });

  // 3. Economic Development Tick
  if (state.economicPolicy === 'land_redistribution' && nextTurn % 3 === 0) {
    nextEgypt.development = clamp(nextEgypt.development + 1, 0, 300);
  } else if (state.economicPolicy === 'heavy_industry') {
    nextEgypt.development = clamp(
      nextEgypt.development + (state.foreignPolicy === 'pro_soviet' ? 1.5 : 1),
      0,
      300
    );
  } else if (state.economicPolicy === 'light_industry') {
    nextEgypt.development = clamp(
      nextEgypt.development + (state.foreignPolicy === 'pro_american' ? 1 : 0.5),
      0,
      300
    );
  } else if (state.economicPolicy === 'infitah') {
    nextEgypt.development = clamp(
      nextEgypt.development + (state.foreignPolicy === 'pro_american' ? 2 : 1.5),
      0,
      300
    );
  }

  // 4. Yearly January Ticks (Popularity decay, Third World score, Policy impacts)
  if (nextMonth === 1) {
    let popDelta = -2; // Base decay
    if (nextEgypt.traits.includes('suez_occupied')) popDelta -= 5;
    if (nextEgypt.traits.includes('sinai_occupied')) popDelta -= 3;
    if (state.societyPolicy === 'militarized_society') popDelta -= 1;
    if (state.societyPolicy === 'garden_of_socialism') popDelta += 3;
    if (state.societyPolicy === 'islamist_concessions') popDelta -= 2;
    if (state.societyPolicy === 'dying_dream') popDelta -= 5;
    if (state.economicPolicy === 'land_redistribution') popDelta += 4;
    if (state.economicPolicy === 'infitah') popDelta -= 3;
    if (state.economicPolicy === 'economic_stagnation') popDelta -= 5;
    nextEgypt.popularity = clamp(nextEgypt.popularity + popDelta, 0, 100);

    let twDelta = 0;
    if (state.foreignPolicy === 'positive_neutralism') twDelta += 1;
    if (state.foreignPolicy === 'aggressive_anti_imperialism') twDelta += 3;
    if (state.foreignPolicy === 'pro_soviet' || state.foreignPolicy === 'pro_american') twDelta -= 1;
    nextEgypt.thirdWorldScore = clamp(nextEgypt.thirdWorldScore + twDelta, -10, 10);

    // Ikhwan drift
    if (nextEgypt.popularity >= 75 && nextEgypt.ikhwanStrength > 0) {
      nextEgypt.ikhwanStrength = Math.max(0, nextEgypt.ikhwanStrength - 1);
    } else if (nextEgypt.popularity < 45) {
      nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 1);
    }

    worldCol.push({
      id: `yr-${nextYear}`,
      column: 'world',
      actorFlag: '🇪🇬',
      text: `Egypt: Annual review — Popularity ${popDelta >= 0 ? `+${popDelta}` : popDelta}% · Third World ${
        twDelta >= 0 ? `+${twDelta}` : twDelta
      }`,
    });
  }

  // 5. UAR Provincial Neglect Ticks
  const protectorates = Object.values(nextCountries).filter((c) => c.isProtectorate);
  if (protectorates.length >= 3) {
    if (!nextFlags.includes('uar_3_protectorates')) nextFlags.push('uar_3_protectorates');
    for (const p of protectorates) {
      const stabMod = p.stability <= 3 ? 3 : p.stability <= 5 ? 1 : p.stability >= 8 ? -1 : 0;
      const wealthMod = p.wealth === 'Third World' ? 2 : p.wealth === 'Developing' ? 1 : p.wealth === 'Wealthy' ? -1 : 0;
      const popMod = nextEgypt.popularity >= 75 ? -1 : nextEgypt.popularity <= 25 ? 1 : 0;
      const newNeglect = clamp(p.neglect + 1 + stabMod + wealthMod + popMod, 0, 100);
      nextCountries[p.id] = { ...p, neglect: newNeglect };

      if (newNeglect >= 95 && getCountryGuerrillas(p).length === 0) {
        const sepGuerrilla: GuerrillaGroup = {
          id: `${p.id}_sep_${nextTurn}`,
          name: `Liberation Front of ${p.name}`,
          flag: p.flag,
          strength: 3,
          maxStrength: 6,
          alignment: 'Separatist',
          relationWithEgypt: -60,
          relationWithUSA: 20,
          relationWithUSSR: 0,
          traits: ['Rural Guerrilla', 'Separatist'],
        };
        nextCountries[p.id] = syncCountryGuerrillas(
          { ...nextCountries[p.id], neglect: 50 },
          [sepGuerrilla]
        );
        nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 25);
        enemyCol.push({
          id: `sep-${p.id}-${nextTurn}`,
          column: 'enemy',
          actorFlag: p.flag,
          actionTag: 'REVOLT',
          text: `${p.name}: separatists rise amid neglect! (Prestige -25)`,
        });
      }
    }
  }

  // 6. Suez War Ticks
  let suezWarActive = state.suezWarActive;
  let enemyForces = state.enemyForces;
  if (suezWarActive) {
    const egyptRoll = Math.random() + (nextFlags.includes('prc_volunteers_active') ? 0.15 : 0) + nextEgypt.militaryCompetence * 0.04;
    if (egyptRoll >= 0.55) {
      const loss = 2 + Math.floor(Math.random() * 3);
      enemyForces = Math.max(0, enemyForces - loss);
      nextEgypt.popularity = clamp(nextEgypt.popularity + 2, 0, 100);
      nextEgypt.prestige += 10;
      const item = TELEX_POOLS.suezWarWin[Math.floor(Math.random() * TELEX_POOLS.suezWarWin.length)];
      worldCol.push({
        id: `suez-win-${nextTurn}`,
        column: 'world',
        actorFlag: item.flag,
        text: item.text,
      });
    } else {
      enemyForces = Math.min(30, enemyForces + 1);
      nextEgypt.popularity = clamp(nextEgypt.popularity - 3, 0, 100);
      nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 10);
      const item = TELEX_POOLS.suezWarLose[Math.floor(Math.random() * TELEX_POOLS.suezWarLose.length)];
      enemyCol.push({
        id: `suez-lose-${nextTurn}`,
        column: 'enemy',
        actorFlag: item.flag,
        actionTag: 'BATTLE',
        text: item.text,
      });
    }
    if (enemyForces <= 0) {
      nextFlags.push('suez_military_victory_ready');
      suezWarActive = false;
    }
  }

  // 7. Superpower Cold War AI & Regional Telexes
  const aiTargets = Object.values(nextCountries).filter(
    (c) => c.id !== 'usa' && c.id !== 'ussr' && c.id !== 'egypt'
  );
  const pickA = aiTargets[Math.floor(Math.random() * aiTargets.length)];
  const pickB = aiTargets[Math.floor(Math.random() * aiTargets.length)];
  if (pickA) {
    const isUsa = Math.random() > 0.48;
    const spFlag = isUsa ? '🇺🇸' : '🇷🇺';
    const spName = isUsa ? 'USA' : 'USSR';
    if (isUsa) usaPrestige += 4;
    else ussrPrestige += 4;
    enemyCol.push({
      id: `sp-${nextTurn}-1`,
      column: 'enemy',
      actorFlag: spFlag,
      targetFlag: pickA.flag,
      actionTag: Math.random() > 0.5 ? 'AID' : 'INFLUENCE',
      costTag: '$5',
      text: `${spName} dispatches advisors & credit to ${pickA.name}`,
    });
  }
  if (pickB) {
    enemyCol.push({
      id: `sp-${nextTurn}-2`,
      column: 'enemy',
      actorFlag: Math.random() > 0.5 ? '🇺🇸' : '🇷🇺',
      targetFlag: pickB.flag,
      actionTag: 'OPPOSITION',
      text: `Cold War intrigue stirs political opposition in ${pickB.name}`,
    });
  }

  // Popularity / Ikhwan / Global telex flavor
  if (nextEgypt.popularity >= 70) {
    const p = TELEX_POOLS.highPop[Math.floor(Math.random() * TELEX_POOLS.highPop.length)];
    nextEgypt.prestige += p.prestige;
    worldCol.push({ id: `pop-hi-${nextTurn}`, column: 'world', actorFlag: p.flag, text: p.text });
  } else if (nextEgypt.popularity <= 15) {
    const p = TELEX_POOLS.veryLowPop[Math.floor(Math.random() * TELEX_POOLS.veryLowPop.length)];
    nextEgypt.prestige = Math.max(0, nextEgypt.prestige + p.prestige);
    worldCol.push({ id: `pop-vlo-${nextTurn}`, column: 'world', actorFlag: p.flag, text: p.text });
  } else if (nextEgypt.popularity < 40) {
    const p = TELEX_POOLS.lowPop[Math.floor(Math.random() * TELEX_POOLS.lowPop.length)];
    nextEgypt.prestige = Math.max(0, nextEgypt.prestige + p.prestige);
    worldCol.push({ id: `pop-lo-${nextTurn}`, column: 'world', actorFlag: p.flag, text: p.text });
  }

  if (nextEgypt.ikhwanStrength >= 5 && state.societyPolicy !== 'islamist_concessions' && Math.random() < 0.35) {
    nextEgypt.popularity = clamp(nextEgypt.popularity - 1, 0, 100);
    const ik = TELEX_POOLS.ikhwan[Math.floor(Math.random() * TELEX_POOLS.ikhwan.length)];
    worldCol.push({ id: `ikh-${nextTurn}`, column: 'world', actorFlag: ik.flag, text: ik.text });
  }

  if (nextFlags.includes('war_of_attrition_active')) {
    const att = TELEX_POOLS.attrition[Math.floor(Math.random() * TELEX_POOLS.attrition.length)];
    worldCol.push({ id: `att-${nextTurn}`, column: 'world', actorFlag: att.flag, text: att.text });
  }

  const g1 = TELEX_POOLS.global[Math.floor(Math.random() * TELEX_POOLS.global.length)];
  const g2 = TELEX_POOLS.global[(Math.floor(Math.random() * TELEX_POOLS.global.length) + 3) % TELEX_POOLS.global.length];
  worldCol.push({ id: `gl-1-${nextTurn}`, column: 'world', actorFlag: g1.flag, text: g1.text });
  worldCol.push({ id: `gl-2-${nextTurn}`, column: 'world', actorFlag: g2.flag, text: g2.text });

  // Sudden Death Popularity 0 check
  if (nextEgypt.popularity <= 0 && !nextFlags.includes('nasser_passed')) {
    nextFlags.push('zero_popularity_coup');
  }

  let nextState: GameState = {
    ...state,
    turn: nextTurn,
    year: nextYear,
    month: nextMonth,
    defcon,
    usaPrestige,
    ussrPrestige,
    lastMonthEgyptPrestigeDelta: nextEgypt.prestige - startEgyptPrestige,
    lastMonthUsaPrestigeDelta: usaPrestige - startUsaPrestige,
    lastMonthUssrPrestigeDelta: ussrPrestige - startUssrPrestige,
    egypt: nextEgypt,
    countries: nextCountries,
    flags: Array.from(new Set(nextFlags)),
    foreignPolicyMonths: state.foreignPolicyMonths + 1,
    societyPolicyMonths: state.societyPolicyMonths + 1,
    economicPolicyMonths: state.economicPolicyMonths + 1,
    policyCooldown: Math.max(0, state.policyCooldown - 1),
    rndProjects,
    speakUsedThisTurn: false,
    suezWarActive,
    enemyForces,
    monthlyReport: [...enemyCol, ...worldCol],
    tickerItems: worldCol.slice(0, 3),
  };

  nextState = checkSphereMilestones(nextState);

  // Check eligible HistoricalEvent
  const eligible = EGYPT_EVENTS.find((ev) => isEventEligible(ev, nextState));
  if (eligible) {
    nextState = {
      ...nextState,
      activeEvent: eligible,
      triggeredEventIds: [...nextState.triggeredEventIds, eligible.id],
    };
  }

  // End of Scenario Date check
  const currYM = nextYear * 12 + nextMonth;
  const endYM = scenario.endYear * 12 + scenario.endMonth;
  if (currYM > endYM && !nextState.outcome && !nextState.activeEvent) {
    const victory = nextState.egypt.prestige >= 350 || nextState.flags.includes('arab_unity_achieved');
    nextState.outcome = {
      status: victory ? 'VICTORY' : 'DEFEAT',
      title: victory ? 'EGYPT STANDS SOVEREIGN' : 'AN UNFINISHED REVOLUTION',
      reason: victory
        ? `Egypt completed ${scenario.title} (${scenario.yearsLabel}) with ${nextState.egypt.prestige} Prestige under ${nextState.egypt.leaderName}.`
        : `Egypt reached the end of ${scenario.title} with ${nextState.egypt.prestige} Prestige, falling short of regional leadership.`,
    };
  }

  return nextState;
}
