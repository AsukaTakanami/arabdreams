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
import {
  resolveGuerrillaFlagVariant,
  resolveHistoricalCountryVariant,
} from '../data/flags';
import { isInUAR, isInUSASphere, isInUSSRSphere } from '../data/mapModes';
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
  WealthLevel,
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
    'this guerrilla follows the pan-African ideologies espoused by Egypt: it fights for no less than the unification of all African nations: it will be very difficult to get this group to cooperate with other guerrillas or the government. If a Pan-African guerrilla takes over a country, defense treaties are automatically signed with Egypt.',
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

function applySpherePrestige(amount: number, inActorSphere: boolean): number {
  return inActorSphere ? amount * 2 : amount;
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

export function getBudgetCap(state: GameState): number {
  const arabUnited =
    state.egypt.traits.includes('arab_united') || state.flags.includes('arab_unity_achieved');
  const ceiling = arabUnited ? 200 : 100;
  const monthlyNet = computeMonthlyNetBudget(state).net;
  return Math.min(ceiling, Math.max(10, monthlyNet * 10));
}

function appendCountryNews(
  existingMap: Record<string, string[]> | undefined,
  countryId: string,
  entry: string
): Record<string, string[]> {
  const prevMap = existingMap ?? {};
  const prevList = prevMap[countryId] ?? [];
  if (prevList[0] === entry) return prevMap;
  return {
    ...prevMap,
    [countryId]: [entry, ...prevList].slice(0, 45),
  };
}

function logMonthlyActivitiesToNews(
  existingMap: Record<string, string[]> | undefined,
  items: MonthlyActivity[],
  countries: Record<string, WorldCountry>,
  dateLabel: string
): Record<string, string[]> {
  let nextMap = existingMap ?? {};
  const countryEntries = Object.values(countries);

  for (const item of items) {
    const line = `${dateLabel} — ${item.text}`;
    const matchedIds = new Set<string>();
    if (item.targetCountryId && countries[item.targetCountryId]) {
      matchedIds.add(item.targetCountryId);
    }
    if (item.actorCountryId && countries[item.actorCountryId]) {
      matchedIds.add(item.actorCountryId);
    }
    const lowerText = item.text.toLowerCase();
    for (const c of countryEntries) {
      const cName = c.name.toLowerCase();
      if (
        lowerText.startsWith(`${cName}:`) ||
        lowerText.startsWith(`${cName} `) ||
        lowerText.includes(`in ${cName}`) ||
        lowerText.includes(`to ${cName}`)
      ) {
        matchedIds.add(c.id);
      }
    }
    for (const cid of matchedIds) {
      nextMap = appendCountryNews(nextMap, cid, line);
    }
  }
  return nextMap;
}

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

const ARAB_MONARCHY_IDS = ['saudi', 'jordan', 'libya', 'morocco', 'kuwait', 'qatar', 'uae', 'oman'];

const WEST_AFRICAN_IDS = [
  'mauritania',
  'senegal',
  'gambia',
  'guinea_bissau',
  'guinea',
  'sierra_leone',
  'liberia',
  'ivory_coast',
  'mali',
  'burkina_faso',
  'ghana',
  'togo',
  'benin',
  'niger',
  'nigeria',
];

const EAST_AFRICAN_IDS = ['kenya', 'uganda', 'tanzania'];

const CASABLANCA_IDS = ['ghana', 'guinea', 'mali', 'morocco', 'algeria'];

const MONROVIA_IDS = [
  'nigeria',
  'liberia',
  'ethiopia',
  'senegal',
  'ivory_coast',
  'cameroon',
  'madagascar',
  'togo',
  'benin',
  'niger',
  'burkina_faso',
  'gabon',
  'sierra_leone',
  'tunisia',
  'libya',
  'somalia',
];

const OIL_DEPENDENT_IDS = [
  'west_germany',
  'japan',
  'italy',
  'france',
  'uk',
  'netherlands',
  'spain',
  'south_korea',
  'philippines',
  'thailand',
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
  congo: [
    'sudan',
    'central_african_rep',
    'congo_brazzaville',
    'uganda',
    'rwanda',
    'burundi',
    'tanzania',
    'zambia',
    'angola',
  ],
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

function upgradeWealth(w: WealthLevel, steps = 1): WealthLevel {
  const order: WealthLevel[] = ['Third World', 'Developing', 'Average', 'Wealthy'];
  const idx = order.indexOf(w);
  return order[clamp(idx + steps, 0, order.length - 1)];
}

function addCountryTrait(c: WorldCountry, trait: string): WorldCountry {
  const existing = c.traits ?? [];
  if (existing.includes(trait)) return c;
  return { ...c, traits: [...existing, trait] };
}

function pickRandomIds(ids: string[], count: number): string[] {
  const pool = [...ids];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function adjustCountryRel(
  countries: Record<string, WorldCountry>,
  id: string,
  delta: number,
  extra?: Partial<WorldCountry>
) {
  const c = countries[id];
  if (!c) return;
  countries[id] = {
    ...c,
    ...extra,
    relationWithEgypt: clamp(c.relationWithEgypt + delta, -100, 100),
  };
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

  // Specific leaving penalties take precedence where applicable
  if (track === 'society' && currentId === 'islamist_concessions') {
    if (state.flags.includes('islamist_stage_5')) return 1500;
    if (state.flags.includes('islamist_stage_4')) return 750;
    if (state.flags.includes('islamist_stage_3')) return 500;
    if (state.flags.includes('islamist_stage_2')) return 400;
    return 300;
  }
  if (track === 'foreign' && currentId === 'pro_soviet' && state.flags.includes('instrumentality_ussr')) {
    return 1500;
  }

  const isLeavingFailState =
    currentId === 'military_deep_state' ||
    currentId === 'dying_dream' ||
    currentId === 'economic_stagnation';
  if (isLeavingFailState) return 500;

  if (track === 'foreign' && state.flags.includes('free_foreign_policy_switch')) {
    return 0;
  }
  if (track === 'society' && targetId === 'garden_of_socialism' && state.flags.includes('free_garden_of_socialism')) {
    return 0;
  }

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
    (state.flags.includes('pan_african_pivot') ||
      state.flags.includes('oau_founded') ||
      state.flags.includes('african_econ_union_formed'))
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
  let cost = def?.baseSwitchCost ?? 150;

  if (track === 'foreign') {
    if (targetId === 'pro_american' && state.flags.includes('pro_american_100_surcharge')) {
      cost += 100;
    }
    if (targetId === 'pro_soviet' && state.flags.includes('pro_soviet_100_surcharge')) {
      cost += 100;
    }
  }
  if (track === 'economic') {
    if (targetId === 'land_redistribution' && state.flags.includes('cheap_land_redistribution')) {
      cost = 100;
    }
    if (targetId === 'infitah' && state.flags.includes('infitah_500_surcharge')) {
      cost += 500;
    }
    if (state.flags.includes('five_year_plan_penalty')) {
      cost += 150;
    } else if (state.flags.includes('five_year_plan_discount')) {
      cost = Math.max(0, cost - 100);
    }
  }

  return cost;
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
    if (targetId === 'pro_american' && (state.timers?.pro_american_locked_until ?? 0) > 0) {
      return {
        allowed: false,
        reason: `Pro-American Alignment locked for ${state.timers?.pro_american_locked_until} more month(s).`,
        cost,
      };
    }
    if (targetId === 'pro_soviet' && (state.timers?.pro_soviet_locked_until ?? 0) > 0) {
      return {
        allowed: false,
        reason: `Pro-Soviet Alignment locked for ${state.timers?.pro_soviet_locked_until} more month(s).`,
        cost,
      };
    }
  }
  if (track === 'society') {
    if (targetId === 'pharaonic_projects' && !state.flags.includes('pharaonic_unlocked')) {
      return { allowed: false, reason: 'Unlocked once Aswan High Dam construction begins.', cost };
    }
    if (
      targetId === 'islamist_concessions' &&
      (state.countries.saudi?.isProtectorate || state.flags.includes('islamist_concessions_locked'))
    ) {
      return { allowed: false, reason: 'Locked: Concessions to Islamists is no longer available.', cost };
    }
    if (targetId === 'garden_of_socialism' && state.flags.includes('garden_of_socialism_locked')) {
      return { allowed: false, reason: 'Locked: Garden of Socialism was abandoned.', cost };
    }
  }
  if (track === 'economic') {
    if (targetId === 'infitah' && state.flags.includes('infitah_locked_ussr')) {
      return { allowed: false, reason: 'Locked while bound to Soviet economic integration.', cost };
    }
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

  let nextFlags = [...state.flags];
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
    nextFlags = nextFlags.filter((f) => f !== 'free_foreign_policy_switch');
  } else if (track === 'society') {
    next.societyPolicy = targetId as SocietyPolicyId;
    next.societyPolicyMonths = 0;
    if (targetId === 'garden_of_socialism') {
      nextFlags = nextFlags.filter((f) => f !== 'free_garden_of_socialism');
    }
    if (targetId === 'islamist_concessions') {
      next.egypt.ikhwanStrength = clamp(next.egypt.ikhwanStrength + 10, 0, 20);
      next.egypt.corruption = Math.max(0, next.egypt.corruption - 5);
    }
    if (state.societyPolicy === 'military_deep_state') {
      next.egypt.militaryCompetence = clamp(next.egypt.militaryCompetence + 1, 1, 10);
      next.egypt.corruption = Math.max(0, next.egypt.corruption - 5);
    }
  } else {
    next.economicPolicy = targetId as EconomicPolicyId;
    next.economicPolicyMonths = 0;
    if (targetId === 'infitah') {
      next.egypt.corruption = Math.max(0, next.egypt.corruption + 5);
    }
    if (targetId === 'extractive_economy') {
      next.egypt.corruption = Math.max(0, next.egypt.corruption + 5);
    }
  }

  next.flags = nextFlags;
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

  const scenario = getScenarioById(state.scenarioId);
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

  const initTotalSpend =
    scenario.initialEgypt.agriSpendings +
    scenario.initialEgypt.industrySpendings +
    scenario.initialEgypt.armsSpendings +
    scenario.initialEgypt.socialSpendings;
  const currTotalSpend =
    state.egypt.agriSpendings +
    state.egypt.industrySpendings +
    state.egypt.armsSpendings +
    state.egypt.socialSpendings;
  const extraSpendings = currTotalSpend - initTotalSpend;

  const overgrownCost =
    state.flags.includes('overgrown_garden_cost') && state.societyPolicy === 'garden_of_socialism'
      ? 10
      : 0;

  let megaprojectOngoingCost = 0;
  if (state.flags.includes('qattara_nuke_excavation_active')) megaprojectOngoingCost += 10;
  if (state.flags.includes('qattara_nuke_delay_active')) megaprojectOngoingCost += 5;
  if (state.flags.includes('gmmrp_active') || state.flags.includes('gmmrp_libya_aid_ongoing'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('libya_desalination_active')) megaprojectOngoingCost += 5;
  if (state.flags.includes('mecca_renovation_active') && !state.flags.includes('mecca_renovation_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('thawra_city_active') && !state.flags.includes('thawra_city_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('nasr_city_active') && !state.flags.includes('nasr_city_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('thawra_dam_active') && !state.flags.includes('thawra_dam_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('haditha_dam_active') && !state.flags.includes('haditha_dam_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('algeria_ind_active') && !state.flags.includes('algeria_ind_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('green_dam_active') && !state.flags.includes('green_dam_done'))
    megaprojectOngoingCost += 5;
  if (state.flags.includes('arabian_canal_active') && !state.flags.includes('arabian_canal_done'))
    megaprojectOngoingCost += 5;

  const rndExpense = state.rndProjects
    .filter((p) => p.active && !p.completed)
    .reduce((acc, p) => acc + p.monthlyCost, 0);

  const expenses =
    policyNetExpense +
    extraSpendings +
    state.egypt.imports +
    overgrownCost +
    megaprojectOngoingCost +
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
    { label: 'Policy Spendings (Agri/Ind/Arms/Soc)', amount: -(policyNetExpense + extraSpendings) },
    ...(state.egypt.imports > 0 ? [{ label: 'Foreign Imports', amount: -state.egypt.imports }] : []),
    ...(overgrownCost > 0 ? [{ label: 'Subsidized Public Employment', amount: -overgrownCost }] : []),
    ...(megaprojectOngoingCost > 0
      ? [{ label: 'Joint UAR Mega-Projects', amount: -megaprojectOngoingCost }]
      : []),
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

/**
 * Silently updates historical & alt-history flagVariant fields across all nations,
 * Egypt/UAR, and guerrillas in real time without notifying the player.
 */
export function syncAllDynamicFlags(state: GameState): GameState {
  const nextCountries: Record<string, WorldCountry> = {};
  let changed = false;

  for (const [id, country] of Object.entries(state.countries)) {
    const resolvedVariant = resolveHistoricalCountryVariant(id, country, state);
    const list = getCountryGuerrillas(country);
    let guerrillaChanged = false;
    const updatedGuerrillas = list.map((g) => {
      const gv = resolveGuerrillaFlagVariant(g.id, g.name, id, resolvedVariant) ?? g.flagVariant;
      if (gv !== g.flagVariant) {
        guerrillaChanged = true;
        return { ...g, flagVariant: gv };
      }
      return g;
    });

    if (resolvedVariant !== country.flagVariant || guerrillaChanged) {
      changed = true;
      nextCountries[id] = {
        ...country,
        flagVariant: resolvedVariant,
        guerrillas: updatedGuerrillas,
        guerrilla: updatedGuerrillas[0] ?? null,
      };
    } else {
      nextCountries[id] = country;
    }
  }

  const egyptVariant = nextCountries.egypt?.flagVariant ?? state.egypt.flagVariant;
  if (!changed && egyptVariant === state.egypt.flagVariant) {
    return state;
  }

  return {
    ...state,
    egypt: {
      ...state.egypt,
      flagVariant: egyptVariant,
    },
    countries: nextCountries,
  };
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
        scenario.startYear >= 1964
          ? 48
          : scenario.startYear >= 1963
            ? 35
            : scenario.startYear >= 1959
              ? 16
              : 0;
      return { ...p, unlocked: true, active: true, progress: startProgress };
    }
    return { ...p };
  });

  const initialFlags = [...scenario.initialFlags];
  if (scenario.initialFlags.includes('aswan_started')) {
    initialFlags.push('pharaonic_unlocked');
  }
  if (scenario.startMonth === 7) {
    initialFlags.push('is_month_july');
  }
  if (scenario.startYear >= 1968 && scenario.startMonth >= 8) {
    initialFlags.push('prague_spring_occurred');
  }
  if (countries.saudi?.government === 'Monarchy') {
    initialFlags.push('saudi_is_monarchy');
  }
  if (countries.libya?.government === 'Monarchy') {
    initialFlags.push('libya_is_monarchy');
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
    flags: Array.from(new Set(initialFlags)),
    rndProjects,
    countries,
    triggeredEventIds: [],
    activeEvent: null,
    eventQueue: [],
    timers: {},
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
    countryNews: {
      egypt: [`${MONTH_NAMES[scenario.startMonth - 1] ?? 'Start'} ${scenario.startYear} — ${scenario.title}`],
      china: [`${MONTH_NAMES[scenario.startMonth - 1] ?? 'Start'} ${scenario.startYear} — China: modernization of the armed forces`],
    },
    outcome: null,
  };

  const opening = EGYPT_EVENTS.find(
    (e) => e.triggerTurnOffset === 0 && (!e.scenarioIds || e.scenarioIds.includes(scenario.id))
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

  const syncedInit = syncAllDynamicFlags(initialState);
  return {
    ...syncedInit,
    tickerItems: syncedInit.tickerItems.map((t) =>
      t.id === 'init-1'
        ? {
            ...t,
            actorCountryId: 'egypt',
            actorFlagVariant: syncedInit.egypt.flagVariant,
          }
        : t.id === 'init-2'
          ? { ...t, actorCountryId: 'china' }
          : t
    ),
  };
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
  const res = performCountryActionInternal(state, countryId, actionType);
  if (!res.error || res.success) {
    const dateLabel = `${MONTH_NAMES[state.month - 1] ?? 'Month'} ${state.year}`;
    return {
      ...res,
      state: {
        ...res.state,
        countryNews: appendCountryNews(
          res.state.countryNews,
          countryId,
          `${dateLabel} — ${res.message}`
        ),
      },
    };
  }
  return res;
}

function performCountryActionInternal(
  state: GameState,
  countryId: string,
  actionType: CountryActionType
): { state: GameState; message: string; success: boolean; error?: string } {
  const target = state.countries[countryId];
  if (!target || target.id === 'egypt') {
    return { state, message: 'Cannot target Egypt with external diplomacy.', success: false, error: 'Invalid target.' };
  }
  if ((target.id === 'usa' || target.id === 'ussr') && actionType !== 'improve_relations') {
    const err = `${target.name} is a Cold War superpower. Cairo can send envoys to improve diplomatic ties, but cannot annex, subvert, or pressure them into Egypt's bloc.`;
    return { state, message: err, success: false, error: err };
  }
  if (state.egypt.budget < 0) {
    const err =
      'Cairo is currently in debt. Diplomatic, aid, covert, and military actions on the country screen are suspended until the treasury recovers to $0 or above.';
    return { state, message: err, success: false, error: err };
  }

  const nextCountries = { ...state.countries };
  const updated: WorldCountry = { ...target };
  const nextEgypt = { ...state.egypt };
  const nextFlags = [...state.flags];
  let defcon = state.defcon;

  const isArab = Boolean(target.isArab);
  const isAfrican = Boolean(target.isAfrican);
  const isNonAligned = target.bloc === 'NON_ALIGNED';
  const inEgyptSp = Boolean(target.inEgyptSphere && !isInUAR(target));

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
    (state.egypt.traits.includes('non_aligned_leader') && isNonAligned ? 2 : 0) +
    (state.egypt.traits.includes('soviet_client') && target.bloc.startsWith('USSR') ? 1 : 0) +
    (state.egypt.traits.includes('usa_client') && target.bloc.startsWith('USA') ? 1 : 0);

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
    (state.egypt.popularity >= 70 && target.inEgyptSphere ? 2 : 0) +
    (target.traits?.includes('islamic_socialism') &&
    (state.foreignPolicy === 'pro_soviet' || state.societyPolicy === 'garden_of_socialism')
      ? 2
      : 0) +
    (state.societyPolicy !== 'islamist_concessions' && target.contestation === 'Radical Islam' ? -2 : 0);

  if (actionType === 'improve_relations') {
    if (
      ((target.id === 'uk' || target.id === 'france') && nextEgypt.traits.includes('suez_occupied')) ||
      (target.id === 'israel' && nextEgypt.traits.includes('sinai_occupied'))
    ) {
      const err =
        'Nasser is already in enough trouble as it is: it would be political suicide to attempt mending relations with a country that has seized Egyptian territory!';
      return { state, message: err, success: false, error: err };
    }
    nextEgypt.budget -= 5;
    const gain = clamp(12 + diploBonus * 3 + Math.round(nextEgypt.thirdWorldScore / 2), 4, 28);
    updated.relationWithEgypt = clamp(updated.relationWithEgypt + gain, -100, 100);
    const prestigeGain = applySpherePrestige(5, inEgyptSp);
    nextEgypt.prestige += prestigeGain;
    nextCountries[countryId] = updated;

    // Hamas / Stage 4-5 taboo on negotiating with Israel
    if (
      target.id === 'israel' &&
      (nextFlags.includes('islamist_stage_4') || nextFlags.includes('islamist_stage_5')) &&
      nextFlags.includes('hamas_founded') &&
      !nextFlags.includes('ikhwan_revenge_israel_triggered')
    ) {
      nextFlags.push('ikhwan_revenge_israel_triggered');
    }

    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries, flags: nextFlags },
      success: true,
      message: `Cairo envoys improve ties with ${target.name} (+${gain} Relations, +${prestigeGain} Prestige).`,
    };
  }

  if (actionType === 'economic_aid') {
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
    nextEgypt.prestige += applySpherePrestige(8, inEgyptSp);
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
      !nextEgypt.traits.includes('soviet_base') &&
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

    nextEgypt.budget -= 5;
    updated.hasDefenseTreaty = true;
    updated.hasEconomicTreaty = true;
    updated.bloc = 'PLAYER';
    updated.inUSASphere = false;
    updated.inUSSRSphere = false;
    const prestigeGain = applySpherePrestige(target.prestigeValue, inEgyptSp);
    nextEgypt.prestige += prestigeGain;

    let msg = `Defense Pact signed with ${target.name} (+${prestigeGain} Prestige)!`;
    if (state.flags.includes('uar_formed') && target.isArab && target.id !== 'israel') {
      updated.isProtectorate = true;
      updated.neglect = 10;
      msg = `${target.name} joins the United Arab Republic (+${prestigeGain} Prestige)!`;
      if (target.id === 'iraq') nextFlags.push('iraq_in_uar');
      if (target.id === 'saudi') nextFlags.push('arabia_uar_pending');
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
    nextEgypt.budget -= 5;
    updated.hasEconomicTreaty = true;
    const prestigeGain = applySpherePrestige(20, inEgyptSp);
    nextEgypt.prestige += prestigeGain;
    nextCountries[countryId] = updated;
    return {
      state: { ...state, egypt: nextEgypt, countries: nextCountries },
      success: true,
      message: `Economic & Trade Agreement signed with ${target.name} (+${prestigeGain} Prestige).`,
    };
  }

  if (actionType === 'create_opposition') {
    if (updated.opposition === 'EGYPT') {
      return { state, message: 'Pro-Egyptian opposition already active there.', success: false, error: 'Already exists.' };
    }
    nextEgypt.budget -= 5;
    const chance = clamp(0.45 + subvertBonus * 0.08 + (10 - target.stability) * 0.04, 0.2, 0.95);
    if (Math.random() <= chance) {
      updated.opposition = 'EGYPT';
      updated.stability = clamp(updated.stability - 1, 1, 10);
      const prestigeGain = applySpherePrestige(15, inEgyptSp);
      nextEgypt.prestige += prestigeGain;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries },
        success: true,
        message: `Nasserist opposition cell organized inside ${target.name} (-1 Stability, +${prestigeGain} Prestige).`,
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
    const isWestAfrican = WEST_AFRICAN_IDS.includes(countryId);
    const canPanAfrican =
      (state.foreignPolicy === 'pan_africanism' && isSubSaharan) ||
      (state.flags.includes('west_africa_guerrillas_unlocked') && isWestAfrican);
    const canAntiColonial =
      target.government === 'Colony' && nextEgypt.traits.includes('anti_imperialist_beacon');
    if (!target.inEgyptSphere && !isArab && !canPanAfrican && !canAntiColonial) {
      const err = `Cairo lacks guerrilla reach in ${target.name} (outside Arab sphere / Pan-African mandate).`;
      return { state, message: err, success: false, error: err };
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
      nextEgypt.prestige += applySpherePrestige(20, inEgyptSp);

      if (nextStr >= targetG.maxStrength || synced.stability <= 2) {
        synced.guerrilla = null;
        synced.guerrillas = [];
        synced.government = 'Republic';
        synced.bloc = state.flags.includes('uar_formed') && isArab ? 'PLAYER' : 'NON_ALIGNED';
        if (synced.bloc === 'PLAYER') {
          synced.inUSASphere = false;
          synced.inUSSRSphere = false;
        }
        synced.stability = 5;
        synced.relationWithEgypt = 80;
        synced.hasAlert = false;
        if (state.flags.includes('uar_formed') && isArab && synced.id !== 'israel') {
          synced.isProtectorate = true;
          synced.hasDefenseTreaty = true;
          synced.hasEconomicTreaty = true;
          synced.neglect = 10;
          if (synced.id === 'iraq') nextFlags.push('iraq_in_uar');
          if (synced.id === 'saudi') nextFlags.push('arabia_uar_pending');
        } else if (canPanAfrican || targetG.alignment === 'Pan-Africanist') {
          synced.hasDefenseTreaty = true;
        }
        const victoryPrestige = applySpherePrestige(target.prestigeValue * 2, inEgyptSp);
        nextEgypt.prestige += victoryPrestige;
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
          message: `Revolutionary victory in ${target.name}! New government aligns with Cairo (+${victoryPrestige} Prestige)!`,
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
      flagVariant: resolveGuerrillaFlagVariant(
        undefined,
        gName,
        countryId,
        updated.flagVariant
      ),
      strength: 2,
      maxStrength: 6,
      alignment: canPanAfrican ? 'Pan-Africanist' : 'Nasserist',
      relationWithEgypt: 70,
      relationWithUSA: -40,
      relationWithUSSR: 25,
      traits: ['Rural Guerrilla', canPanAfrican ? 'Pan-Africanist' : 'Nasserist'],
    };
    const syncedNew = syncCountryGuerrillas(updated, [newG]);
    syncedNew.hasAlert = true;
    syncedNew.stability = clamp(updated.stability - 1, 1, 10);
    const spawnPrestige = applySpherePrestige(25, inEgyptSp);
    nextEgypt.prestige += spawnPrestige;
    nextCountries[countryId] = syncedNew;
    return {
      state: syncAllDynamicFlags({ ...state, egypt: nextEgypt, countries: nextCountries }),
      success: true,
      message: `${gName} takes up arms inside ${target.name}! (+${spawnPrestige} Prestige)`,
    };
  }

  if (actionType === 'uar_create_militia') {
    if (!target.isProtectorate) {
      return { state, message: 'Only available in UAR protectorates.', success: false, error: 'Not a protectorate.' };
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
      return {
        state,
        message: 'Speak to the People requires Gamal Abdel Nasser.',
        success: false,
        error: 'Nasser has passed.',
      };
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
    nextEgypt.budget -= 10;
    defcon = clamp(defcon - 1, 1, 5);
    const power = nextEgypt.militaryCompetence + (nextEgypt.traits.includes('egyptian_nukes') ? 4 : 0);
    if (power >= target.stability) {
      updated.relationWithEgypt = clamp(updated.relationWithEgypt - 20, -100, 100);
      updated.stability = clamp(updated.stability - 2, 1, 10);
      const prestigeGain = applySpherePrestige(40, inEgyptSp);
      nextEgypt.prestige += prestigeGain;
      nextCountries[countryId] = updated;
      return {
        state: { ...state, egypt: nextEgypt, countries: nextCountries, defcon },
        success: true,
        message: `Egyptian military pressure forces concessions along ${target.name}’s border! (+${prestigeGain} Prestige, DEFCON ${defcon}).`,
      };
    }
    const prestigeLoss = applySpherePrestige(20, inEgyptSp);
    nextEgypt.prestige = Math.max(0, nextEgypt.prestige - prestigeLoss);
    return {
      state: { ...state, egypt: nextEgypt, defcon },
      success: false,
      message: `${target.name} holds the border against Cairo’s military pressure (-${prestigeLoss} Prestige).`,
    };
  }

  return { state, message: 'Unknown action.', success: false };
}

export type GuerrillaActionType = 'contact_or_suppress' | 'aid_small' | 'aid_medium' | 'aid_heavy';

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
  const res = performGuerrillaActionInternal(state, countryId, guerrillaIndex, actionType);
  if (!res.error || res.success) {
    const dateLabel = `${MONTH_NAMES[state.month - 1] ?? 'Month'} ${state.year}`;
    return {
      ...res,
      state: {
        ...res.state,
        countryNews: appendCountryNews(
          res.state.countryNews,
          countryId,
          `${dateLabel} — ${res.message}`
        ),
      },
    };
  }
  return res;
}

function performGuerrillaActionInternal(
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
  if (state.egypt.budget < 0) {
    const err =
      'Cairo is currently in debt. Guerrilla and covert operations are suspended until the treasury recovers to $0 or above.';
    return { state, message: err, success: false, error: err };
  }

  const list = [...getCountryGuerrillas(target)];
  const g = list[guerrillaIndex];
  if (!g) {
    return { state, message: 'Selected guerrilla no longer active.', success: false, error: 'Not found.' };
  }

  const cost = actionType === 'aid_heavy' ? 25 : actionType === 'aid_medium' ? 10 : 5;

  const nextCountries = { ...state.countries };
  const nextEgypt = { ...state.egypt, budget: state.egypt.budget - cost };
  const formattedBudgetLeft =
    nextEgypt.budget < 0 ? `-$${Math.abs(nextEgypt.budget)} (DEBT)` : `$${nextEgypt.budget}`;
  const nextFlags = [...state.flags];
  const beforeRel = getRelDescriptorText(target.relationWithEgypt);
  const beforePrestige = state.egypt.prestige;
  const beforeStrength = g.strength;
  const inEgyptSp = Boolean(target.inEgyptSphere && !isInUAR(target));

  const isHostileToCairo =
    g.alignment === 'Royalist' ||
    (g.alignment === 'Separatist' && target.isProtectorate) ||
    (g.alignment === 'Islamist' && state.societyPolicy !== 'islamist_concessions');

  if (actionType === 'contact_or_suppress') {
    if (isHostileToCairo) {
      const nextStr = Math.max(0, g.strength - 1);
      if (nextStr <= 0) {
        list.splice(guerrillaIndex, 1);
      } else {
        list[guerrillaIndex] = { ...g, strength: nextStr };
      }
      const prestigeGain = applySpherePrestige(15, inEgyptSp);
      nextEgypt.prestige += prestigeGain;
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
          `Budget left: ${formattedBudgetLeft}`,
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
        message: `Counter-operations degraded ${g.name} in ${target.name} (+${prestigeGain} Prestige).`,
        report,
      };
    }

    const relGain = 20;
    const nextGRel = clamp((g.relationWithEgypt ?? 20) + relGain, -100, 100);
    list[guerrillaIndex] = { ...g, relationWithEgypt: nextGRel };
    const updated = syncCountryGuerrillas(target, list);
    updated.relationWithEgypt = clamp(target.relationWithEgypt - 5, -100, 100);
    const prestigeGain = applySpherePrestige(10, inEgyptSp);
    nextEgypt.prestige += prestigeGain;
    nextCountries[countryId] = updated;
    const afterRel = getRelDescriptorText(updated.relationWithEgypt);
    const report: ActionReport = {
      category: 'DIPLOMACY',
      targetName: g.name,
      lines: [
        `Cairo intelligence established direct liaison channels with ${g.name}.`,
        `Your relations with ${g.name} improved (+${relGain}).`,
        `Budget left: ${formattedBudgetLeft}`,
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
      message: `Established clandestine ties with ${g.name} (+${prestigeGain} Prestige).`,
      report,
    };
  }

  const hasExtraterritorial = g.traits?.includes('Extraterritorial Base');
  const baseGain =
    actionType === 'aid_heavy' ? 5 : actionType === 'aid_medium' ? 3 : hasExtraterritorial ? 2 : 1;
  const relPenalty = actionType === 'aid_heavy' ? 25 : actionType === 'aid_medium' ? 15 : 10;
  const basePrestigeDelta = actionType === 'aid_heavy' ? 35 : actionType === 'aid_medium' ? 20 : 10;
  const prestigeDelta = applySpherePrestige(basePrestigeDelta, inEgyptSp);

  const nextStr = Math.min(g.maxStrength, g.strength + baseGain);
  list[guerrillaIndex] = {
    ...g,
    strength: nextStr,
    relationWithEgypt: clamp((g.relationWithEgypt ?? 20) + 15, -100, 100),
  };

  let updated = syncCountryGuerrillas(target, list);
  updated.relationWithEgypt = clamp(target.relationWithEgypt - relPenalty, -100, 100);
  updated.stability = clamp(target.stability - (actionType === 'aid_heavy' ? 2 : 1), 1, 10);
  nextEgypt.prestige += prestigeDelta;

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
    updated.government = g.alignment === 'Marxist' ? 'PeoplesRepublic' : 'Republic';
    updated.bloc =
      g.alignment === 'Marxist'
        ? 'USSR_SPHERE'
        : state.flags.includes('uar_formed') && target.isArab
          ? 'PLAYER'
          : 'NON_ALIGNED';
    if (updated.bloc === 'PLAYER') {
      updated.inUSASphere = false;
      updated.inUSSRSphere = false;
    } else if (updated.bloc === 'USSR_SPHERE') {
      updated.inUSSRSphere = true;
    }
    updated.stability = 5;
    updated.relationWithEgypt = 80;
    updated.colonialMaster = undefined;
    if (state.flags.includes('uar_formed') && target.isArab && updated.id !== 'israel') {
      updated.isProtectorate = true;
      updated.hasDefenseTreaty = true;
      updated.hasEconomicTreaty = true;
      updated.neglect = 10;
      if (updated.id === 'iraq') nextFlags.push('iraq_in_uar');
      if (updated.id === 'saudi') nextFlags.push('arabia_uar_pending');
    } else if (g.alignment === 'Pan-Africanist') {
      updated.hasDefenseTreaty = true;
      updated.hasEconomicTreaty = true;
    }
    const victoryPrestige = applySpherePrestige(target.prestigeValue * 2, inEgyptSp);
    nextEgypt.prestige += victoryPrestige;
    nextEgypt.popularity = clamp(nextEgypt.popularity + 4, 0, 100);
    victoryMsg = `${g.name} has overthrown the government of ${target.name}! (+${victoryPrestige} Prestige)`;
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

  const oilCount = Object.values(state.countries).filter(
    (c) => (c.isProtectorate || c.id === 'egypt') && c.isOilProducer
  ).length;
  if (oilCount >= 2 && !nextFlags.includes('extractive_economy_unlocked')) {
    nextFlags.push('extractive_economy_unlocked');
  }

  return { ...state, flags: nextFlags };
}

interface ConditionalCtx {
  egypt: GameState['egypt'];
  countries: Record<string, WorldCountry>;
  flags: string[];
  timers: Record<string, number>;
  foreignPolicy: ForeignPolicyId;
  societyPolicy: SocietyPolicyId;
  economicPolicy: EconomicPolicyId;
  foreignPolicyMonths: number;
  societyPolicyMonths: number;
  economicPolicyMonths: number;
  policyCooldown: number;
  defcon: number;
  usaPrestige: number;
  ussrPrestige: number;
  suezWarActive: boolean;
  enemyForces: number;
  rndProjects: GameState['rndProjects'];
  outcome: GameState['outcome'];
  choiceId: string;
}

function applyConditionalOutcome(key: string, ctx: ConditionalCtx): void {
  const { egypt, countries, flags, timers } = ctx;
  const setFlag = (f: string) => {
    if (!flags.includes(f)) flags.push(f);
  };
  const clearFlag = (f: string) => {
    const idx = flags.indexOf(f);
    if (idx !== -1) flags.splice(idx, 1);
  };

  switch (key) {
    // ================= CORE EVENTS =================
    case 'black_arrow_attack': {
      const win = Math.random() <= clamp(0.45 + (egypt.militaryCompetence - 3) * 0.08, 0.2, 0.85);
      if (win) {
        egypt.prestige += 75;
        egypt.popularity = clamp(egypt.popularity + 5, 0, 100);
        setFlag('gaza_victory_pending');
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 50);
        egypt.popularity = clamp(egypt.popularity - 5, 0, 100);
        setFlag('gaza_defeat_pending');
      }
      break;
    }
    case 'czech_arms_shift_from_usa': {
      adjustCountryRel(countries, 'usa', -25);
      adjustCountryRel(countries, 'ussr', 25);
      adjustCountryRel(countries, 'czechoslovakia', 30);
      adjustCountryRel(countries, 'israel', -20);
      break;
    }
    case 'suez_world_reaction': {
      const peaceProb = clamp(0.35 + (egypt.popularity / 100) * 0.35 + (egypt.prestige / 500) * 0.2, 0.2, 0.85);
      if (Math.random() <= peaceProb) {
        setFlag('suez_peaceful_pending');
        ctx.suezWarActive = false;
        ctx.enemyForces = 0;
      } else {
        setFlag('suez_war_started');
        ctx.suezWarActive = true;
        ctx.enemyForces = Math.max(ctx.enemyForces, 25);
      }
      break;
    }
    case 'ussr_suez_volunteers': {
      egypt.thirdWorldScore = clamp(egypt.thirdWorldScore - 4, -10, 10);
      ctx.defcon = clamp(ctx.defcon - 1, 1, 5);
      if (Math.random() <= 0.45) {
        setFlag('ussr_volunteers_win_pending');
        ctx.suezWarActive = false;
        ctx.enemyForces = 0;
      } else {
        setFlag('ussr_volunteers_fight_pending');
        setFlag('prc_volunteers_active');
        egypt.militaryCompetence = clamp(egypt.militaryCompetence + 1, 1, 10);
      }
      break;
    }
    case 'sov_concessions_cave': {
      adjustCountryRel(countries, 'china', -35);
      if (ctx.foreignPolicy === 'aggressive_anti_imperialism') {
        ctx.foreignPolicy = 'pro_soviet';
        ctx.foreignPolicyMonths = 0;
      }
      break;
    }
    case 'sov_concessions_china': {
      adjustCountryRel(countries, 'china', 35);
      if (countries.china) countries.china = { ...countries.china, hasEconomicTreaty: true };
      if (ctx.foreignPolicy === 'pro_soviet') {
        ctx.foreignPolicy = 'aggressive_anti_imperialism';
        ctx.foreignPolicyMonths = 0;
      }
      break;
    }
    case 'amer_standoff_resolve': {
      const win = egypt.popularity >= 65 || Math.random() <= clamp(0.35 + (egypt.popularity - 40) * 0.015, 0.15, 0.9);
      if (win) {
        setFlag('amer_win_pending');
      } else {
        setFlag('amer_lose_pending');
      }
      break;
    }
    case 'liquidate_feudalism_amer_check': {
      if (!flags.includes('amer_eliminated')) {
        egypt.militaryCompetence = clamp(egypt.militaryCompetence - 1, 1, 10);
      }
      break;
    }
    case 'adrift_nile_effects': {
      const mult = ctx.societyPolicy === 'dying_dream' ? 2 : 1;
      egypt.prestige = Math.max(0, egypt.prestige - 75 * mult);
      egypt.popularity = clamp(egypt.popularity - 4 * mult, 0, 100);
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = { ...countries[id], neglect: clamp(countries[id].neglect + 2 * mult, 0, 100) };
        }
      }
      break;
    }
    case 'operation_fajr_strike': {
      const winProb = clamp(
        0.3 + (egypt.militaryCompetence - 3) * 0.1 + (flags.includes('amer_eliminated') ? 0.15 : 0),
        0.15,
        0.9
      );
      setFlag(Math.random() <= winProb ? 'fajr_victory_pending' : 'fajr_defeat_pending');
      break;
    }
    case 'wait_1967_crisis': {
      setFlag(Math.random() < 0.05 ? 'calm_after_storm_pending' : 'calm_before_storm_pending');
      break;
    }
    case 'six_day_land_war': {
      const bonus = flags.includes('iaf_air_supremacy') ? 0 : 0.25;
      const winProb = clamp(
        0.2 + (egypt.militaryCompetence - 3) * 0.1 + bonus + (flags.includes('amer_eliminated') ? 0.15 : 0),
        0.1,
        0.9
      );
      clearFlag('air_focus_won_pending');
      clearFlag('air_focus_lost_pending');
      setFlag(Math.random() <= winProb ? 'barakah_pending' : 'naksa_pending');
      break;
    }
    case 'arabia_uar_society_shift': {
      if (countries.saudi) {
        const filteredG = getCountryGuerrillas(countries.saudi).filter((g) => g.alignment !== 'Nasserist');
        countries.saudi = syncCountryGuerrillas(
          {
            ...countries.saudi,
            isProtectorate: true,
            hasDefenseTreaty: true,
            hasEconomicTreaty: true,
            bloc: 'PLAYER',
            inUSASphere: false,
            inUSSRSphere: false,
            contestation: null,
          },
          filteredG
        );
      }
      for (const id of Object.keys(countries)) {
        if (countries[id].contestation === 'Radical Islam') {
          countries[id] = { ...countries[id], contestation: null };
        }
      }
      setFlag('islamist_concessions_locked');
      break;
    }
    case 'nationalize_aramco_shift': {
      setFlag('usa_prioritizes_egypt');
      adjustCountryRel(countries, 'usa', -40);
      ctx.usaPrestige = Math.max(0, ctx.usaPrestige - 30);
      break;
    }
    case 'uar_crisis_confidence_1967': {
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = {
            ...countries[id],
            neglect: clamp(countries[id].neglect + 10, 0, 100),
            stability: clamp(countries[id].stability - 1, 1, 10),
          };
        }
      }
      break;
    }
    case 'uar_2_syria_annex': {
      if (countries.syria) {
        countries.syria = {
          ...countries.syria,
          isProtectorate: true,
          hasDefenseTreaty: true,
          hasEconomicTreaty: true,
          bloc: 'PLAYER',
          inUSASphere: false,
          inUSSRSphere: false,
          neglect: 15,
        };
      }
      for (const c of Object.values(countries)) {
        if (c.isArab && c.id !== 'egypt' && c.id !== 'israel' && !c.isProtectorate) {
          countries[c.id] = { ...c, opposition: 'EGYPT' };
        }
      }
      break;
    }
    case 'karameh_fatah_boost': {
      egypt.prestige = Math.max(0, egypt.prestige - 10);
      if (countries.jordan) {
        const fatah: GuerrillaGroup = {
          id: 'fatah_jordan',
          name: 'Fatah / PLO',
          flag: '🇵🇸',
          flagVariant: 'palestine',
          strength: 4,
          maxStrength: 8,
          alignment: 'Nasserist',
          relationWithEgypt: 60,
          traits: ['Rural Guerrilla', 'Extraterritorial Base'],
        };
        const existing = getCountryGuerrillas(countries.jordan).filter((g) => g.id !== 'fatah_jordan');
        countries.jordan = syncCountryGuerrillas(
          { ...countries.jordan, stability: clamp(countries.jordan.stability - 2, 1, 10) },
          [...existing, fatah]
        );
      }
      break;
    }
    case 'peoples_pharaoh_wave': {
      egypt.prestige += 1000;
      setFlag('popular_mobilization_available');
      for (const c of Object.values(countries)) {
        if (c.inEgyptSphere && c.id !== 'egypt') {
          if (c.opposition === 'EGYPT') {
            countries[c.id] = { ...c, stability: clamp(c.stability - 2, 1, 10) };
          } else {
            countries[c.id] = { ...c, opposition: 'EGYPT' };
          }
        }
      }
      break;
    }
    case 'nassermania_wave': {
      egypt.prestige += 500;
      setFlag('popular_mobilization_available');
      const arabIds = pickRandomIds(
        Object.values(countries)
          .filter((c) => c.isArab && c.id !== 'egypt' && c.id !== 'israel')
          .map((c) => c.id),
        5
      );
      for (const id of arabIds) {
        countries[id] = { ...countries[id], opposition: 'EGYPT' };
      }
      break;
    }
    case 'nasser_succession_transition': {
      ctx.policyCooldown = 0;
      if (flags.includes('vp_boghdadi')) {
        egypt.leaderName = 'Abdel Latif Boghdadi';
        ctx.foreignPolicy = 'positive_neutralism';
        ctx.economicPolicy = 'light_industry';
      } else if (flags.includes('vp_sabri')) {
        egypt.leaderName = 'Ali Sabri';
        ctx.foreignPolicy = 'pro_soviet';
        ctx.societyPolicy = 'garden_of_socialism';
      } else if (flags.includes('vp_mohieddin')) {
        egypt.leaderName = 'Zakaria Mohieddin';
        ctx.foreignPolicy = 'pro_american';
        ctx.economicPolicy = 'light_industry';
      } else if (flags.includes('vp_assad')) {
        egypt.leaderName = 'Hafez al-Assad';
        ctx.societyPolicy = 'militarized_society';
        ctx.foreignPolicy = 'positive_neutralism';
      } else {
        egypt.leaderName = 'Anwar el-Sadat';
      }
      break;
    }
    case 'caeu_arab_integration': {
      if (ctx.economicPolicy === 'economic_stagnation') {
        ctx.economicPolicy = 'infitah';
        ctx.economicPolicyMonths = 0;
      }
      for (const c of Object.values(countries)) {
        if (c.isArab && c.hasEconomicTreaty && c.id !== 'egypt') {
          countries[c.id] = { ...c, stability: clamp(c.stability + 1, 1, 10), relationWithEgypt: clamp(c.relationWithEgypt + 15, -100, 100) };
        }
      }
      break;
    }

    // ================= PAN-ARAB EVENTS =================
    case 'uas_total_integration_gamble': {
      const success = egypt.popularity >= 65 || (countries.north_yemen?.relationWithEgypt ?? 0) >= 60 || Math.random() <= 0.55;
      if (success && countries.north_yemen) {
        egypt.prestige += 150;
        countries.north_yemen = {
          ...countries.north_yemen,
          isProtectorate: true,
          hasDefenseTreaty: true,
          hasEconomicTreaty: true,
          bloc: 'PLAYER',
          inUSASphere: false,
          inUSSRSphere: false,
          neglect: 20,
        };
        setFlag('united_arab_state_done');
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 75);
        adjustCountryRel(countries, 'north_yemen', -20);
      }
      break;
    }
    case 'west_bank_showdown_check': {
      const hasNukes = egypt.traits.includes('egyptian_nukes');
      if (hasNukes && Math.random() <= 0.65) {
        egypt.prestige += 250;
        egypt.popularity = clamp(egypt.popularity + 10, 0, 100);
        clearFlag('israel_occupies_west_bank');
        egypt.traits = egypt.traits.filter((t) => t !== 'sinai_occupied');
        adjustCountryRel(countries, 'jordan', 30);
      } else {
        setFlag('west_bank_war_fail_pending');
      }
      break;
    }
    case 'west_bank_war_check':
    case 'west_bank_all_fronts_check': {
      const power = clamp(0.25 + (egypt.militaryCompetence - 4) * 0.1 + (egypt.traits.includes('egyptian_nukes') ? 0.35 : 0), 0.15, 0.9);
      if (Math.random() <= power) {
        egypt.prestige += 300;
        egypt.popularity = clamp(egypt.popularity + 12, 0, 100);
        clearFlag('israel_occupies_west_bank');
        egypt.traits = egypt.traits.filter((t) => t !== 'sinai_occupied');
      } else {
        setFlag('west_bank_war_fail_pending');
      }
      break;
    }
    case 'unification_of_the_arabs_effects': {
      for (const c of Object.values(countries)) {
        if (c.isArab && c.id !== 'egypt' && c.id !== 'israel') {
          const joinedUAR = c.hasDefenseTreaty || c.isProtectorate;
          countries[c.id] = {
            ...c,
            inEgyptSphere: true,
            isProtectorate: joinedUAR,
            bloc: joinedUAR ? 'PLAYER' : c.bloc,
            inUSASphere: joinedUAR ? false : c.inUSASphere,
            inUSSRSphere: joinedUAR ? false : c.inUSSRSphere,
          };
        }
      }
      break;
    }
    case 'kurdish_question_crackdown': {
      if (countries.iraq) {
        const kurdFail = Math.random() <= 0.45;
        if (kurdFail) {
          const kGroup: GuerrillaGroup = {
            id: 'kurdish_peshmerga',
            name: 'Kurdistan Democratic Party',
            flag: '☀️',
            flagVariant: 'kurdistan',
            strength: 4,
            maxStrength: 8,
            alignment: 'Separatist',
            relationWithEgypt: -70,
            traits: ['Rural Guerrilla', 'Separatist'],
          };
          const list = getCountryGuerrillas(countries.iraq).filter((g) => g.id !== 'kurdish_peshmerga');
          countries.iraq = syncCountryGuerrillas(
            { ...countries.iraq, stability: clamp(countries.iraq.stability - 2, 1, 10) },
            [...list, kGroup]
          );
          egypt.prestige = Math.max(0, egypt.prestige - 30);
        } else {
          countries.iraq = { ...countries.iraq, stability: clamp(countries.iraq.stability + 1, 1, 10), neglect: Math.max(0, countries.iraq.neglect - 10) };
          egypt.prestige += 50;
        }
      }
      break;
    }
    case 'race_to_bahrain_outcome': {
      const wonBahrain = Boolean(countries.qatar?.isProtectorate || countries.saudi?.isProtectorate);
      if (wonBahrain) {
        egypt.prestige += 150;
        egypt.popularity = clamp(egypt.popularity + 5, 0, 100);
        if (countries.qatar) {
          countries.qatar = { ...countries.qatar, prestigeValue: countries.qatar.prestigeValue + 5 };
        }
        adjustCountryRel(countries, 'iran', -35);
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 100);
        adjustCountryRel(countries, 'iran', -30);
      }
      break;
    }
    case 'nasser_at_the_gates_effects': {
      for (const c of Object.values(countries)) {
        if (c.region === 'mideast' && !c.isProtectorate && c.id !== 'egypt' && c.relationWithEgypt < 40) {
          let updatedC = addCountryTrait(c, 'Paranoia');
          updatedC.stability = clamp(updatedC.stability + 1, 1, 10);
          updatedC.relationWithEgypt = clamp(updatedC.relationWithEgypt - 15, -100, 100);
          if (updatedC.opposition === 'EGYPT') updatedC.opposition = null;
          countries[c.id] = updatedC;
        }
      }
      if (countries.algeria && countries.algeria.government === 'Colony') {
        countries.algeria = { ...countries.algeria, stability: clamp(countries.algeria.stability + 1, 1, 10) };
      }
      if (flags.includes('khuzestan_claimed')) {
        adjustCountryRel(countries, 'iran', -25);
        adjustCountryRel(countries, 'turkey', -20);
        if (countries.iran) countries.iran = addCountryTrait(countries.iran, 'Paranoia');
        if (countries.turkey) countries.turkey = addCountryTrait(countries.turkey, 'Paranoia');
      }
      break;
    }
    case 'conakry_african_relations_down': {
      adjustCountryRel(countries, 'india', 15);
      adjustCountryRel(countries, 'china', -20);
      const afrIds = pickRandomIds(
        Object.values(countries).filter((c) => c.isAfrican && c.id !== 'egypt').map((c) => c.id),
        5
      );
      for (const id of afrIds) adjustCountryRel(countries, id, -10);
      break;
    }
    case 'conakry_african_relations_up': {
      adjustCountryRel(countries, 'china', 20);
      const afrIds = pickRandomIds(
        Object.values(countries).filter((c) => c.isAfrican && c.id !== 'egypt').map((c) => c.id),
        5
      );
      for (const id of afrIds) adjustCountryRel(countries, id, 15);
      break;
    }
    case 'qasim_kuwait_gamble': {
      egypt.prestige = Math.max(0, egypt.prestige - 50);
      egypt.popularity = clamp(egypt.popularity + 3, 0, 100);
      adjustCountryRel(countries, 'iraq', 20);
      adjustCountryRel(countries, 'kuwait', -30);
      if (Math.random() <= 0.4 && countries.kuwait && !countries.kuwait.isProtectorate) {
        countries.kuwait = {
          ...countries.kuwait,
          government: 'Republic',
          stability: 4,
          relationWithEgypt: 40,
        };
        setFlag('iraq_took_kuwait_pending');
      }
      break;
    }
    case 'iraq_oil_shock_effects': {
      for (const id of pickRandomIds(OIL_DEPENDENT_IDS, 8)) {
        if (countries[id]) countries[id] = { ...countries[id], stability: clamp(countries[id].stability - 1, 1, 10) };
      }
      for (const id of ['iraq', 'saudi', 'kuwait']) {
        if (countries[id]) countries[id] = { ...countries[id], stability: clamp(countries[id].stability - 1, 1, 10) };
      }
      if (countries.venezuela) {
        countries.venezuela = { ...countries.venezuela, stability: clamp(countries.venezuela.stability + 2, 1, 10) };
      }
      for (const c of Object.values(countries)) {
        if (c.isOilProducer && c.id !== 'saudi' && c.id !== 'kuwait' && c.id !== 'venezuela') {
          countries[c.id] = { ...c, stability: clamp(c.stability + 1, 1, 10), relationWithEgypt: clamp(c.relationWithEgypt + 15, -100, 100) };
        }
      }
      break;
    }
    case 'doubts_pan_african_shift': {
      setFlag('pan_african_discounted');
      break;
    }
    case 'charter_arab_monarchies_angry': {
      for (const id of ARAB_MONARCHY_IDS) adjustCountryRel(countries, id, -15);
      break;
    }
    case 'yemen_coup_pop_adjust': {
      if (egypt.popularity >= 50) egypt.popularity = clamp(egypt.popularity + 2, 0, 100);
      break;
    }
    case 'yemen_ramadan_offensive_effects': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          strength: Math.max(1, g.strength - 1),
        }));
        countries.north_yemen = syncCountryGuerrillas(
          { ...countries.north_yemen, stability: clamp(countries.north_yemen.stability + 1, 1, 10) },
          gList
        );
      }
      break;
    }
    case 'yemen_royalist_boost_2': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          maxStrength: g.maxStrength + 2,
          strength: Math.min(g.maxStrength + 2, g.strength + 2),
        }));
        countries.north_yemen = syncCountryGuerrillas(countries.north_yemen, gList);
      }
      break;
    }
    case 'haradh_offensive_roll': {
      const win = Math.random() <= clamp(0.45 + (egypt.militaryCompetence - 3) * 0.1, 0.2, 0.85);
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          strength: win ? Math.max(1, g.strength - 2) : Math.min(g.maxStrength, g.strength + 1),
        }));
        countries.north_yemen = syncCountryGuerrillas(
          { ...countries.north_yemen, stability: clamp(countries.north_yemen.stability + (win ? 2 : -1), 1, 10) },
          gList
        );
      }
      egypt.prestige += win ? 35 : -25;
      break;
    }
    case 'yemen_haradh_skip_effects': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          maxStrength: g.maxStrength + 2,
          strength: Math.min(g.maxStrength + 2, g.strength + 2),
        }));
        countries.north_yemen = syncCountryGuerrillas(countries.north_yemen, gList);
      }
      break;
    }
    case 'yemen_royalist_hit_1': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          strength: Math.max(1, g.strength - 1),
        }));
        countries.north_yemen = syncCountryGuerrillas(countries.north_yemen, gList);
      }
      break;
    }
    case 'yemen_1965_talks_roll': {
      egypt.prestige += 10;
      if (Math.random() <= 0.6) {
        setFlag('yemen_ceasefire_1965_accepted');
      } else if (countries.north_yemen) {
        countries.north_yemen = { ...countries.north_yemen, stability: clamp(countries.north_yemen.stability - 1, 1, 10) };
      }
      break;
    }
    case 'yemen_referendum_outcome': {
      const ny = countries.north_yemen;
      const gStr = ny ? (getCountryGuerrillas(ny)[0]?.strength ?? 0) : 0;
      const score = egypt.popularity * 0.4 + (ny?.stability ?? 4) * 10 - gStr * 8;
      if (score >= 40) {
        egypt.prestige += 150;
        egypt.popularity = clamp(egypt.popularity + 6, 0, 100);
        if (ny) {
          countries.north_yemen = syncCountryGuerrillas(
            {
              ...ny,
              government: 'Republic',
              stability: 7,
              hasDefenseTreaty: true,
              bloc: 'PLAYER',
              inUSASphere: false,
              inUSSRSphere: false,
            },
            []
          );
        }
        setFlag('yemen_war_ended');
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 75);
        egypt.popularity = clamp(egypt.popularity - 5, 0, 100);
        setFlag('yemen_royalists_fanaticism');
      }
      break;
    }
    case 'reset_north_yemen_relations_average': {
      if (countries.north_yemen) {
        countries.north_yemen = {
          ...countries.north_yemen,
          relationWithEgypt: 15,
          prestigeValue: Math.max(5, countries.north_yemen.prestigeValue - 5),
        };
      }
      break;
    }
    case 'sallal_royalists_fanaticism': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          maxStrength: g.maxStrength + 1,
          strength: Math.min(g.maxStrength + 1, g.strength + 1),
          traits: Array.from(new Set([...(g.traits ?? []), 'Fanaticism'])),
        }));
        countries.north_yemen = syncCountryGuerrillas(
          addCountryTrait(
            {
              ...countries.north_yemen,
              stability: clamp(countries.north_yemen.stability + 1, 1, 10),
              relationWithEgypt: clamp(countries.north_yemen.relationWithEgypt + 30, -100, 100),
            },
            'Paranoia'
          ),
          gList
        );
      }
      break;
    }
    case 'yemen_siege_negotiations': {
      if (countries.north_yemen) {
        const gList = getCountryGuerrillas(countries.north_yemen).map((g) => ({
          ...g,
          traits: Array.from(new Set([...(g.traits ?? []), 'Negotiations'])),
        }));
        countries.north_yemen = syncCountryGuerrillas(countries.north_yemen, gList);
      }
      break;
    }
    case 'yemen_military_victory_effects': {
      setFlag('yemen_royalists_defeated');
      egypt.prestige += 500;
      if (countries.north_yemen) {
        countries.north_yemen = syncCountryGuerrillas(
          {
            ...countries.north_yemen,
            stability: 8,
            government: 'Republic',
            hasDefenseTreaty: true,
            bloc: 'PLAYER',
            inUSASphere: false,
            inUSSRSphere: false,
          },
          []
        );
      }
      break;
    }
    case 'yemen_eviction_lessons': {
      ctx.societyPolicyMonths = 0;
      if (countries.north_yemen) {
        countries.north_yemen = {
          ...countries.north_yemen,
          government: 'Monarchy',
          bloc: 'USA_SPHERE',
          inUSASphere: true,
          relationWithEgypt: -40,
        };
      }
      break;
    }
    case 'yemen_reunification_effects': {
      for (const yId of ['north_yemen', 'south_yemen']) {
        if (countries[yId]) {
          const gList = getCountryGuerrillas(countries[yId]).map((g) => ({
            ...g,
            traits: Array.from(new Set([...(g.traits ?? []), 'Negotiations', 'Wait-and-see'])),
          }));
          countries[yId] = syncCountryGuerrillas(
            { ...countries[yId], neglect: Math.max(0, countries[yId].neglect - 20) },
            gList
          );
        }
      }
      break;
    }
    case 'syrian_crackdown_plead': {
      egypt.prestige = Math.max(0, egypt.prestige - 100);
      if (Math.random() <= 0.55) {
        setFlag('tripartite_talks_active');
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 50);
        adjustCountryRel(countries, 'syria', -25);
      }
      break;
    }
    case 'uas_fed_jordan_reaction': {
      adjustCountryRel(countries, 'jordan', -40);
      if (countries.israel) {
        countries.israel = { ...countries.israel, armedForces: (countries.israel.armedForces ?? 8) + 2 };
      }
      break;
    }
    case 'algeria_independence_bonus': {
      const mult = ctx.foreignPolicy === 'pan_africanism' ? 3 : 1;
      egypt.prestige += 100;
      egypt.popularity = clamp(egypt.popularity + 3 * mult, 0, 100);
      if (countries.algeria) {
        countries.algeria = syncCountryGuerrillas(
          {
            ...countries.algeria,
            government: 'Republic',
            bloc: 'NON_ALIGNED',
            colonialMaster: undefined,
            relationWithEgypt: clamp(countries.algeria.relationWithEgypt + 50, -100, 100),
          },
          []
        );
      }
      break;
    }
    case 'algeria_ben_bella_spillover': {
      if (countries.algeria) {
        countries.algeria = { ...countries.algeria, opposition: 'USSR' };
      }
      setFlag('algeria_diplo_helper');
      break;
    }
    case 'algeria_kabyle_boost': {
      if (countries.algeria) {
        countries.algeria = { ...countries.algeria, neglect: Math.max(0, countries.algeria.neglect - 5) };
      }
      break;
    }
    case 'algeria_revolutionary_mecca_boost': {
      setFlag('algeria_revolutions_pa_done');
      for (const c of Object.values(countries)) {
        const gList = getCountryGuerrillas(c);
        if (gList.length > 0) {
          const updated = gList.map((g) =>
            g.alignment === 'Pan-Africanist' || g.alignment === 'Anti-Colonial'
              ? { ...g, strength: Math.min(g.maxStrength, g.strength + 1) }
              : g
          );
          countries[c.id] = syncCountryGuerrillas(c, updated);
        }
      }
      if (countries.algeria) adjustCountryRel(countries, 'algeria', 30);
      break;
    }

    // ================= PAN-AFRICAN EVENTS =================
    case 'uas_west_africa_revolution': {
      ctx.foreignPolicyMonths = 0;
      for (const id of WEST_AFRICAN_IDS) {
        if (countries[id]) {
          countries[id] = { ...countries[id], inEgyptSphere: true, contestation: 'Pan-Africanism' };
        }
      }
      break;
    }
    case 'ecowas_region_bonus': {
      for (const id of WEST_AFRICAN_IDS) {
        if (countries[id]) {
          countries[id] = {
            ...countries[id],
            hasEconomicTreaty: true,
            inEgyptSphere: true,
            relationWithEgypt: clamp(countries[id].relationWithEgypt + 25, -100, 100),
          };
        }
      }
      break;
    }
    case 'aeu_continent_bonus': {
      for (const c of Object.values(countries)) {
        if (c.isAfrican) {
          countries[c.id] = {
            ...c,
            hasEconomicTreaty: true,
            relationWithEgypt: clamp(c.relationWithEgypt + 20, -100, 100),
          };
        }
      }
      break;
    }
    case 'wau_region_bonus': {
      for (const id of WEST_AFRICAN_IDS) {
        if (countries[id]) {
          countries[id] = {
            ...countries[id],
            hasDefenseTreaty: true,
            hasEconomicTreaty: true,
            bloc: 'PLAYER',
            inUSASphere: false,
            inUSSRSphere: false,
            relationWithEgypt: clamp(countries[id].relationWithEgypt + 30, -100, 100),
          };
        }
      }
      break;
    }
    case 'casablanca_monrovia_relations': {
      for (const id of CASABLANCA_IDS) adjustCountryRel(countries, id, 25);
      for (const id of MONROVIA_IDS) adjustCountryRel(countries, id, -20);
      break;
    }
    case 'congo_gizenga_support': {
      if (countries.congo) {
        const g: GuerrillaGroup = {
          id: 'gizenga_lumumbist',
          name: 'Lumumbist National Liberation Front',
          flag: '🇨🇩',
          flagVariant: 'congo_1960',
          strength: 4,
          maxStrength: 8,
          alignment: 'Pan-Africanist',
          relationWithEgypt: 80,
          traits: ['Rural Guerrilla', 'Pan-Africanist'],
        };
        countries.congo = syncCountryGuerrillas(countries.congo, [g]);
      }
      break;
    }
    case 'oau_joined_africa': {
      for (const c of Object.values(countries)) {
        if (c.isAfrican) adjustCountryRel(countries, c.id, 15);
      }
      break;
    }
    case 'oau_boycotted_africa': {
      for (const c of Object.values(countries)) {
        if (c.isAfrican) adjustCountryRel(countries, c.id, -15);
      }
      break;
    }
    case 'sand_war_little_help': {
      egypt.budget -= 5;
      adjustCountryRel(countries, 'algeria', 10);
      adjustCountryRel(countries, 'morocco', -10);
      break;
    }
    case 'sand_war_lots_help': {
      egypt.budget -= 15;
      adjustCountryRel(countries, 'morocco', -35);
      break;
    }
    case 'operacion_dignidad_fallout': {
      egypt.thirdWorldScore = clamp(egypt.thirdWorldScore - 2, -10, 10);
      break;
    }
    case 'protecting_the_nile_effects': {
      if (countries.somalia) adjustCountryRel(countries, 'somalia', 35, { hasDefenseTreaty: true });
      if (countries.ethiopia) {
        const eritreaG: GuerrillaGroup = {
          id: 'elf_eritrea',
          name: 'Eritrean Liberation Front',
          flag: '🇪🇷',
          flagVariant: 'eritrea_1952',
          strength: 4,
          maxStrength: 8,
          alignment: 'Nasserist',
          relationWithEgypt: 70,
          traits: ['Rural Guerrilla', 'Extraterritorial Base'],
        };
        countries.ethiopia = syncCountryGuerrillas(countries.ethiopia, [eritreaG]);
      }
      break;
    }
    case 'ethiopia_war_criticism': {
      if (countries.somalia) {
        countries.somalia = {
          ...countries.somalia,
          armedForces: (countries.somalia.armedForces ?? 3) + 4,
          relationWithEgypt: clamp(countries.somalia.relationWithEgypt + 30, -100, 100),
        };
      }
      egypt.prestige = Math.max(0, egypt.prestige - 25);
      break;
    }
    case 'ethiopia_total_collapse': {
      if (countries.ethiopia) {
        countries.ethiopia = syncCountryGuerrillas(
          { ...countries.ethiopia, government: 'Republic', stability: 2, relationWithEgypt: -60 },
          []
        );
      }
      break;
    }
    case 'far_formed_effects': {
      egypt.nationName = 'Federation of Arab Republics';
      for (const id of ['libya', 'syria']) {
        if (countries[id]) {
          countries[id] = {
            ...countries[id],
            isProtectorate: true,
            hasDefenseTreaty: true,
            hasEconomicTreaty: true,
            bloc: 'PLAYER',
            inUSASphere: false,
            inUSSRSphere: false,
            neglect: 10,
          };
        }
      }
      break;
    }
    case 'nkrumah_support_roll': {
      const success = Math.random() <= clamp(0.4 + egypt.thirdWorldScore * 0.04, 0.2, 0.8);
      if (success && countries.ghana) {
        egypt.prestige += 120;
        countries.ghana = {
          ...countries.ghana,
          government: 'Republic',
          stability: 6,
          relationWithEgypt: 80,
          bloc: 'NON_ALIGNED',
        };
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 60);
      }
      break;
    }
    case 'may_revolution_effects': {
      if (countries.sudan) {
        countries.sudan = {
          ...countries.sudan,
          government: 'Republic',
          bloc: 'PLAYER',
          inUSASphere: false,
          inUSSRSphere: false,
          hasDefenseTreaty: true,
          relationWithEgypt: 75,
        };
      }
      break;
    }
    case 'sudan_spiral_join_effects': {
      egypt.budget -= 5;
      egypt.prestige += 50;
      break;
    }
    case 'sudan_spiral_skip_effects': {
      egypt.prestige = Math.max(0, egypt.prestige - 50);
      adjustCountryRel(countries, 'sudan', -25);
      break;
    }
    case 'libyan_oil_upgrade': {
      egypt.oilIncome += 10;
      if (countries.libya) {
        countries.libya = {
          ...countries.libya,
          isOilProducer: true,
          wealth: upgradeWealth(countries.libya.wealth, 1),
        };
      }
      break;
    }
    case 'halaib_seized': {
      egypt.prestige += 50;
      egypt.popularity = clamp(egypt.popularity + 3, 0, 100);
      adjustCountryRel(countries, 'sudan', -50);
      break;
    }
    case 'peace_villages_roll': {
      egypt.budget -= 10;
      if (Math.random() <= 0.3 && countries.sudan) {
        const gList = getCountryGuerrillas(countries.sudan).map((g) => ({
          ...g,
          maxStrength: Math.max(3, g.maxStrength - 1),
          strength: Math.min(g.strength, Math.max(3, g.maxStrength - 1)),
        }));
        countries.sudan = syncCountryGuerrillas(countries.sudan, gList);
        egypt.prestige += 30;
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 25);
      }
      break;
    }
    case 'mahdi_war_effects': {
      if (countries.sudan) {
        countries.sudan = { ...countries.sudan, stability: clamp(countries.sudan.stability - 2, 1, 10) };
      }
      break;
    }
    case 'southern_cooperation_effects': {
      if (countries.sudan) {
        const gList = getCountryGuerrillas(countries.sudan).map((g) => ({
          ...g,
          maxStrength: g.maxStrength + 2,
          strength: Math.min(g.maxStrength + 2, g.strength + 1),
          traits: (g.traits ?? []).filter((t) => t !== 'Internal Dissent'),
        }));
        countries.sudan = syncCountryGuerrillas(countries.sudan, gList);
      }
      break;
    }
    case 'israel_sudan_boost': {
      if (countries.sudan) {
        const gList = getCountryGuerrillas(countries.sudan).map((g) => ({
          ...g,
          maxStrength: g.maxStrength + 1,
          strength: Math.min(g.maxStrength + 1, g.strength + 1),
        }));
        countries.sudan = syncCountryGuerrillas(countries.sudan, gList);
      }
      break;
    }
    case 'sudan_communist_coup_roll': {
      const coupWin = (countries.sudan?.stability ?? 5) <= 4 && !flags.includes('sudan_war_intervened');
      if (coupWin) {
        setFlag('sudan_communist_coup_won');
        if (countries.sudan) {
          countries.sudan = {
            ...countries.sudan,
            government: 'PeoplesRepublic',
            bloc: 'USSR_SPHERE',
            inUSSRSphere: true,
            inUSASphere: false,
          };
        }
      } else {
        setFlag('sudan_communist_coup_failed');
        if (countries.sudan) {
          countries.sudan = { ...countries.sudan, stability: clamp(countries.sudan.stability + 1, 1, 10) };
        }
      }
      break;
    }
    case 'sudan_escape_fight_roll': {
      const win = egypt.militaryCompetence >= 5 && Math.random() <= 0.6;
      if (win) {
        setFlag('sudan_military_victory_ready');
      } else if (Math.random() <= 0.5) {
        setFlag('sudan_lost_from_north_ready');
      } else {
        setFlag('sudan_lost_from_south_ready');
      }
      break;
    }
    case 'south_is_red_effects': {
      for (const id of CORE_ARAB_SPHERE_IDS) adjustCountryRel(countries, id, 10);
      break;
    }
    case 'unite_sudan_roll': {
      const success = (countries.sudan?.relationWithEgypt ?? 0) >= 50 || egypt.popularity >= 65;
      if (success && countries.sudan) {
        countries.sudan = {
          ...countries.sudan,
          isProtectorate: true,
          hasDefenseTreaty: true,
          hasEconomicTreaty: true,
          bloc: 'PLAYER',
          inUSASphere: false,
          inUSSRSphere: false,
          neglect: 15,
        };
        egypt.prestige += 200;
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 100);
        adjustCountryRel(countries, 'sudan', -30);
      }
      break;
    }
    case 'arab_breadbasket_imports_cut': {
      egypt.imports = Math.max(0, egypt.imports - 5);
      break;
    }
    case 'biafra_bombing_roll': {
      const win = Math.random() <= clamp(0.45 + egypt.militaryCompetence * 0.06, 0.2, 0.9);
      if (win) {
        egypt.prestige += 75;
        adjustCountryRel(countries, 'nigeria', 30);
      } else {
        egypt.prestige = Math.max(0, egypt.prestige - 40);
        egypt.thirdWorldScore = clamp(egypt.thirdWorldScore - 2, -10, 10);
      }
      break;
    }
    case 'aouzou_protests': {
      for (const c of Object.values(countries)) {
        if (c.isAfrican) adjustCountryRel(countries, c.id, -10);
      }
      break;
    }
    case 'july17_baath_spread': {
      ctx.foreignPolicyMonths = 0;
      if (countries.iraq) {
        countries.iraq = { ...countries.iraq, government: 'Dictatorship', stability: 6 };
      }
      break;
    }
    case 'mogadishu_declaration_boost': {
      for (const c of Object.values(countries)) {
        if (c.isAfrican) adjustCountryRel(countries, c.id, 15);
      }
      break;
    }
    case 'north_africa_united_effects': {
      egypt.prestige += 250;
      egypt.popularity = clamp(egypt.popularity + 8, 0, 100);
      for (const id of ['libya', 'tunisia', 'algeria', 'morocco']) {
        if (countries[id]) {
          countries[id] = {
            ...countries[id],
            isProtectorate: true,
            hasDefenseTreaty: true,
            hasEconomicTreaty: true,
            bloc: 'PLAYER',
            inUSASphere: false,
            inUSSRSphere: false,
          };
        }
      }
      break;
    }
    case 'nasser_panafrican_succession': {
      egypt.leaderName = 'Gamal Abdel Nasser (Legacy) / Collective Command';
      setFlag('nasser_passed');
      break;
    }

    // ================= MEGAPROJECTS =================
    case 'qattara_nuke_diplomacy': {
      ctx.defcon = clamp(ctx.defcon - 1, 1, 5);
      adjustCountryRel(countries, 'usa', -20);
      adjustCountryRel(countries, 'libya', -15);
      timers.qattara_nuke = 24;
      break;
    }
    case 'libya_gmmrp_wealth_up': {
      timers.gmmrp = 60;
      if (countries.libya) {
        countries.libya = {
          ...countries.libya,
          wealth: upgradeWealth(countries.libya.wealth, 1),
          neglect: Math.max(0, countries.libya.neglect - 15),
        };
      }
      break;
    }
    case 'libya_gmmrp_disaster_wealth': {
      if (countries.libya) {
        countries.libya = {
          ...countries.libya,
          wealth: 'Third World',
          stability: clamp(countries.libya.stability - 2, 1, 10),
          neglect: clamp(countries.libya.neglect + 25, 0, 100),
        };
      }
      break;
    }
    case 'dubai_ugr_start': {
      setFlag('dubai_project_active');
      if (countries.uae) {
        countries.uae = addCountryTrait(
          { ...countries.uae, name: 'United Gulf Republics', government: 'Republic' },
          'ugr'
        );
      }
      break;
    }
    case 'dubai_completion_effects': {
      egypt.baseIncome += 5;
      if (countries.uae) {
        countries.uae = {
          ...countries.uae,
          wealth: upgradeWealth(countries.uae.wealth, 1),
          neglect: 0,
        };
      }
      break;
    }
    case 'abu_dhabi_military_roll': {
      const success = Math.random() <= clamp(0.45 + egypt.militaryCompetence * 0.06, 0.2, 0.85);
      if (success) {
        setFlag('abu_dhabi_crackdown_pending');
      } else {
        setFlag('abu_dhabi_secedes_pending');
      }
      break;
    }
    case 'lock_dubai_rnd': {
      setFlag('dubai_rejected_or_collapsed');
      clearFlag('dubai_project_active');
      ctx.rndProjects = ctx.rndProjects.map((p) =>
        p.id === 'dubai_socialist_city' ? { ...p, unlocked: false, active: false } : p
      );
      break;
    }
    case 'nasr_city_baath_backlash': {
      timers.nasr_city = 120;
      if (countries.iraq) {
        countries.iraq = { ...countries.iraq, neglect: clamp(countries.iraq.neglect + 15, 0, 100) };
      }
      if (countries.syria) {
        countries.syria = { ...countries.syria, neglect: clamp(countries.syria.neglect + 10, 0, 100) };
      }
      break;
    }
    case 'tiran_attack_ikhwan': {
      ctx.policyCooldown = 0;
      break;
    }
    case 'tiran_attack_israel': {
      adjustCountryRel(countries, 'israel', -50);
      ctx.defcon = clamp(ctx.defcon - 1, 1, 5);
      break;
    }
    case 'tiran_attack_usa': {
      adjustCountryRel(countries, 'usa', -40);
      break;
    }
    case 'tiran_attack_ussr': {
      adjustCountryRel(countries, 'ussr', -40);
      break;
    }
    case 'tiran_attack_rebuild': {
      ctx.rndProjects = ctx.rndProjects.map((p) =>
        p.id === 'al_wahda_bridge' ? { ...p, progress: 50, active: true, completed: false } : p
      );
      break;
    }
    case 'helwan_neglect_all_others': {
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = { ...countries[id], neglect: clamp(countries[id].neglect + 10, 0, 100) };
        }
      }
      break;
    }
    case 'jubail_yanbu_wealth_up': {
      egypt.baseIncome += 10;
      if (countries.saudi) {
        countries.saudi = {
          ...countries.saudi,
          wealth: upgradeWealth(countries.saudi.wealth, 1),
          neglect: Math.max(0, countries.saudi.neglect - 30),
        };
      }
      break;
    }
    case 'arabian_canal_gulf_relations': {
      timers.arabian_canal = 60;
      for (const id of ['saudi', 'qatar', 'uae', 'oman', 'kuwait']) {
        adjustCountryRel(countries, id, -20);
      }
      break;
    }

    // ================= POLICY EVENTS =================
    case 'five_year_aswan_boost': {
      ctx.rndProjects = ctx.rndProjects.map((p) =>
        p.id === 'aswan_dam' && !p.completed ? { ...p, progress: Math.min(99, p.progress + 10) } : p
      );
      break;
    }
    case 'imports_plus_5': {
      egypt.imports = Math.max(0, egypt.imports + 5);
      break;
    }
    case 'imports_minus_5': {
      egypt.imports = Math.max(0, egypt.imports - 5);
      break;
    }
    case 'fire_sale_effects': {
      egypt.prestige = Math.max(0, egypt.prestige - 100);
      for (const id of ['usa', 'uk', 'france', 'west_germany']) adjustCountryRel(countries, id, 15);
      break;
    }
    case 'miracle_protectorate_boost': {
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = {
            ...countries[id],
            stability: clamp(countries[id].stability + 1, 1, 10),
            neglect: Math.max(0, countries[id].neglect - 10),
          };
        }
      }
      break;
    }
    case 'infitah_western_relations': {
      for (const id of ['usa', 'uk', 'france', 'west_germany']) adjustCountryRel(countries, id, 25);
      break;
    }
    case 'spawn_hamas': {
      if (countries.israel) {
        const hamas: GuerrillaGroup = {
          id: 'hamas',
          name: 'Hamas',
          flag: '🇵🇸',
          flagVariant: 'palestine',
          strength: 3,
          maxStrength: 10,
          alignment: 'Islamist',
          relationWithEgypt: 40,
          traits: ['Urban Guerrilla', 'Islamist'],
        };
        const existing = getCountryGuerrillas(countries.israel).filter((g) => g.id !== 'hamas');
        countries.israel = syncCountryGuerrillas(countries.israel, [...existing, hamas]);
      }
      break;
    }
    case 'soviet_brothers_boost': {
      for (const id of ['ussr', 'poland', 'east_germany', 'czechoslovakia', 'hungary', 'romania', 'bulgaria']) {
        adjustCountryRel(countries, id, 20);
      }
      break;
    }
    case 'comecon_full_treaties': {
      for (const c of Object.values(countries)) {
        if (c.bloc === 'USSR_BLOC' || c.bloc === 'USSR_SPHERE') {
          countries[c.id] = { ...c, hasEconomicTreaty: true, relationWithEgypt: clamp(c.relationWithEgypt + 20, -100, 100) };
        }
      }
      break;
    }
    case 'comecon_observer_rel': {
      adjustCountryRel(countries, 'ussr', 15);
      break;
    }
    case 'comecon_expelled': {
      for (const c of Object.values(countries)) {
        if (c.bloc === 'USSR_BLOC' || c.bloc === 'USSR_SPHERE') {
          countries[c.id] = { ...c, hasEconomicTreaty: false, relationWithEgypt: clamp(c.relationWithEgypt - 20, -100, 100) };
        }
      }
      break;
    }
    case 'spawn_islamic_socialism': {
      for (const c of Object.values(countries)) {
        if (c.isArab || c.id === 'indonesia' || c.id === 'pakistan' || c.id === 'iran') {
          countries[c.id] = addCountryTrait({ ...c, contestation: 'Islamic Socialism' }, 'islamic_socialism');
        }
      }
      break;
    }
    case 'own_military_yes_bonus': {
      egypt.armsSpendings = Math.max(0, egypt.armsSpendings - 5);
      egypt.imports = Math.max(0, egypt.imports - 5);
      break;
    }
    case 'align_relations_to_ussr': {
      adjustCountryRel(countries, 'ussr', 25);
      adjustCountryRel(countries, 'usa', -20);
      break;
    }
    case 'america_visit_both_roll': {
      const win = Math.random() <= clamp(0.45 + egypt.popularity * 0.004, 0.25, 0.85);
      setFlag(win ? 'america_visit_both_win' : 'america_visit_both_lose');
      break;
    }
    case 'reckoning_crackdown_effects': {
      egypt.popularity = clamp(egypt.popularity - 15, 0, 100);
      egypt.ikhwanStrength = Math.max(0, egypt.ikhwanStrength - 5);
      break;
    }
    case 'operation_fajr_usa_roll': {
      setFlag(Math.random() < 0.5 ? 'fajr_coup_pending' : 'fajr_war_pending');
      break;
    }
    case 'fajr_usa_strike_roll': {
      const win = Math.random() <= clamp(0.4 + (egypt.militaryCompetence - 3) * 0.1, 0.2, 0.85);
      setFlag(win ? 'barakah_usa_pending' : 'nakba_usa_pending');
      break;
    }
    case 'samson_option_fallout': {
      ctx.defcon = 1;
      egypt.prestige = Math.max(0, egypt.prestige - 300);
      egypt.popularity = clamp(egypt.popularity - 20, 0, 100);
      egypt.development = Math.max(0, egypt.development - 40);
      for (const id of ['israel', 'jordan', 'syria', 'lebanon']) {
        if (countries[id]) {
          countries[id] = { ...countries[id], stability: clamp(countries[id].stability - 3, 1, 10) };
        }
      }
      break;
    }
    case 'oil_investments_welfare': {
      egypt.popularity = clamp(egypt.popularity + 5, 0, 100);
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = { ...countries[id], neglect: Math.max(0, countries[id].neglect - 5) };
        }
      }
      break;
    }
    case 'oil_investments_economy': {
      egypt.development = clamp(egypt.development + 30, 0, 300);
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          const boost = countries[id].isOilProducer ? 25 : 10;
          countries[id] = {
            ...countries[id],
            neglect: Math.max(0, countries[id].neglect - 5),
            stability: clamp(countries[id].stability + (boost >= 25 ? 1 : 0), 1, 10),
          };
        }
      }
      break;
    }
    case 'oil_investments_military': {
      egypt.militaryCompetence = clamp(egypt.militaryCompetence + 1, 1, 10);
      egypt.thirdWorldScore = clamp(egypt.thirdWorldScore - 1, -10, 10);
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = { ...countries[id], armedForces: (countries[id].armedForces ?? 3) + 1 };
        }
      }
      break;
    }
    case 'trim_garden_protectorates': {
      for (const id of Object.keys(countries)) {
        if (countries[id].isProtectorate) {
          countries[id] = { ...countries[id], neglect: clamp(countries[id].neglect + 10, 0, 100) };
        }
      }
      break;
    }

    default:
      break;
  }
}

export function resolveEventChoice(state: GameState, choice: EventChoice): GameState {
  const eff = choice.effects;
  const ctx: ConditionalCtx = {
    egypt: { ...state.egypt },
    countries: { ...state.countries },
    flags: [...state.flags],
    timers: { ...(state.timers ?? {}) },
    foreignPolicy: state.foreignPolicy,
    societyPolicy: state.societyPolicy,
    economicPolicy: state.economicPolicy,
    foreignPolicyMonths: state.foreignPolicyMonths,
    societyPolicyMonths: state.societyPolicyMonths,
    economicPolicyMonths: state.economicPolicyMonths,
    policyCooldown: state.policyCooldown,
    defcon: state.defcon,
    usaPrestige: state.usaPrestige,
    ussrPrestige: state.ussrPrestige,
    suezWarActive: state.suezWarActive,
    enemyForces: state.enemyForces,
    rndProjects: [...state.rndProjects],
    outcome: state.outcome,
    choiceId: choice.id,
  };

  if (eff.budgetDelta) ctx.egypt.budget += eff.budgetDelta;
  if (eff.prestigeDelta) ctx.egypt.prestige = Math.max(0, ctx.egypt.prestige + eff.prestigeDelta);
  if (eff.popularityDelta) ctx.egypt.popularity = clamp(ctx.egypt.popularity + eff.popularityDelta, 0, 100);
  if (eff.popularityDivide)
    ctx.egypt.popularity = clamp(Math.floor(ctx.egypt.popularity / eff.popularityDivide), 0, 100);
  if (eff.setPopularity !== undefined) ctx.egypt.popularity = clamp(eff.setPopularity, 0, 100);
  if (eff.thirdWorldDelta)
    ctx.egypt.thirdWorldScore = clamp(ctx.egypt.thirdWorldScore + eff.thirdWorldDelta, -10, 10);
  if (eff.setThirdWorld !== undefined) ctx.egypt.thirdWorldScore = clamp(eff.setThirdWorld, -10, 10);
  if (eff.ikhwanDelta) ctx.egypt.ikhwanStrength = clamp(ctx.egypt.ikhwanStrength + eff.ikhwanDelta, 0, 20);
  if (eff.setIkhwan !== undefined) ctx.egypt.ikhwanStrength = clamp(eff.setIkhwan, 0, 20);
  if (eff.militaryDelta)
    ctx.egypt.militaryCompetence = clamp(ctx.egypt.militaryCompetence + eff.militaryDelta, 1, 10);
  if (eff.developmentDelta)
    ctx.egypt.development = clamp(ctx.egypt.development + eff.developmentDelta, 0, 300);
  if (eff.baseIncomeDelta) ctx.egypt.baseIncome = Math.max(0, ctx.egypt.baseIncome + eff.baseIncomeDelta);
  if (eff.corruptionDelta) ctx.egypt.corruption = Math.max(0, ctx.egypt.corruption + eff.corruptionDelta);
  if (eff.stabilityDelta) ctx.egypt.stability = clamp(ctx.egypt.stability + eff.stabilityDelta, 1, 10);
  if (eff.suezIncomeDelta) ctx.egypt.suezIncome = Math.max(0, ctx.egypt.suezIncome + eff.suezIncomeDelta);
  if (eff.suezIncomeSet !== undefined) ctx.egypt.suezIncome = Math.max(0, eff.suezIncomeSet);
  if (eff.oilIncomeDelta) ctx.egypt.oilIncome = Math.max(0, ctx.egypt.oilIncome + eff.oilIncomeDelta);
  if (eff.arabAidDelta) ctx.egypt.arabAidIncome = Math.max(0, ctx.egypt.arabAidIncome + eff.arabAidDelta);
  if (eff.agriSpendingsDelta)
    ctx.egypt.agriSpendings = Math.max(0, ctx.egypt.agriSpendings + eff.agriSpendingsDelta);
  if (eff.industrySpendingsDelta)
    ctx.egypt.industrySpendings = Math.max(0, ctx.egypt.industrySpendings + eff.industrySpendingsDelta);
  if (eff.armsSpendingsDelta)
    ctx.egypt.armsSpendings = Math.max(0, ctx.egypt.armsSpendings + eff.armsSpendingsDelta);
  if (eff.socialSpendingsDelta)
    ctx.egypt.socialSpendings = Math.max(0, ctx.egypt.socialSpendings + eff.socialSpendingsDelta);
  if (eff.defconDelta) ctx.defcon = clamp(ctx.defcon + eff.defconDelta, 1, 5);
  if (eff.usaPrestigeDelta) ctx.usaPrestige = Math.max(0, ctx.usaPrestige + eff.usaPrestigeDelta);
  if (eff.ussrPrestigeDelta) ctx.ussrPrestige = Math.max(0, ctx.ussrPrestige + eff.ussrPrestigeDelta);

  if (eff.newLeader) ctx.egypt.leaderName = eff.newLeader;
  if (eff.newNationName) ctx.egypt.nationName = eff.newNationName;
  if (eff.newFlagVariant) ctx.egypt.flagVariant = eff.newFlagVariant;
  if (eff.foreignPolicy) {
    ctx.foreignPolicy = eff.foreignPolicy;
    ctx.foreignPolicyMonths = 0;
  }
  if (eff.societyPolicy) {
    ctx.societyPolicy = eff.societyPolicy;
    ctx.societyPolicyMonths = 0;
  }
  if (eff.economicPolicy) {
    ctx.economicPolicy = eff.economicPolicy;
    ctx.economicPolicyMonths = 0;
  }

  if (eff.addTraits) {
    ctx.egypt.traits = Array.from(new Set([...ctx.egypt.traits, ...eff.addTraits]));
  }
  if (eff.removeTraits) {
    ctx.egypt.traits = ctx.egypt.traits.filter((t) => !eff.removeTraits?.includes(t));
  }
  if (eff.setFlags) {
    ctx.flags = Array.from(new Set([...ctx.flags, ...eff.setFlags]));
  }
  if (eff.clearFlags) {
    ctx.flags = ctx.flags.filter((f) => !eff.clearFlags?.includes(f));
  }

  if (eff.unlockRnD) {
    ctx.rndProjects = ctx.rndProjects.map((p) =>
      eff.unlockRnD?.includes(p.id) ? { ...p, unlocked: true } : p
    );
  }
  if (eff.unlockAllRnD) {
    ctx.rndProjects = ctx.rndProjects.map((p) => ({ ...p, unlocked: true }));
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
      if (ctx.countries[id]) {
        ctx.countries[id] = {
          ...ctx.countries[id],
          inEgyptSphere: true,
          contestation: 'Nasserism',
        };
      }
    }
  } else if (eff.expandSphere === 'PAN_AFRICAN') {
    for (const c of Object.values(ctx.countries)) {
      if (c.isAfrican) {
        ctx.countries[c.id] = {
          ...c,
          inEgyptSphere: true,
          contestation: c.isArab ? c.contestation : 'Pan-Africanism',
        };
      }
    }
  } else if (eff.expandSphere === 'VICTORY') {
    for (const c of Object.values(ctx.countries)) {
      if (c.isArab && c.hasDefenseTreaty) {
        ctx.countries[c.id] = {
          ...c,
          isProtectorate: true,
          bloc: 'PLAYER',
          inUSASphere: false,
          inUSSRSphere: false,
        };
      }
    }
  }

  if (eff.countryUpdates) {
    for (const cu of eff.countryUpdates) {
      const prev = ctx.countries[cu.countryId];
      if (!prev) continue;
      const updatedGuerrillas =
        cu.guerrillas !== undefined
          ? cu.guerrillas
          : cu.guerrilla !== undefined
            ? cu.guerrilla
              ? [cu.guerrilla]
              : []
            : prev.guerrillas;
      let traits = [...(prev.traits ?? [])];
      if (cu.addTraits) traits = Array.from(new Set([...traits, ...cu.addTraits]));
      if (cu.removeTraits) traits = traits.filter((t) => !cu.removeTraits?.includes(t));

      let nextInUSA = cu.inUSASphere ?? prev.inUSASphere;
      let nextInUSSR = cu.inUSSRSphere ?? prev.inUSSRSphere;
      if (cu.bloc === 'PLAYER') {
        if (cu.inUSASphere === undefined) nextInUSA = false;
        if (cu.inUSSRSphere === undefined) nextInUSSR = false;
      } else if (cu.bloc === 'USA_SPHERE' && cu.inUSASphere === undefined) {
        nextInUSA = true;
      } else if (cu.bloc === 'USSR_SPHERE' && cu.inUSSRSphere === undefined) {
        nextInUSSR = true;
      } else if (cu.bloc === 'USA_BLOC') {
        if (cu.inUSASphere === undefined) nextInUSA = true;
        if (cu.inUSSRSphere === undefined) nextInUSSR = false;
      } else if (cu.bloc === 'USSR_BLOC') {
        if (cu.inUSSRSphere === undefined) nextInUSSR = true;
        if (cu.inUSASphere === undefined) nextInUSA = false;
      } else if (cu.bloc === 'NON_ALIGNED') {
        if (prev.bloc === 'USA_BLOC' && cu.inUSASphere === undefined) nextInUSA = false;
        if (prev.bloc === 'USSR_BLOC' && cu.inUSSRSphere === undefined) nextInUSSR = false;
      }

      ctx.countries[cu.countryId] = {
        ...prev,
        name: cu.name ?? prev.name,
        flag: cu.flag ?? prev.flag,
        flagVariant: cu.flagVariant ?? prev.flagVariant,
        bloc: cu.bloc ?? prev.bloc,
        government: cu.government ?? prev.government,
        wealth: cu.wealth ?? prev.wealth,
        isOilProducer: cu.isOilProducer ?? prev.isOilProducer,
        relationWithEgypt: clamp(prev.relationWithEgypt + (cu.relationDelta ?? 0), -100, 100),
        relationWithUSA: clamp((prev.relationWithUSA ?? 0) + (cu.relationWithUSADelta ?? 0), -100, 100),
        relationWithUSSR: clamp((prev.relationWithUSSR ?? 0) + (cu.relationWithUSSRDelta ?? 0), -100, 100),
        stability: clamp(prev.stability + (cu.stabilityDelta ?? 0), 1, 10),
        armedForces:
          cu.armedForcesDelta !== undefined
            ? Math.max(0, (prev.armedForces ?? 3) + cu.armedForcesDelta)
            : prev.armedForces,
        maxArmedForces:
          cu.maxArmedForcesDelta !== undefined
            ? Math.max(1, (prev.maxArmedForces ?? 6) + cu.maxArmedForcesDelta)
            : prev.maxArmedForces,
        prestigeValue:
          cu.prestigeValueDelta !== undefined
            ? Math.max(0, prev.prestigeValue + cu.prestigeValueDelta)
            : prev.prestigeValue,
        isProtectorate: cu.isProtectorate ?? prev.isProtectorate,
        hasDefenseTreaty: cu.hasDefenseTreaty ?? prev.hasDefenseTreaty,
        hasEconomicTreaty: cu.hasEconomicTreaty ?? prev.hasEconomicTreaty,
        inEgyptSphere: cu.inEgyptSphere ?? prev.inEgyptSphere,
        inUSASphere: nextInUSA,
        inUSSRSphere: nextInUSSR,
        opposition: cu.opposition !== undefined ? cu.opposition : prev.opposition,
        contestation: cu.contestation !== undefined ? cu.contestation : prev.contestation,
        guerrilla:
          cu.guerrilla !== undefined
            ? cu.guerrilla
            : updatedGuerrillas?.[0] ?? prev.guerrilla,
        guerrillas: updatedGuerrillas,
        traits,
        neglect:
          cu.setNeglect !== undefined
            ? clamp(cu.setNeglect, 0, 100)
            : clamp(prev.neglect + (cu.neglectDelta ?? 0), 0, 100),
        hasAlert: cu.hasAlert !== undefined ? cu.hasAlert : prev.hasAlert,
        alertNote: cu.alertNote !== undefined ? cu.alertNote : prev.alertNote,
      };
    }
  }

  // Flag-driven war/crisis hooks
  if (eff.setFlags?.includes('suez_war_started')) {
    ctx.suezWarActive = true;
    ctx.enemyForces = 25;
  }
  if (eff.setFlags?.includes('portsaid_peoples_war')) {
    ctx.enemyForces += 5;
  }
  if (eff.clearFlags?.includes('suez_war_started')) {
    ctx.suezWarActive = false;
    ctx.enemyForces = 0;
  }
  if (eff.setFlags?.includes('amer_confronted_1962')) {
    if (ctx.egypt.popularity >= 70) {
      ctx.egypt.militaryCompetence = clamp(ctx.egypt.militaryCompetence + 3, 1, 10);
      ctx.egypt.popularity = clamp(ctx.egypt.popularity + 5, 0, 100);
      ctx.egypt.corruption = Math.max(0, ctx.egypt.corruption - 5);
      ctx.flags.push('amer_eliminated');
    } else {
      ctx.egypt.prestige = Math.max(0, ctx.egypt.prestige - 250);
      ctx.egypt.popularity = Math.floor(ctx.egypt.popularity / 2);
      ctx.egypt.militaryCompetence = clamp(ctx.egypt.militaryCompetence - 2, 1, 10);
      ctx.societyPolicy = 'military_deep_state';
      ctx.societyPolicyMonths = 0;
      ctx.egypt.traits = Array.from(new Set([...ctx.egypt.traits, 'discredited']));
    }
  }
  if (eff.setFlags?.includes('pro_american_locked_24') || eff.setFlags?.includes('pro_american_locked')) {
    ctx.timers.pro_american_locked_until = 24;
  }
  if (eff.setFlags?.includes('pro_soviet_locked_24') || eff.setFlags?.includes('pro_soviet_locked')) {
    ctx.timers.pro_soviet_locked_until = 24;
  }

  // Invoke explicit conditional outcome logic
  if (eff.conditionalOutcomeKey) {
    applyConditionalOutcome(eff.conditionalOutcomeKey, ctx);
  }

  // Fallback legacy 1967/Nasser hooks if not handled via conditionalOutcomeKey
  if (eff.setFlags?.includes('fajr_launched') && !eff.conditionalOutcomeKey) {
    const winProb = clamp(
      0.3 + (ctx.egypt.militaryCompetence - 3) * 0.1 + (ctx.flags.includes('amer_eliminated') ? 0.15 : 0),
      0.15,
      0.9
    );
    ctx.flags.push(Math.random() <= winProb ? 'barakah_pending' : 'naksa_pending');
  }
  if (eff.setFlags?.includes('waited_1967') && !eff.conditionalOutcomeKey) {
    const defendProb = clamp(
      0.15 + (ctx.egypt.militaryCompetence - 4) * 0.1 + (ctx.flags.includes('amer_eliminated') ? 0.2 : 0),
      0.1,
      0.8
    );
    ctx.flags.push(Math.random() <= defendProb ? 'barakah_pending' : 'naksa_pending');
  }
  if (eff.setFlags?.includes('nasser_passed') && !eff.conditionalOutcomeKey) {
    if (ctx.flags.includes('vp_boghdadi')) ctx.egypt.leaderName = 'Abdel Latif Boghdadi';
    else if (ctx.flags.includes('vp_sabri')) ctx.egypt.leaderName = 'Ali Sabri';
    else if (ctx.flags.includes('vp_mohieddin')) ctx.egypt.leaderName = 'Zakaria Mohieddin';
    else if (ctx.flags.includes('vp_assad')) ctx.egypt.leaderName = 'Hafez al-Assad';
    else ctx.egypt.leaderName = 'Anwar el-Sadat';
  }

  if (eff.endGameStatus) {
    ctx.outcome = {
      status: eff.endGameStatus,
      title: eff.endGameTitle ?? 'CAMPAIGN ENDED',
      reason: eff.endGameReason ?? 'The era of Gamal Abdel Nasser has concluded.',
    };
  }

  let nextState: GameState = checkSphereMilestones({
    ...state,
    egypt: ctx.egypt,
    countries: ctx.countries,
    flags: Array.from(new Set(ctx.flags)),
    timers: ctx.timers,
    foreignPolicy: ctx.foreignPolicy,
    societyPolicy: ctx.societyPolicy,
    economicPolicy: ctx.economicPolicy,
    foreignPolicyMonths: ctx.foreignPolicyMonths,
    societyPolicyMonths: ctx.societyPolicyMonths,
    economicPolicyMonths: ctx.economicPolicyMonths,
    policyCooldown: ctx.policyCooldown,
    defcon: ctx.defcon,
    usaPrestige: ctx.usaPrestige,
    ussrPrestige: ctx.ussrPrestige,
    suezWarActive: ctx.suezWarActive,
    enemyForces: ctx.enemyForces,
    rndProjects: ctx.rndProjects,
    outcome: ctx.outcome,
  });

  nextState = syncAllDynamicFlags(nextState);

  const eventBudgetCap = getBudgetCap(nextState);
  if (nextState.egypt.budget > eventBudgetCap) {
    nextState = {
      ...nextState,
      egypt: { ...nextState.egypt, budget: eventBudgetCap },
    };
  }

  // Record historical event outcome in country news feeds for any updated or changed nation
  const eventDateLabel = `${MONTH_NAMES[state.month - 1] ?? 'Month'} ${state.year}`;
  const eventNewsEntry = `${eventDateLabel} — ${state.activeEvent?.title ?? 'Crisis'}: ${choice.label}`;
  let nextCountryNews = nextState.countryNews ?? {};
  const affectedCountryIds = new Set<string>(
    (eff.countryUpdates ?? []).map((u) => u.countryId)
  );
  for (const cid of Object.keys(nextState.countries)) {
    const beforeC = state.countries[cid];
    const afterC = nextState.countries[cid];
    if (
      beforeC &&
      afterC &&
      (beforeC.bloc !== afterC.bloc ||
        beforeC.government !== afterC.government ||
        beforeC.stability !== afterC.stability ||
        beforeC.relationWithEgypt !== afterC.relationWithEgypt ||
        beforeC.isProtectorate !== afterC.isProtectorate ||
        beforeC.hasDefenseTreaty !== afterC.hasDefenseTreaty ||
        beforeC.hasEconomicTreaty !== afterC.hasEconomicTreaty ||
        getCountryGuerrillas(beforeC).length !== getCountryGuerrillas(afterC).length)
    ) {
      affectedCountryIds.add(cid);
    }
  }
  for (const cid of affectedCountryIds) {
    nextCountryNews = appendCountryNews(nextCountryNews, cid, eventNewsEntry);
  }
  nextState = { ...nextState, countryNews: nextCountryNews };

  // Resolve next active event: explicit chain -> immediate flag follow-ups -> queued events from same turn
  let nextActiveEvent: HistoricalEvent | null = null;
  const triggered = [...nextState.triggeredEventIds];
  const remainingQueue = [...(nextState.eventQueue ?? [])];

  if (!nextState.outcome && eff.triggerNextEventId) {
    const chained = EGYPT_EVENTS.find((e) => e.id === eff.triggerNextEventId);
    if (chained && !triggered.includes(chained.id)) {
      nextActiveEvent = chained;
      triggered.push(chained.id);
    }
  }

  if (!nextState.outcome && !nextActiveEvent) {
    const immediateFollowUpIds: Array<[string, string]> = [
      ['air_focus_won_pending', 'evt_operation_failure'],
      ['air_focus_lost_pending', 'evt_operation_focus'],
      ['fajr_war_pending', 'evt_operation_fajr_usa'],
      ['calm_before_storm_pending', 'evt_calm_before_storm'],
      ['calm_after_storm_pending', 'evt_calm_after_storm'],
      ['fajr_victory_pending', 'evt_fajr_barakah'],
      ['fajr_defeat_pending', 'evt_fajr_nakba'],
      ['barakah_pending', 'evt_six_day_barakah'],
      ['naksa_pending', 'evt_six_day_naksa'],
      ['amer_win_pending', 'evt_amer_standoff_win'],
      ['amer_lose_pending', 'evt_amer_standoff_lose'],
      ['gaza_victory_pending', 'evt_gaza_victory'],
      ['gaza_defeat_pending', 'evt_gaza_defeat'],
      ['suez_peaceful_pending', 'evt_suez_peaceful'],
      ['ussr_volunteers_win_pending', 'evt_ussr_volunteers_win'],
      ['ussr_volunteers_fight_pending', 'evt_ussr_volunteers_fight'],
      ['america_visit_both_win', 'evt_coming_to_america_both_yes'],
      ['america_visit_both_lose', 'evt_coming_to_america_both_no'],
      ['fajr_coup_pending', 'evt_operation_fajr_coup'],
      ['barakah_usa_pending', 'evt_barakah_usa'],
      ['nakba_usa_pending', 'evt_nakba_usa'],
      ['samson_usa_pending', 'evt_samson_usa'],
      ['abu_dhabi_crackdown_pending', 'evt_abu_dhabi_crackdown'],
      ['abu_dhabi_secedes_pending', 'evt_abu_dhabi_secedes'],
    ];

    for (const [flagKey, evtId] of immediateFollowUpIds) {
      if (nextState.flags.includes(flagKey)) {
        const ev = EGYPT_EVENTS.find((e) => e.id === evtId);
        if (ev && !triggered.includes(ev.id) && isEventEligible(ev, nextState)) {
          nextActiveEvent = ev;
          triggered.push(ev.id);
          break;
        }
      }
    }
  }

  while (!nextState.outcome && !nextActiveEvent && remainingQueue.length > 0) {
    const candidate = remainingQueue.shift()!;
    if (isEventEligible(candidate, nextState)) {
      nextActiveEvent = candidate;
      if (candidate.id !== 'evt_oil_investments') {
        triggered.push(candidate.id);
      }
      break;
    }
  }

  return {
    ...nextState,
    triggeredEventIds: triggered,
    activeEvent: nextActiveEvent,
    eventQueue: remainingQueue,
  };
}

function isEventEligible(ev: HistoricalEvent, state: GameState): boolean {
  const isRepeatable = ev.id === 'evt_oil_investments';
  if (!isRepeatable && state.triggeredEventIds.includes(ev.id)) return false;
  if (ev.scenarioIds && !ev.scenarioIds.includes(state.scenarioId)) return false;
  if (ev.triggerTurnOffset !== undefined && state.turn < ev.triggerTurnOffset) return false;

  const currYM = state.year * 12 + state.month;
  if (ev.triggerYear !== undefined && ev.triggerMonth !== undefined) {
    const reqYM = ev.triggerYear * 12 + ev.triggerMonth;
    if (currYM < reqYM) return false;
    if (ev.maxYear === undefined && currYM > reqYM + 2 && !ev.requiresFlags?.length) return false;
  }
  if (ev.maxYear !== undefined) {
    const maxYM = ev.maxYear * 12 + (ev.maxMonth ?? 12);
    if (currYM > maxYM) return false;
  }

  if (ev.requiresFlags && !ev.requiresFlags.every((f) => state.flags.includes(f))) return false;
  if (ev.forbidsFlags && ev.forbidsFlags.some((f) => state.flags.includes(f))) return false;

  if (ev.requiresTraits && !ev.requiresTraits.every((t) => state.egypt.traits.includes(t))) return false;
  if (ev.forbidsTraits && ev.forbidsTraits.some((t) => state.egypt.traits.includes(t))) return false;

  if (ev.minPopularity !== undefined && state.egypt.popularity < ev.minPopularity) return false;
  if (ev.maxPopularity !== undefined && state.egypt.popularity > ev.maxPopularity) return false;
  if (ev.minThirdWorld !== undefined && state.egypt.thirdWorldScore < ev.minThirdWorld) return false;
  if (ev.maxThirdWorld !== undefined && state.egypt.thirdWorldScore > ev.maxThirdWorld) return false;
  if (ev.minMilitary !== undefined && state.egypt.militaryCompetence < ev.minMilitary) return false;
  if (ev.prestigeReq !== undefined && state.egypt.prestige < ev.prestigeReq) return false;
  if (ev.minBudget !== undefined && state.egypt.budget < ev.minBudget) return false;

  if (ev.requiresForeignPolicy && state.foreignPolicy !== ev.requiresForeignPolicy) return false;
  if (ev.forbidsForeignPolicy && state.foreignPolicy === ev.forbidsForeignPolicy) return false;
  if (ev.requiresSocietyPolicy && state.societyPolicy !== ev.requiresSocietyPolicy) return false;
  if (ev.forbidsSocietyPolicy && state.societyPolicy === ev.forbidsSocietyPolicy) return false;
  if (ev.requiresEconomicPolicy && state.economicPolicy !== ev.requiresEconomicPolicy) return false;
  if (ev.forbidsEconomicPolicy && state.economicPolicy === ev.forbidsEconomicPolicy) return false;

  if (ev.minPolicyMonths !== undefined) {
    const m = ev.requiresEconomicPolicy
      ? state.economicPolicyMonths
      : ev.requiresSocietyPolicy
        ? state.societyPolicyMonths
        : state.foreignPolicyMonths;
    if (m < ev.minPolicyMonths) return false;
  }

  if (ev.requiresProtectorates && !ev.requiresProtectorates.every((id) => state.countries[id]?.isProtectorate)) {
    return false;
  }
  if (ev.forbidsProtectorates && ev.forbidsProtectorates.some((id) => state.countries[id]?.isProtectorate)) {
    return false;
  }
  const hasAnyProt = Object.values(state.countries).some((c) => c.isProtectorate);
  if (ev.requiresAnyProtectorate === true && !hasAnyProt) return false;
  if (Array.isArray(ev.requiresAnyProtectorate) && !ev.requiresAnyProtectorate.some((id) => state.countries[id]?.isProtectorate)) {
    return false;
  }
  if ((ev.requiresNoProtectorate || ev.forbidsAnyProtectorate) && hasAnyProt) return false;

  if (
    ev.requiresDefenseTreaties &&
    !ev.requiresDefenseTreaties.every((id) => state.countries[id]?.hasDefenseTreaty)
  ) {
    return false;
  }
  if (
    ev.forbidsDefenseTreaties &&
    ev.forbidsDefenseTreaties.some((id) => state.countries[id]?.hasDefenseTreaty)
  ) {
    return false;
  }
  if (ev.requiresCountryIds && !ev.requiresCountryIds.every((id) => Boolean(state.countries[id]))) {
    return false;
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
  let nextFlags = [...state.flags];
  const nextTimers: Record<string, number> = { ...(state.timers ?? {}) };
  let defcon = state.defcon;
  let usaPrestige = state.usaPrestige;
  let ussrPrestige = state.ussrPrestige;
  const startEgyptPrestige = nextEgypt.prestige;
  const startUsaPrestige = usaPrestige;
  const startUssrPrestige = ussrPrestige;
  const enemyCol: MonthlyActivity[] = [];
  const worldCol: MonthlyActivity[] = [];

  const ensureFlag = (f: string, cond: boolean) => {
    const idx = nextFlags.indexOf(f);
    if (cond && idx === -1) nextFlags.push(f);
    if (!cond && idx !== -1) nextFlags.splice(idx, 1);
  };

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

  // 2. R&D Mega-Projects Progress (with historical speed modifiers)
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
    if (proj.id === 'dubai_socialist_city' && !nextCountries.uae?.isProtectorate) {
      return { ...proj, active: false, unlocked: false };
    }
    if ((proj.id === 'gulf_causeway' || proj.id === 'gulf_causeway_abridged') &&
      (!nextCountries.saudi?.isProtectorate || !nextCountries.qatar?.isProtectorate)) {
      return { ...proj, active: false };
    }
    if ((proj.id === 'al_wahda_bridge' || proj.id === 'jubail_yanbu') && !nextCountries.saudi?.isProtectorate) {
      return { ...proj, active: false };
    }
    if (proj.id === 'sudan_nile_canal' && !nextCountries.sudan?.isProtectorate) {
      return { ...proj, active: false };
    }
    if (!proj.active) return proj;

    let step = 1.45 * pharaonicMult;
    if (proj.id === 'aswan_dam') step *= 1.1;
    if (proj.id === 'arab_nukes') {
      if (nextYear < 1966) step *= 0.6;
      if (nextYear > 1970) step *= 1.3;
      if (state.foreignPolicy === 'aggressive_anti_imperialism') step *= 1.35;
    } else {
      step *= heavyMult;
    }
    if (proj.id === 'gulf_causeway' && nextYear < 1967) step *= 0.65;
    if (proj.id === 'gulf_causeway_abridged' && nextYear < 1982) step *= 0.6;

    const newProg = Math.min(100, Number((proj.progress + step).toFixed(1)));
    const justCompleted = newProg >= 100 && !proj.completed;
    if (justCompleted) {
      nextEgypt.prestige += proj.prestigeReward;
      if (proj.id === 'aswan_dam') {
        ensureFlag('aswan_completed_ready', true);
      } else if (proj.id === 'arab_nukes') {
        nextEgypt.traits = Array.from(new Set([...nextEgypt.traits, 'egyptian_nukes']));
        ensureFlag('egyptian_nukes_ready', true);
        worldCol.push({
          id: `nukes-done-${nextTurn}`,
          column: 'world',
          actorFlag: '🇪🇬',
          text: 'UAR: Inshas Atomic Deterrent completed! (+350 Prestige)',
        });
      } else if (proj.id === 'qattara_canal') {
        ensureFlag('qattara_completed_ready', true);
      } else if (proj.id === 'dubai_socialist_city') {
        ensureFlag('dubai_completed_ready', true);
      } else if (proj.id === 'gulf_causeway') {
        ensureFlag('gulf_causeway_completed_ready', true);
      } else if (proj.id === 'gulf_causeway_abridged') {
        ensureFlag('gulf_abridged_completed_ready', true);
      } else if (proj.id === 'al_wahda_bridge') {
        // 95% chance bombed in the Straits of Tiran vs completed!
        if (!nextFlags.includes('tiran_bridge_attacked_done') && Math.random() <= 0.95) {
          ensureFlag('tiran_bridge_attacked_pending', true);
        } else {
          ensureFlag('tiran_bridge_completed_ready', true);
        }
      } else if (proj.id === 'jubail_yanbu') {
        ensureFlag('jubail_yanbu_completed_ready', true);
      } else if (proj.id === 'sudan_nile_canal') {
        if (Math.random() <= 0.15) {
          ensureFlag('nile_canal_doom_ready', true);
        } else {
          ensureFlag('nile_canal_done_ready', true);
        }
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
    return {
      ...proj,
      progress: newProg,
      active: justCompleted ? false : proj.active,
      completed: justCompleted || proj.completed,
    };
  });

  // 3. Timers & Ongoing Mega-Projects / Narrative Milestones
  if (nextTimers.pro_american_locked_until && nextTimers.pro_american_locked_until > 0) {
    nextTimers.pro_american_locked_until -= 1;
  }
  if (nextTimers.pro_soviet_locked_until && nextTimers.pro_soviet_locked_until > 0) {
    nextTimers.pro_soviet_locked_until -= 1;
  }

  // Instrumentality USSR prestige drain (+10 prestige/turn to USSR)
  if (nextFlags.includes('instrumentality_ussr')) {
    ussrPrestige += 10;
  }

  // Qattara nuke excavation timer
  if (nextFlags.includes('qattara_nuke_excavation_active') && !nextFlags.includes('qattara_completed_done')) {
    nextTimers.qattara_nuke = (nextTimers.qattara_nuke ?? 24) - 1;
    if (nextTimers.qattara_nuke <= 0) {
      ensureFlag('qattara_nuke_excavation_active', false);
      if (Math.random() <= 0.8 && !nextFlags.includes('qattara_fallout_delayed')) {
        ensureFlag('qattara_fallout_delayed', true);
        ensureFlag('qattara_nuke_delay_active', true);
        nextTimers.qattara_delay = 12;
        enemyCol.push({
          id: `qat-fallout-${nextTurn}`,
          column: 'enemy',
          actorFlag: '☢️',
          actionTag: 'FALLOUT',
          text: 'Qattara Project: Radioactive fallout forces 12-month decontamination delay!',
        });
      } else {
        ensureFlag('qattara_completed_ready', true);
      }
    }
  }
  if (nextFlags.includes('qattara_nuke_delay_active')) {
    nextTimers.qattara_delay = (nextTimers.qattara_delay ?? 12) - 1;
    if (nextTimers.qattara_delay <= 0) {
      ensureFlag('qattara_nuke_delay_active', false);
      ensureFlag('qattara_completed_ready', true);
    }
  }

  // GMMRP, Libya Desalination, Nasr City, Thawra City/Dam, Haditha Dam, Algeria Ind, Green Dam, Arabian Canal
  if (nextFlags.includes('gmmrp_active') && !nextFlags.includes('gmmrp_disaster')) {
    nextTimers.gmmrp_elapsed = (nextTimers.gmmrp_elapsed ?? 0) + 1;
    if (nextTimers.gmmrp_elapsed === 60 && nextCountries.libya) {
      nextCountries.libya = {
        ...nextCountries.libya,
        wealth: upgradeWealth(nextCountries.libya.wealth, 1),
        neglect: Math.max(0, nextCountries.libya.neglect - 15),
      };
      worldCol.push({
        id: `gmmrp-5y-${nextTurn}`,
        column: 'world',
        actorFlag: '🇱🇾',
        text: 'Libya: Great Man-Made River Phase I pumping water into Tripoli (+Wealth)',
      });
    }
  }
  if (nextFlags.includes('libya_desalination_active')) {
    nextTimers.desal_elapsed = (nextTimers.desal_elapsed ?? 0) + 1;
    if (nextTimers.desal_elapsed % 12 === 0 && nextTimers.desal_elapsed <= 60 && nextCountries.libya) {
      nextCountries.libya = {
        ...nextCountries.libya,
        stability: clamp(nextCountries.libya.stability + 1, 1, 10),
        neglect: Math.max(0, nextCountries.libya.neglect - 5),
      };
      nextEgypt.development = clamp(nextEgypt.development + 15, 0, 300);
    }
  }
  if (nextFlags.includes('mecca_renovation_active') && !nextFlags.includes('mecca_renovation_done')) {
    nextTimers.mecca_elapsed = (nextTimers.mecca_elapsed ?? 0) + 1;
    if (nextTimers.mecca_elapsed % 24 === 0 && nextCountries.saudi) {
      nextEgypt.baseIncome += 2;
      nextEgypt.prestige += 30;
      nextCountries.saudi = { ...nextCountries.saudi, neglect: Math.max(0, nextCountries.saudi.neglect - 10) };
      if (nextTimers.mecca_elapsed >= 120) ensureFlag('mecca_renovation_done', true);
    }
  }
  if (nextFlags.includes('thawra_city_active') && !nextFlags.includes('thawra_city_done')) {
    nextTimers.thawra_city = (nextTimers.thawra_city ?? 0) + 1;
    if (nextTimers.thawra_city >= 24 && nextCountries.iraq) {
      ensureFlag('thawra_city_done', true);
      nextCountries.iraq = { ...nextCountries.iraq, stability: clamp(nextCountries.iraq.stability + 2, 1, 10), neglect: Math.max(0, nextCountries.iraq.neglect - 20) };
      nextEgypt.prestige += 100;
    }
  }
  if (nextFlags.includes('nasr_city_active') && !nextFlags.includes('nasr_city_done')) {
    nextTimers.nasr_city_elapsed = (nextTimers.nasr_city_elapsed ?? 0) + 1;
    if (nextTimers.nasr_city_elapsed >= 120) {
      ensureFlag('nasr_city_done', true);
      nextEgypt.development = clamp(nextEgypt.development + 30, 0, 300);
      nextEgypt.prestige += 200;
    }
  }
  if (nextFlags.includes('thawra_dam_active') && !nextFlags.includes('thawra_dam_done')) {
    nextTimers.thawra_dam = (nextTimers.thawra_dam ?? 0) + 1;
    if (nextTimers.thawra_dam >= 60 && nextCountries.syria) {
      ensureFlag('thawra_dam_done', true);
      nextCountries.syria = { ...nextCountries.syria, wealth: upgradeWealth(nextCountries.syria.wealth, 1), stability: clamp(nextCountries.syria.stability + 2, 1, 10), neglect: Math.max(0, nextCountries.syria.neglect - 25) };
      nextEgypt.prestige += 150;
    }
  }
  if (nextFlags.includes('haditha_dam_active') && !nextFlags.includes('haditha_dam_done')) {
    nextTimers.haditha_dam = (nextTimers.haditha_dam ?? 0) + 1;
    if (nextTimers.haditha_dam >= 60 && nextCountries.iraq) {
      ensureFlag('haditha_dam_done', true);
      nextCountries.iraq = { ...nextCountries.iraq, wealth: upgradeWealth(nextCountries.iraq.wealth, 1), stability: clamp(nextCountries.iraq.stability + 2, 1, 10), neglect: Math.max(0, nextCountries.iraq.neglect - 25) };
      nextEgypt.prestige += 150;
    }
  }
  if (nextFlags.includes('algeria_ind_active') && !nextFlags.includes('algeria_ind_done')) {
    nextTimers.algeria_ind = (nextTimers.algeria_ind ?? 0) + 1;
    if (nextTimers.algeria_ind % 12 === 0 && nextCountries.algeria) {
      nextCountries.algeria = { ...nextCountries.algeria, neglect: Math.max(0, nextCountries.algeria.neglect - 5) };
      if (nextTimers.algeria_ind >= 72) {
        ensureFlag('algeria_ind_done', true);
        nextCountries.algeria = { ...nextCountries.algeria, wealth: upgradeWealth(nextCountries.algeria.wealth, 1), stability: clamp(nextCountries.algeria.stability + 2, 1, 10) };
        nextEgypt.prestige += 150;
      }
    }
  }
  if (nextFlags.includes('green_dam_active') && !nextFlags.includes('green_dam_done')) {
    nextTimers.green_dam = (nextTimers.green_dam ?? 0) + 1;
    if (nextTimers.green_dam >= 60 && nextCountries.algeria) {
      ensureFlag('green_dam_done', true);
      nextCountries.algeria = { ...nextCountries.algeria, stability: clamp(nextCountries.algeria.stability + 2, 1, 10), neglect: Math.max(0, nextCountries.algeria.neglect - 20) };
      nextEgypt.prestige += 120;
    }
  }
  if (nextFlags.includes('arabian_canal_active') && !nextFlags.includes('arabian_canal_done')) {
    nextTimers.arabian_canal_elapsed = (nextTimers.arabian_canal_elapsed ?? 0) + 1;
    if (nextTimers.arabian_canal_elapsed >= 60) {
      ensureFlag('arabian_canal_done_ready', true);
    }
  }

  // Nasser Deterioration / Policy Death v8 timers & USA 1967 wait timer
  if (nextFlags.includes('infitah_doom_done')) {
    nextTimers.infitah_nasser_doom_timer = (nextTimers.infitah_nasser_doom_timer ?? 0) + 1;
    if (nextTimers.infitah_nasser_doom_timer >= 24 && !nextFlags.includes('nasser_passed')) {
      ensureFlag('nasser_death_v8_ready', true);
    }
  }
  if (nextFlags.includes('blood_on_the_nile_done')) {
    nextTimers.blood_on_nile_timer = (nextTimers.blood_on_nile_timer ?? 0) + 1;
    if (nextTimers.blood_on_nile_timer >= 12 && !nextFlags.includes('nasser_passed')) {
      ensureFlag('nasser_death_v8_ready', true);
    }
  }
  if (nextFlags.includes('nakba_usa_month2_wait')) {
    nextTimers.nakba_usa_wait = (nextTimers.nakba_usa_wait ?? 0) + 1;
    if (nextTimers.nakba_usa_wait >= 2) {
      ensureFlag('nakba_usa_month2_wait', false);
      const recoverProb = clamp(0.25 + (nextEgypt.militaryCompetence - 3) * 0.08, 0.15, 0.8);
      ensureFlag(Math.random() <= recoverProb ? 'barakah_usa_2_pending' : 'naksa_usa_pending', true);
    }
  }

  // Hamas monthly strength growth (Stages IV & V)
  if (
    nextFlags.includes('hamas_founded') &&
    (nextFlags.includes('islamist_stage_4') || nextFlags.includes('islamist_stage_5')) &&
    nextCountries.israel
  ) {
    const list = getCountryGuerrillas(nextCountries.israel).map((g) =>
      g.id === 'hamas' ? { ...g, strength: Math.min(g.maxStrength, g.strength + 1) } : g
    );
    nextCountries.israel = syncCountryGuerrillas(nextCountries.israel, list);
  }

  // 4. Economic Development Tick & Policy Flavor Telexes
  if (state.economicPolicy === 'land_redistribution' && nextTurn % 3 === 0) {
    nextEgypt.development = clamp(nextEgypt.development + 1, 0, 300);
  } else if (state.economicPolicy === 'heavy_industry') {
    nextEgypt.development = clamp(
      nextEgypt.development + (state.foreignPolicy === 'pro_soviet' ? 1.5 : 1),
      0,
      300
    );
    if (Math.random() < 0.25) {
      const h = TELEX_POOLS.policyFlavor.heavyInd[Math.floor(Math.random() * TELEX_POOLS.policyFlavor.heavyInd.length)];
      nextEgypt.prestige += h.prestige;
      if (h.key === 'industrializationsuccess') nextEgypt.development = clamp(nextEgypt.development + 20, 0, 300);
      worldCol.push({ id: `hi-${nextTurn}`, column: 'world', actorFlag: '🇪🇬', text: `Egypt${h.textSuffix}` });
    }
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
  } else if (state.economicPolicy === 'extractive_economy') {
    nextTimers.extractive_months = (nextTimers.extractive_months ?? 0) + 1;
    // Oil discovery milestones (Qatar 4yr / Oman 8yr / Egypt 10yr / Syria 12yr / Sudan 14yr)
    if (nextTimers.extractive_months === 48 && nextCountries.qatar) {
      nextCountries.qatar = { ...nextCountries.qatar, isOilProducer: true };
    } else if (nextTimers.extractive_months === 96 && nextCountries.oman) {
      nextCountries.oman = { ...nextCountries.oman, isOilProducer: true };
    } else if (nextTimers.extractive_months === 120) {
      nextEgypt.oilIncome += 5;
    } else if (nextTimers.extractive_months === 144 && nextCountries.syria) {
      nextCountries.syria = { ...nextCountries.syria, isOilProducer: true };
    } else if (nextTimers.extractive_months === 168 && nextCountries.sudan) {
      nextCountries.sudan = { ...nextCountries.sudan, isOilProducer: true };
    }
  }

  // Sudan Arab Breadbasket monthly harvest/refinery events
  if (nextFlags.includes('arab_breadbasket_active') && nextCountries.sudan?.isProtectorate && Math.random() < 0.4) {
    const sb = TELEX_POOLS.sudanBreadbasket[Math.floor(Math.random() * TELEX_POOLS.sudanBreadbasket.length)];
    nextEgypt.budget += sb.budget;
    nextEgypt.prestige += sb.prestige;
    nextEgypt.development = clamp(nextEgypt.development + sb.dev, 0, 300);
    worldCol.push({ id: `sb-${nextTurn}`, column: 'world', actorFlag: sb.flag, text: sb.text });
  }

  // 5. Yearly January Ticks (Popularity decay, Third World score, Policy impacts, Extractive Oil Investments)
  if (nextMonth === 1) {
    let popDelta = -2;
    if (nextEgypt.traits.includes('suez_occupied')) popDelta -= 5;
    if (nextEgypt.traits.includes('sinai_occupied')) popDelta -= 3;
    if (state.societyPolicy === 'militarized_society') popDelta -= 1;
    if (state.societyPolicy === 'garden_of_socialism') popDelta += 3;
    if (state.societyPolicy === 'islamist_concessions') {
      if (nextFlags.includes('islamist_stage_5')) popDelta -= 8;
      else if (nextFlags.includes('islamist_stage_4') || nextFlags.includes('islamist_stage_3')) popDelta -= 4;
      else popDelta -= 2;
    }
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
    if (state.societyPolicy === 'islamist_concessions') {
      if (nextFlags.includes('islamist_stage_5')) nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 5);
      else if (nextFlags.includes('islamist_stage_4')) nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 4);
      else if (nextFlags.includes('islamist_stage_3')) nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 2);
    } else if (nextEgypt.popularity >= 75 && nextEgypt.ikhwanStrength > 0) {
      nextEgypt.ikhwanStrength = Math.max(0, nextEgypt.ikhwanStrength - 1);
    } else if (nextEgypt.popularity < 45) {
      nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 1);
    }
    if (state.societyPolicy === 'dying_dream') {
      nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 3);
    }
    if (state.economicPolicy === 'economic_stagnation') {
      nextEgypt.ikhwanStrength = Math.min(20, nextEgypt.ikhwanStrength + 5);
    }

    if (state.economicPolicy === 'extractive_economy' && nextFlags.includes('extractive_economy_unlocked')) {
      ensureFlag('extractive_january_due', true);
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

  // Six-Day War: Syria lead-up
  const syria = nextCountries.syria;
  const syriaIndependent = !!syria && !syria.isProtectorate;
  ensureFlag('syria_independent_no_defense', syriaIndependent && !syria.hasDefenseTreaty);
  if (syriaIndependent && syria.hasDefenseTreaty) ensureFlag('syria_defense_pact', true);

  // Six-Day War: June 1967 opening
  if (
    nextFlags.includes('june_1967_war_inevitable') &&
    nextYear * 12 + nextMonth >= 1967 * 12 + 6 &&
    !['june_air_battle_done', 'air_focus_won_pending', 'air_focus_lost_pending',
      'barakah_pending', 'naksa_pending', 'barakah_occurred', 'naksa_occurred']
      .some((f) => nextFlags.includes(f))
  ) {
    const amer = nextFlags.includes('amer_eliminated');
    const mil = nextEgypt.militaryCompetence;
    if (nextFlags.includes('iaf_air_supremacy')) {
      // Fajr already failed: go straight to the land war
      const p = clamp(0.2 + (mil - 3) * 0.1 + (amer ? 0.15 : 0), 0.1, 0.9);
      ensureFlag(Math.random() <= p ? 'barakah_pending' : 'naksa_pending', true);
      ensureFlag('june_air_battle_done', true);
    } else {
      const p = clamp(0.15 + (mil - 4) * 0.1 + (amer ? 0.2 : 0), 0.1, 0.8);
      ensureFlag(Math.random() <= p ? 'air_focus_won_pending' : 'air_focus_lost_pending', true);
    }
  }

  // 6. UAR Provincial Neglect & Cherished Ticks
  const protectorates = Object.values(nextCountries).filter((c) => c.isProtectorate);
  ensureFlag('uar_3_protectorates', protectorates.length >= 3);
  if (protectorates.length >= 3) {
    // Track regional protectorate timers
    if (nextCountries.iraq?.isProtectorate) nextTimers.iraq_prot = (nextTimers.iraq_prot ?? 0) + 1;
    if (nextCountries.saudi?.isProtectorate) nextTimers.saudi_prot = (nextTimers.saudi_prot ?? 0) + 1;
    if (nextCountries.libya?.isProtectorate || nextCountries.algeria?.isProtectorate) {
      nextTimers.maghreb_prot = (nextTimers.maghreb_prot ?? 0) + 1;
    }

    for (const p of protectorates) {
      const stabMod = p.stability <= 3 ? 3 : p.stability <= 5 ? 1 : p.stability >= 8 ? -1 : 0;
      const wealthMod = p.wealth === 'Third World' ? 2 : p.wealth === 'Developing' ? 1 : p.wealth === 'Wealthy' ? -1 : 0;
      const popMod = nextEgypt.popularity >= 75 ? -1 : nextEgypt.popularity <= 25 ? 1 : 0;
      const stagMod = state.economicPolicy === 'economic_stagnation' ? 2 : 0;
      const newNeglect = clamp(p.neglect + 1 + stabMod + wealthMod + popMod + stagMod, 0, 100);
      nextCountries[p.id] = { ...nextCountries[p.id], neglect: newNeglect };

      if (newNeglect >= 75 && Math.random() < 0.35) {
        if (newNeglect >= 95 && getCountryGuerrillas(p).length === 0) {
          let revoltName = `Liberation Front of ${p.name}`;
          let revoltText = TELEX_POOLS.neglect.revoltSeparatist;
          if (p.id === 'iraq' && Math.random() < 0.5) {
            revoltName = 'Kurdish Peshmerga';
            revoltText = TELEX_POOLS.neglect.revoltKurds;
          } else if (p.id === 'sudan' && Math.random() < 0.5) {
            revoltName = 'Anyanya Insurgents';
            revoltText = TELEX_POOLS.neglect.revoltSouthSudan;
          } else if ((p.id === 'algeria' || p.id === 'morocco') && Math.random() < 0.45) {
            revoltName = 'Kabyle / Berber Front';
            revoltText = TELEX_POOLS.neglect.revoltBerbers;
          } else if (p.id === 'lebanon' && Math.random() < 0.5) {
            revoltName = 'Maronite Kataeb Militia';
            revoltText = TELEX_POOLS.neglect.revoltMaronites;
          } else if ((p.id === 'saudi' || p.id === 'libya' || p.id === 'north_yemen') && Math.random() < 0.4) {
            revoltName = `Tribal Opposition of ${p.name}`;
            revoltText = TELEX_POOLS.neglect.revoltTribal;
          }
          const sepGuerrilla: GuerrillaGroup = {
            id: `${p.id}_sep_${nextTurn}`,
            name: revoltName,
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
            { ...nextCountries[p.id], neglect: 55 },
            [sepGuerrilla]
          );
          nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 25);
          enemyCol.push({
            id: `sep-${p.id}-${nextTurn}`,
            column: 'enemy',
            actorFlag: p.flag,
            actionTag: 'REVOLT',
            text: `${p.name}${revoltText}`,
          });
        } else if (newNeglect >= 90) {
          const n90 = TELEX_POOLS.neglect.over90[Math.floor(Math.random() * TELEX_POOLS.neglect.over90.length)];
          if (n90.key === 'neglected5') nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 10);
          if (n90.key === 'neglected6') nextEgypt.budget -= 5;
          if (n90.key === 'neglected14') nextEgypt.development = Math.max(0, nextEgypt.development - 10);
          enemyCol.push({ id: `neg90-${p.id}-${nextTurn}`, column: 'enemy', actorFlag: p.flag, actionTag: 'NEGLECT', text: `${p.name}${n90.textSuffix}` });
        } else if (newNeglect >= 80) {
          const n80 = TELEX_POOLS.neglect.over80[Math.floor(Math.random() * TELEX_POOLS.neglect.over80.length)];
          if (n80.key === 'neglected1') nextCountries[p.id].stability = clamp(nextCountries[p.id].stability - 1, 1, 10);
          if (n80.key === 'neglected3') nextEgypt.development = Math.max(0, nextEgypt.development - 5);
          enemyCol.push({ id: `neg80-${p.id}-${nextTurn}`, column: 'enemy', actorFlag: p.flag, actionTag: 'NEGLECT', text: `${p.name}${n80.textSuffix}` });
        } else {
          const n75 = TELEX_POOLS.neglect.over75[Math.floor(Math.random() * TELEX_POOLS.neglect.over75.length)];
          if (n75.key === 'neglected2') nextEgypt.popularity = clamp(nextEgypt.popularity - 1, 0, 100);
          if (n75.key === 'neglected4') nextEgypt.prestige = Math.max(0, nextEgypt.prestige - 5);
          enemyCol.push({ id: `neg75-${p.id}-${nextTurn}`, column: 'enemy', actorFlag: p.flag, actionTag: 'NEGLECT', text: `${p.name}${n75.textSuffix}` });
        }
      } else if (newNeglect <= 25 && Math.random() < 0.25) {
        if (newNeglect === 0) {
          const c0 = TELEX_POOLS.cherished.at0[Math.floor(Math.random() * TELEX_POOLS.cherished.at0.length)];
          if (c0.key === 'cherished4') nextCountries[p.id].stability = clamp(nextCountries[p.id].stability + 2, 1, 10);
          worldCol.push({ id: `ch0-${p.id}-${nextTurn}`, column: 'world', actorFlag: p.flag, text: `${p.name}${c0.textSuffix}` });
        } else if (newNeglect <= 10) {
          const c10 = TELEX_POOLS.cherished.below10[Math.floor(Math.random() * TELEX_POOLS.cherished.below10.length)];
          if (c10.key === 'cherished1') nextCountries[p.id].stability = clamp(nextCountries[p.id].stability + 1, 1, 10);
          worldCol.push({ id: `ch10-${p.id}-${nextTurn}`, column: 'world', actorFlag: p.flag, text: `${p.name}${c10.textSuffix}` });
        } else {
          const c25 = TELEX_POOLS.cherished.below25[Math.floor(Math.random() * TELEX_POOLS.cherished.below25.length)];
          if (c25.key === 'cherished2') nextEgypt.popularity = clamp(nextEgypt.popularity + 1, 0, 100);
          if (c25.key === 'cherished3') nextEgypt.prestige += 5;
          worldCol.push({ id: `ch25-${p.id}-${nextTurn}`, column: 'world', actorFlag: p.flag, text: `${p.name}${c25.textSuffix}` });
        }
      }
    }
  }

  // 7. Suez War Ticks
  let suezWarActive = state.suezWarActive;
  let enemyForces = state.enemyForces;
  if (suezWarActive) {
    const egyptRoll =
      Math.random() + (nextFlags.includes('prc_volunteers_active') ? 0.15 : 0) + nextEgypt.militaryCompetence * 0.04;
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
      ensureFlag('suez_military_victory_ready', true);
      suezWarActive = false;
    }
  }

  // 8. Superpower Cold War AI & Regional Telexes
  const aiTargets = Object.values(nextCountries).filter(
    (c) => c.id !== 'usa' && c.id !== 'ussr' && c.id !== 'egypt'
  );
  const pickA = aiTargets[Math.floor(Math.random() * aiTargets.length)];
  const pickB = aiTargets[Math.floor(Math.random() * aiTargets.length)];
  if (pickA) {
    const isUsa = Math.random() > 0.48;
    const spId = isUsa ? 'usa' : 'ussr';
    const spFlag = isUsa ? '🇺🇸' : '🇷🇺';
    const spName = isUsa ? 'USA' : 'USSR';
    if (isUsa) usaPrestige += applySpherePrestige(4, isInUSASphere(pickA));
    else ussrPrestige += applySpherePrestige(4, isInUSSRSphere(pickA));
    enemyCol.push({
      id: `sp-${nextTurn}-1`,
      column: 'enemy',
      actorFlag: spFlag,
      actorCountryId: spId,
      targetFlag: pickA.flag,
      targetCountryId: pickA.id,
      targetFlagVariant: pickA.flagVariant,
      actionTag: Math.random() > 0.5 ? 'AID' : 'INFLUENCE',
      costTag: '$5',
      text: `${spName} dispatches advisors & credit to ${pickA.name}`,
    });
  }
  if (pickB) {
    const isUsaB = Math.random() > 0.5;
    enemyCol.push({
      id: `sp-${nextTurn}-2`,
      column: 'enemy',
      actorFlag: isUsaB ? '🇺🇸' : '🇷🇺',
      actorCountryId: isUsaB ? 'usa' : 'ussr',
      targetFlag: pickB.flag,
      targetCountryId: pickB.id,
      targetFlagVariant: pickB.flagVariant,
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

  // 9. Update Dynamic Condition Flags
  ensureFlag('is_month_july', nextMonth === 7);
  ensureFlag('saudi_is_monarchy', nextCountries.saudi?.government === 'Monarchy');
  ensureFlag('libya_is_monarchy', nextCountries.libya?.government === 'Monarchy');
  ensureFlag('uae_chaotic_stability', Boolean(nextCountries.uae?.isProtectorate && nextCountries.uae.stability <= 3));
  ensureFlag('iran_relations_very_bad', (nextCountries.iran?.relationWithEgypt ?? 0) <= -50);
  ensureFlag('iraq_6mo_in_uar', (nextTimers.iraq_prot ?? 0) >= 6);
  ensureFlag('saudi_1yr_in_uar', (nextTimers.saudi_prot ?? 0) >= 12);
  ensureFlag('maghreb_sahel_1yr_in_uar', (nextTimers.maghreb_prot ?? 0) >= 12);
  if (nextYear > 1968 || (nextYear === 1968 && nextMonth >= 8)) {
    ensureFlag('prague_spring_occurred', true);
  }
  const hasArabicColony = ['algeria', 'tunisia', 'morocco', 'south_yemen', 'oman', 'qatar', 'uae', 'kuwait', 'mauritania']
    .some((id) => nextCountries[id]?.government === 'Colony');
  ensureFlag('arabic_colonies_gone', !hasArabicColony);
  if (state.societyPolicy === 'garden_of_socialism' && protectorates.length >= 2) {
    ensureFlag('overgrown_garden_eligible', true);
  }
  if (state.foreignPolicy === 'pro_american' && state.turn >= 6 && (nextCountries.usa?.relationWithEgypt ?? 0) >= 0) {
    ensureFlag('shuttle_diplomacy_eligible', true);
  }
  if (nextEgypt.popularity <= 0 && !nextFlags.includes('nasser_passed')) {
    ensureFlag('zero_popularity_coup', true);
  }

  const protectorateNewsTagged = [...enemyCol, ...worldCol].map((item) => {
    if (item.actorCountryId || item.targetCountryId) return item;
    if (
      item.id.startsWith('sep-') ||
      item.id.startsWith('neg') ||
      item.id.startsWith('ch')
    ) {
      const idParts = item.id.split('-');
      const pid = idParts.slice(1, -1).join('-');
      if (nextCountries[pid]) return { ...item, actorCountryId: pid };
    }
    if (
      item.id.startsWith('yr-') ||
      item.id.startsWith('suez-') ||
      item.id.startsWith('pop-') ||
      item.id.startsWith('ikh-')
    ) {
      return { ...item, actorCountryId: 'egypt' };
    }
    return item;
  });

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
    timers: nextTimers,
    foreignPolicyMonths: state.foreignPolicyMonths + 1,
    societyPolicyMonths: state.societyPolicyMonths + 1,
    economicPolicyMonths: state.economicPolicyMonths + 1,
    policyCooldown: Math.max(0, state.policyCooldown - 1),
    rndProjects,
    speakUsedThisTurn: false,
    suezWarActive,
    enemyForces,
    monthlyReport: protectorateNewsTagged,
    tickerItems: worldCol.slice(0, 3),
  };

  nextState = syncAllDynamicFlags(checkSphereMilestones(nextState));

  const monthBudgetCap = getBudgetCap(nextState);
  if (nextState.egypt.budget > monthBudgetCap) {
    const absorbed = nextState.egypt.budget - monthBudgetCap;
    const inflItem: MonthlyActivity = {
      id: `infl-${nextTurn}`,
      column: 'world',
      actorFlag: '🇪🇬',
      actorCountryId: 'egypt',
      actorFlagVariant: nextState.egypt.flagVariant,
      text: `Inflation absorbs $${absorbed} in reserves above Egypt’s $${monthBudgetCap} treasury ceiling`,
    };
    nextState = {
      ...nextState,
      egypt: { ...nextState.egypt, budget: monthBudgetCap },
      monthlyReport: [inflItem, ...nextState.monthlyReport],
      tickerItems: [inflItem, ...nextState.tickerItems].slice(0, 3),
    };
  }

  const nextDateLabel = `${MONTH_NAMES[nextMonth - 1] ?? 'Month'} ${nextYear}`;
  nextState = {
    ...nextState,
    countryNews: logMonthlyActivitiesToNews(
      state.countryNews,
      nextState.monthlyReport,
      nextState.countries,
      nextDateLabel
    ),
  };

  // 10. Collect All Eligible Historical Events into Event Queue
  const eligibleEvents = EGYPT_EVENTS.filter((ev) => isEventEligible(ev, nextState));
  if (eligibleEvents.length > 0) {
    const [first, ...rest] = eligibleEvents;
    const triggered =
      first.id === 'evt_oil_investments'
        ? nextState.triggeredEventIds
        : [...nextState.triggeredEventIds, first.id];
    nextState = {
      ...nextState,
      activeEvent: first,
      eventQueue: [...(nextState.eventQueue ?? []), ...rest],
      triggeredEventIds: triggered,
    };
  }

  // 11. End of Scenario Date check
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
