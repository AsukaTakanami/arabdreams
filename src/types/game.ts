export type Superpower = 'USA' | 'USSR';

export type BlocStatus =
  | 'USA_BLOC'
  | 'USA_SPHERE'
  | 'USSR_BLOC'
  | 'USSR_SPHERE'
  | 'NON_ALIGNED'
  | 'PLAYER';

export type DifficultyLevel = 'TUTORIAL' | 'NORMAL' | 'DIFFICULT' | 'HARDCORE' | 'GULAG';

export type RegionId = 'europe' | 'americas' | 'mideast' | 'asia' | 'africa';

export type GovernmentType =
  | 'Democracy'
  | 'Republic'
  | 'Dictatorship'
  | 'Monarchy'
  | 'PeoplesRepublic'
  | 'IslamicState'
  | 'Colony';

export type WealthLevel = 'Third World' | 'Developing' | 'Average' | 'Wealthy';

export type ForeignPolicyId =
  | 'non_interference'
  | 'positive_neutralism'
  | 'aggressive_anti_imperialism'
  | 'pan_arabism'
  | 'pan_africanism'
  | 'pro_soviet'
  | 'pro_american';

export type SocietyPolicyId =
  | 'militarized_society'
  | 'popular_mobilization'
  | 'garden_of_socialism'
  | 'pharaonic_projects'
  | 'islamist_concessions'
  | 'military_deep_state'
  | 'dying_dream';

export type EconomicPolicyId =
  | 'land_redistribution'
  | 'heavy_industry'
  | 'light_industry'
  | 'infitah'
  | 'extractive_economy'
  | 'economic_stagnation';

export interface PolicyDefinition<T extends string = string> {
  id: T;
  track: 'foreign' | 'society' | 'economic';
  title: string;
  description: string;
  effectsSummary: string[];
  monthlyCostDelta: number;
  baseSwitchCost: number;
  removalCooldownMonths: number;
}

export interface GuerrillaGroup {
  id?: string;
  name: string;
  flag?: string;
  flagVariant?: string;
  strength: number;
  maxStrength: number;
  alignment:
    | 'Nasserist'
    | 'Pan-Africanist'
    | 'Islamist'
    | 'Marxist'
    | 'Separatist'
    | 'Royalist'
    | 'Anti-Colonial';
  relationWithEgypt?: number;
  relationWithUSA?: number;
  relationWithUSSR?: number;
  coalitionWith?: string;
  traits?: string[];
}

export interface ActionReport {
  category: string;
  targetName: string;
  lines: string[];
  warningCountries?: string[];
  budgetLeft: number;
  before: {
    relationsWithTargetLabel: string;
    relationsWithTargetColor: string;
    prestige: number;
    guerrillaStrength?: number;
  };
  after: {
    relationsWithTargetLabel: string;
    relationsWithTargetColor: string;
    prestige: number;
    guerrillaStrength?: number;
  };
}

export interface WorldCountry {
  id: string;
  name: string;
  flag: string;
  flagVariant?: string;
  region: RegionId;
  x: number;
  y: number;
  path: string;
  bloc: BlocStatus;
  government: GovernmentType;
  colonialMaster?: string;
  economy?: 'Market Economy' | 'Mixed Economy' | 'Planned Economy' | 'Agrarian';
  wealth: WealthLevel;
  /** 1 to 10 */
  stability: number;
  /** -100 to +100 */
  relationWithEgypt: number;
  /** -100 to +100 */
  relationWithUSA?: number;
  /** -100 to +100 */
  relationWithUSSR?: number;
  armedForces?: number;
  maxArmedForces?: number;
  traits?: string[];
  prestigeValue: number;
  isArab?: boolean;
  isAfrican?: boolean;
  isOilProducer?: boolean;
  inEgyptSphere?: boolean;
  inUSASphere?: boolean;
  inUSSRSphere?: boolean;
  isProtectorate?: boolean;
  hasDefenseTreaty?: boolean;
  hasEconomicTreaty?: boolean;
  opposition?: 'EGYPT' | 'USA' | 'USSR' | null;
  contestation?: 'Nasserism' | 'Pan-Africanism' | 'Islamic Socialism' | 'Radical Islam' | 'Baathism' | null;
  guerrilla?: GuerrillaGroup | null;
  guerrillas?: GuerrillaGroup[];
  /** 0 to 100 for UAR protectorates */
  neglect: number;
  hasAlert?: boolean;
  alertNote?: string;
  summary: string;
}

export interface EgyptStats {
  nationName: string;
  leaderName: string;
  flagVariant?: string;
  budget: number;
  baseIncome: number;
  suezIncome: number;
  oilIncome: number;
  arabAidIncome: number;
  agriSpendings: number;
  industrySpendings: number;
  armsSpendings: number;
  socialSpendings: number;
  corruption: number;
  imports: number;
  prestige: number;
  /** 0 to 100 — Game Over if 0 while Nasser rules */
  popularity: number;
  /** -10 to +10 — <= -6 or >= 8 grants +$5/turn */
  thirdWorldScore: number;
  /** 0 to 20 */
  ikhwanStrength: number;
  /** 1 to 10 */
  militaryCompetence: number;
  /** 0 to 300 */
  development: number;
  /** 1 to 10 */
  stability: number;
  traits: string[];
}

export interface RnDProject {
  id: string;
  title: string;
  description: string;
  progress: number; // 0..100
  monthlyCost: number;
  active: boolean;
  unlocked: boolean;
  completed: boolean;
  prestigeReward: number;
}

export interface EventChoice {
  id: string;
  label: string;
  cost?: number;
  prestigeReq?: number;
  /** Optional dynamic visibility conditions evaluated against GameState */
  requiresFlags?: string[];
  forbidsFlags?: string[];
  minPopularity?: number;
  maxPopularity?: number;
  minThirdWorld?: number;
  maxThirdWorld?: number;
  minMilitary?: number;
  requiresForeignPolicy?: ForeignPolicyId;
  forbidsForeignPolicy?: ForeignPolicyId;
  requiresSocietyPolicy?: SocietyPolicyId;
  forbidsSocietyPolicy?: SocietyPolicyId;
  requiresEconomicPolicy?: EconomicPolicyId;
  forbidsEconomicPolicy?: EconomicPolicyId;
  requiresTraits?: string[];
  forbidsTraits?: string[];
  requiresProtectorates?: string[];
  forbidsProtectorates?: string[];
  requiresDefenseTreaties?: string[];
  requiresCountryIds?: string[];
  effectsText: string[];
  ongoingEffectsText?: string[];
  aftermathTitle?: string;
  aftermathText?: string;
  aftermathButtonLabel?: string;
  /** Custom effect key or inline effects */
  effects: {
    budgetDelta?: number;
    prestigeDelta?: number;
    popularityDelta?: number;
    popularityDivide?: number;
    setPopularity?: number;
    thirdWorldDelta?: number;
    setThirdWorld?: number;
    ikhwanDelta?: number;
    setIkhwan?: number;
    militaryDelta?: number;
    developmentDelta?: number;
    baseIncomeDelta?: number;
    corruptionDelta?: number;
    stabilityDelta?: number;
    suezIncomeDelta?: number;
    suezIncomeSet?: number;
    oilIncomeDelta?: number;
    arabAidDelta?: number;
    agriSpendingsDelta?: number;
    industrySpendingsDelta?: number;
    armsSpendingsDelta?: number;
    socialSpendingsDelta?: number;
    defconDelta?: number;
    usaPrestigeDelta?: number;
    ussrPrestigeDelta?: number;
    foreignPolicy?: ForeignPolicyId;
    societyPolicy?: SocietyPolicyId;
    economicPolicy?: EconomicPolicyId;
    newLeader?: string;
    newNationName?: string;
    newFlagVariant?: string;
    addTraits?: string[];
    removeTraits?: string[];
    setFlags?: string[];
    clearFlags?: string[];
    unlockRnD?: string[];
    unlockAllRnD?: boolean;
    expandSphere?: 'UAR' | 'PAN_AFRICAN' | 'VICTORY';
    conditionalOutcomeKey?: string;
    triggerNextEventId?: string;
    endGameStatus?: 'VICTORY' | 'DEFEAT';
    endGameTitle?: string;
    endGameReason?: string;
    countryUpdates?: Array<{
      countryId: string;
      name?: string;
      flag?: string;
      flagVariant?: string;
      bloc?: BlocStatus;
      government?: GovernmentType;
      wealth?: WealthLevel;
      isOilProducer?: boolean;
      relationDelta?: number;
      relationWithUSADelta?: number;
      relationWithUSSRDelta?: number;
      stabilityDelta?: number;
      armedForcesDelta?: number;
      maxArmedForcesDelta?: number;
      prestigeValueDelta?: number;
      isProtectorate?: boolean;
      hasDefenseTreaty?: boolean;
      hasEconomicTreaty?: boolean;
      inEgyptSphere?: boolean;
      inUSASphere?: boolean;
      inUSSRSphere?: boolean;
      opposition?: 'EGYPT' | 'USA' | 'USSR' | null;
      contestation?: WorldCountry['contestation'];
      guerrilla?: GuerrillaGroup | null;
      guerrillas?: GuerrillaGroup[];
      addTraits?: string[];
      removeTraits?: string[];
      neglectDelta?: number;
      setNeglect?: number;
      hasAlert?: boolean;
      alertNote?: string;
    }>;
  };
}

export interface HistoricalEvent {
  id: string;
  title: string;
  imageVariant: 'oil' | 'briefing' | 'warroom';
  description: string;
  /** Earliest year/month or scenario IDs */
  scenarioIds?: string[];
  triggerYear?: number;
  triggerMonth?: number;
  /** Optional latest year/month window */
  maxYear?: number;
  maxMonth?: number;
  /** Optional relative month offset from scenario start (0 = opening) */
  triggerTurnOffset?: number;
  /** Condition evaluator key or simple flag checks */
  requiresFlags?: string[];
  forbidsFlags?: string[];
  requiresTraits?: string[];
  forbidsTraits?: string[];
  minPopularity?: number;
  maxPopularity?: number;
  minThirdWorld?: number;
  maxThirdWorld?: number;
  minMilitary?: number;
  requiresForeignPolicy?: ForeignPolicyId;
  forbidsForeignPolicy?: ForeignPolicyId;
  requiresSocietyPolicy?: SocietyPolicyId;
  forbidsSocietyPolicy?: SocietyPolicyId;
  requiresEconomicPolicy?: EconomicPolicyId;
  forbidsEconomicPolicy?: EconomicPolicyId;
  requiresProtectorates?: string[];
  forbidsProtectorates?: string[];
  requiresAnyProtectorate?: boolean | string[];
  requiresNoProtectorate?: boolean;
  forbidsAnyProtectorate?: boolean;
  requiresDefenseTreaties?: string[];
  forbidsDefenseTreaties?: string[];
  requiresCountryIds?: string[];
  prestigeReq?: number;
  minBudget?: number;
  minPolicyMonths?: number;
  /** Chance 0..1 when eligible (default 1) */
  probability?: number;
  choices: EventChoice[];
}

export interface ScenarioConfig {
  id: string;
  shortLabel: string;
  title: string;
  yearsLabel: string;
  startYear: number;
  startMonth: number;
  endYear: number;
  endMonth: number;
  startingDefcon: number;
  summary: string;
  openingText: string;
  initialEgypt: EgyptStats;
  initialForeignPolicy: ForeignPolicyId;
  initialSocietyPolicy: SocietyPolicyId;
  initialEconomicPolicy: EconomicPolicyId;
  initialFlags: string[];
  usaStartPrestige: number;
  ussrStartPrestige: number;
  countryOverrides?: Record<string, Partial<WorldCountry>>;
}

export interface MonthlyActivity {
  id: string;
  column: 'enemy' | 'world';
  actorFlag: string;
  actorCountryId?: string;
  actorFlagVariant?: string;
  targetFlag?: string;
  targetCountryId?: string;
  targetFlagVariant?: string;
  actionTag?: string;
  costTag?: string;
  text: string;
}

export interface GameState {
  scenarioId: string;
  difficulty: DifficultyLevel;
  turn: number;
  totalMonths: number;
  startYear: number;
  startMonth: number;
  year: number;
  month: number;
  defcon: number;
  usaPrestige: number;
  ussrPrestige: number;
  lastMonthEgyptPrestigeDelta: number;
  lastMonthUsaPrestigeDelta: number;
  lastMonthUssrPrestigeDelta: number;
  egypt: EgyptStats;
  foreignPolicy: ForeignPolicyId;
  societyPolicy: SocietyPolicyId;
  economicPolicy: EconomicPolicyId;
  foreignPolicyMonths: number;
  societyPolicyMonths: number;
  economicPolicyMonths: number;
  policyCooldown: number;
  flags: string[];
  rndProjects: RnDProject[];
  countries: Record<string, WorldCountry>;
  triggeredEventIds: string[];
  activeEvent: HistoricalEvent | null;
  eventQueue?: HistoricalEvent[];
  timers?: Record<string, number>;
  speakUsedThisTurn: boolean;
  suezWarActive: boolean;
  enemyForces: number;
  monthlyReport: MonthlyActivity[];
  tickerItems: MonthlyActivity[];
  countryNews?: Record<string, string[]>;
  outcome: {
    status: 'VICTORY' | 'DEFEAT' | 'MAD';
    title: string;
    reason: string;
  } | null;
}

export interface CampaignRecord {
  id: string;
  date: string;
  scenarioTitle: string;
  difficulty: DifficultyLevel;
  status: 'VICTORY' | 'DEFEAT' | 'MAD';
  egyptPrestige: number;
  finalDefcon: number;
  monthsPlayed: number;
}
