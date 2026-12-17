import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Coins,
  DollarSign,
  Flag,
  FlaskConical,
  Globe,
  Handshake,
  Landmark,
  Lock,
  Minus,
  Newspaper,
  Plus,
  ShieldAlert,
  Swords,
  Tags,
  Users,
  X,
} from 'lucide-react';
import { TRAIT_LABELS } from '../data/egyptContent';
import { COLONIAL_MASTER_FLAG_KEYS } from '../data/flags';
import {
  ECONOMIC_POLICIES,
  FOREIGN_POLICIES,
  SOCIETY_POLICIES,
} from '../data/egyptPolicies';
import {
  getCountryBannerStyle,
  getCountrySpheres,
  isInUAR,
  isInUSASphere,
  isInUSSRSphere,
} from '../data/mapModes';
import { getEgyptLeaderPortrait, getSuperpowerProfile } from '../data/superpowers';
import { getTraitColor } from '../data/traitColors';
import {
  canSwitchPolicy,
  computeMonthlyNetBudget,
  CountryActionType,
  getBudgetCap,
  getCountryGuerrillas,
  GUERRILLA_TRAIT_DESCRIPTIONS,
  GuerrillaActionType,
} from '../engine/gameEngine';
import {
  ActionReport,
  BlocStatus,
  GameState,
  PolicyDefinition,
  WorldCountry,
} from '../types/game';
import { CountryFlag } from './CountryFlag';
import { FormattedGameText } from './FormattedGameText';

interface CountryDossierModalProps {
  country: WorldCountry;
  state: GameState;
  onClose: () => void;
  onSelectCountry?: (countryId: string) => void;
  onAction: (countryId: string, actionType: CountryActionType) => void;
  onGuerrillaAction?: (
    countryId: string,
    guerrillaIndex: number,
    actionType: GuerrillaActionType
  ) => ActionReport | null;
  onSwitchPolicy?: (track: 'foreign' | 'society' | 'economic', targetId: string) => void;
  onToggleRnD?: (projectId: string) => void;
}

type PlayerTabId = 'budget' | 'rnd' | 'policies' | 'traits' | 'news' | 'sphere';
type SuperpowerTabId = 'overview' | 'news' | 'bloc' | 'diplomacy' | 'doctrine';
type ForeignMode = 'actions' | 'news' | 'traits' | 'guerrillas';

const BLOC_LABEL: Record<BlocStatus, string> = {
  USA_BLOC: 'United States Bloc',
  USA_SPHERE: 'United States Sphere',
  USSR_BLOC: 'USSR Bloc',
  USSR_SPHERE: 'USSR Sphere',
  NON_ALIGNED: 'Non-Aligned',
  PLAYER: 'Egypt / UAR',
};

const COUNTRY_TRAIT_DESCRIPTIONS: Record<string, string> = {
  Desert:
    'Arid desert terrain leaves mechanized columns and guerrillas more exposed to air interdiction while favoring mobile desert raiders.',
  'Non-Aligned':
    'This country refuses to enter the logic of a bipolar world and distrusts both the USA and the USSR. Signing defense agreements is extremely difficult, showing a strong will to retain independence.',
  'Non Aligned':
    'This country refuses to enter the logic of a bipolar world and distrusts both the USA and the USSR, retaining strict diplomatic autonomy.',
  Neutral:
    'This country will not sign defense agreements with superpowers under ordinary circumstances and avoids appearing tied to either bloc.',
  'Muslim Brotherhood':
    'Born in the 1920s, this Islamic revivalist movement opposes both Western liberalism and secular Marxism, creating resistance (-1) to foreign ideological subversion.',
  Nasserism:
    'The nationalist and Pan-Arab ideals of Gamal Abdel Nasser fired the imagination of the Arab world, opposing former colonial powers and Israel.',
  'Pan-Arabism':
    'Deep Pan-Arab popular currents connect this nation’s politics directly to Cairo’s Voice of the Arabs broadcasts and unionist agitation.',
  'Pan-Africanism':
    'Anti-colonial African solidarity movements press for continental unity and resistance to European settler or neo-colonial rule.',
  'Free Officers':
    'A nationalist officer corps dominates state security and views Cairo’s July Revolution as its political model.',
  Tribalism:
    'Sub-national clan and regional loyalties complicate central state consolidation and empower rival patronage networks.',
  'Oil Producer':
    'Strategic petroleum reserves amplify geopolitical stakes, boosting state revenues and superpower competition for concessions.',
  'Baghdad Pact':
    'Member of the Western-backed Central Treaty Organization, aligned closely with London and Washington against Soviet or Nasserist expansion.',
  NATO:
    'Core North Atlantic Treaty Organization member protected by collective Western defense guarantees.',
  'Warsaw Pact':
    'Eastern Bloc collective defense signatory integrated into Soviet strategic command.',
  'Nuclear Power':
    'Possesses an operational atomic arsenal, deterring conventional invasion and raising global DEFCON stakes.',
  'Nuclear Arsenal':
    'Maintains strategic nuclear forces capable of intercontinental deterrence.',
  'Anti-Colonial':
    'Post-independence leadership actively sponsors national liberation fronts across colonized territories.',
  'Non-Aligned Founder':
    'Key architect of the Bandung and Belgrade non-aligned summits bridging Asia, Africa, and the Mediterranean.',
  'Nile Waters':
    'Riparian politics tied directly to Nile hydro-diplomacy and agreements with Cairo and Khartoum.',
  'High Readiness IDF':
    'Mobilizable combined-arms doctrine capable of rapid armored and air offensives across neighboring fronts.',
  Hashemite:
    'Traditional Hashemite monarchy wary of republican Pan-Arab coups and reliant on conservative or Western security ties.',
  'Baathist Politics':
    'Secular Arab socialist and unionist vanguard party competing for leadership of the Arab revolutionary cause.',
  'Confessional State':
    'Delicate sectarian power-sharing pact sensitive to regional Arab-nationalist polarization and foreign intervention.',
  'Mau Mau Emergency':
    'Active anti-colonial insurgency challenging British settler rule across the Kenyan highlands.',
  'Algerian War':
    'Full-scale revolutionary war of independence led by the FLN against French colonial rule.',
  'Algerian Revolution':
    'Victorious revolutionary FLN state serving as a beacon for anti-colonial movements.',
  Apartheid:
    'Entrenched white-minority regime facing mounting African liberation pressure and international isolation.',
};

function getCountryTraitDescription(trait: string): string {
  if (COUNTRY_TRAIT_DESCRIPTIONS[trait]) return COUNTRY_TRAIT_DESCRIPTIONS[trait];
  const mapped = TRAIT_LABELS[trait];
  if (mapped) return mapped.description;
  return `Active national condition (${trait}) shaping this country's domestic stability, diplomacy, and Cold War alignment.`;
}

function getStabilityLabel(stab: number): { text: string; color: string } {
  if (stab <= 2) return { text: 'Very Low', color: 'text-[#ef4444]' };
  if (stab <= 4) return { text: 'Low', color: 'text-[#f97316]' };
  if (stab <= 6) return { text: 'Average', color: 'text-[#eab308]' };
  if (stab <= 8) return { text: 'High', color: 'text-[#4ade80]' };
  return { text: 'Very Strong', color: 'text-[#22c55e]' };
}

function getGovernmentColor(gov: WorldCountry['government']): string {
  switch (gov) {
    case 'PeoplesRepublic':
      return 'text-[#ea580c]';
    case 'Democracy':
      return 'text-[#67b7e1]';
    case 'Republic':
      return 'text-[#4ade80]';
    case 'Monarchy':
      return 'text-[#c084fc]';
    case 'Dictatorship':
      return 'text-[#a3e635]';
    case 'IslamicState':
      return 'text-[#34d399]';
    case 'Colony':
      return 'text-[#cbd5e1]';
  }
}

function getEconomyColor(economy?: WorldCountry['economy']): string {
  switch (economy) {
    case 'Planned Economy':
      return 'text-[#e06c75]';
    case 'Agrarian':
      return 'text-[#4ade80]';
    case 'Mixed Economy':
      return 'text-[#f3ead3]';
    case 'Market Economy':
    default:
      return 'text-[#67b7e1]';
  }
}

function getWealthColor(wealth: WorldCountry['wealth']): string {
  if (wealth === 'Third World') return 'text-[#ea580c]';
  if (wealth === 'Developing') return 'text-[#f59e0b]';
  if (wealth === 'Average') return 'text-[#eab308]';
  return 'text-[#4ade80]';
}

function getRelationDescriptor(val: number): { text: string; color: string } {
  if (val >= 60) return { text: `Allied (${val > 0 ? `+${val}` : val})`, color: 'text-[#4ade80]' };
  if (val >= 25) return { text: `Friendly (+${val})`, color: 'text-[#86efac]' };
  if (val > -20) return { text: `Average (${val > 0 ? `+${val}` : val})`, color: 'text-[#eab308]' };
  if (val > -55) return { text: `Strained (${val})`, color: 'text-[#fb923c]' };
  return { text: `Hostile (${val})`, color: 'text-[#ef4444]' };
}

function formatGovernment(country: WorldCountry): string {
  if (country.government === 'Colony' && country.colonialMaster) {
    return `Colony (${country.colonialMaster})`;
  }
  if (country.government === 'PeoplesRepublic') return "People's Republic";
  if (country.government === 'IslamicState') return 'Islamic State';
  return country.government;
}

function getOppositionLabel(opp?: WorldCountry['opposition']): string | null {
  if (!opp) return null;
  if (opp === 'USSR') return 'Ussr';
  if (opp === 'USA') return 'United States';
  return 'Cairo (Nasserist)';
}

function getLeaderInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

function getPolicyShortLabel(title: string): string {
  return title
    .replace('AGGRESSIVE ', 'AGG. ')
    .replace('INDUSTRIALIZATION', 'INDUSTRY')
    .replace('CONCESSIONS TO ', '')
    .replace('ALIGNMENT', '')
    .trim();
}

function getEffectivePolicyMeta(pol: PolicyDefinition, flags: string[]): PolicyDefinition {
  if (pol.id !== 'islamist_concessions') return pol;
  for (const stage of [5, 4, 3, 2]) {
    if (flags.includes(`islamist_stage_${stage}`)) {
      const entry = TRAIT_LABELS[`islamist_appeasement_${stage}`];
      if (entry) {
        return { ...pol, title: entry.label, description: entry.description };
      }
    }
  }
  return pol;
}

const LeaderPortrait: React.FC<{
  src: string;
  name: string;
  titleLabel: string;
  grayscale?: boolean;
}> = ({ src, name, titleLabel, grayscale = false }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="w-28 h-36 shrink-0 border border-[#5f6873] bg-gradient-to-b from-[#232b36] to-[#12161c] flex flex-col items-center justify-between p-2 shadow-lg">
        <div className="w-16 h-16 rounded-full border border-[#8e856d] bg-[#1a222d] flex items-center justify-center font-display text-2xl font-bold text-[#e5dcc5] mt-2">
          {getLeaderInitials(name)}
        </div>
        <div className="w-full text-center border-t border-[#323a46] pt-1.5 font-mono text-[10px] text-[#9aa6b5] uppercase tracking-wider truncate">
          {titleLabel}
        </div>
      </div>
    );
  }

  return (
    <div className="w-28 h-36 shrink-0 border border-[#5f6873] bg-[#12161c] overflow-hidden shadow-lg">
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-top ${
          grayscale ? 'grayscale contrast-115' : ''
        }`}
      />
    </div>
  );
};

export const CountryDossierModal: React.FC<CountryDossierModalProps> = ({
  country,
  state,
  onClose,
  onSelectCountry,
  onAction,
  onGuerrillaAction,
  onSwitchPolicy,
  onToggleRnD,
}) => {
  const [foreignMode, setForeignMode] = useState<ForeignMode>('actions');
  const [selectedGuerrillaIdx, setSelectedGuerrillaIdx] = useState<number>(0);
  const [actionReport, setActionReport] = useState<ActionReport | null>(null);
  const [playerTab, setPlayerTab] = useState<PlayerTabId>('budget');
  const [superpowerTab, setSuperpowerTab] = useState<SuperpowerTabId>('overview');
  const [hoveredPolicy, setHoveredPolicy] = useState<PolicyDefinition | null>(null);

  useEffect(() => {
    setForeignMode('actions');
    setSelectedGuerrillaIdx(0);
    setActionReport(null);
    setSuperpowerTab('overview');
  }, [country.id]);

  const isPlayerEgypt = country.id === 'egypt';
  const isSuperpower = country.id === 'usa' || country.id === 'ussr';
  const isInDebt = state.egypt.budget < 0;
  const debtTooltip = isInDebt
    ? `Unavailable while in debt (-$${Math.abs(state.egypt.budget)}). Recover treasury to $0+ first.`
    : undefined;

  // ------------------------------------------------------------------
  // PLAYER NATION SCREEN (EGYPT / UNITED ARAB REPUBLIC)
  // Matches CW2 Superpower Command View (Images 6, 7, 8)
  // ------------------------------------------------------------------
  if (isPlayerEgypt) {
    const budgetInfo = computeMonthlyNetBudget(state);
    const budgetCap = getBudgetCap(state);
    const activeForeign = FOREIGN_POLICIES.find((p) => p.id === state.foreignPolicy);
    const rawSociety = SOCIETY_POLICIES.find((p) => p.id === state.societyPolicy);
    const activeSociety = rawSociety ? getEffectivePolicyMeta(rawSociety, state.flags) : undefined;
    const activeEconomic = ECONOMIC_POLICIES.find((p) => p.id === state.economicPolicy);

    const sphereCountries = Object.values(state.countries).filter(
      (c) =>
        c.id !== 'egypt' &&
        (c.inEgyptSphere ||
          c.isProtectorate ||
          c.hasDefenseTreaty ||
          getCountryGuerrillas(c).length > 0)
    );

    const inspectedPolicy = getEffectivePolicyMeta(
      hoveredPolicy ?? activeForeign ?? FOREIGN_POLICIES[0],
      state.flags
    );
    const inspectedTrack = inspectedPolicy.track;
    const inspectedActiveId =
      inspectedTrack === 'foreign'
        ? state.foreignPolicy
        : inspectedTrack === 'society'
          ? state.societyPolicy
          : state.economicPolicy;
    const inspectedCheck = canSwitchPolicy(state, inspectedTrack, inspectedPolicy.id);

    const playerRailTabs: Array<{
      id: PlayerTabId;
      label: string;
      icon: React.ReactNode;
    }> = [
      { id: 'news', label: 'Cairo News & Telex', icon: <Newspaper className="w-5 h-5" /> },
      { id: 'traits', label: 'Details of the Traits', icon: <Tags className="w-5 h-5" /> },
      { id: 'budget', label: 'Budget & Treasury', icon: <DollarSign className="w-5 h-5" /> },
      { id: 'rnd', label: 'R&D & Mega-Projects', icon: <FlaskConical className="w-5 h-5" /> },
      { id: 'policies', label: 'National Policies', icon: <Landmark className="w-5 h-5" /> },
      { id: 'sphere', label: 'Sphere & UAR', icon: <Flag className="w-5 h-5" /> },
    ];

    const egyptTraits = [
      ...state.egypt.traits.map((t) => ({
        key: t,
        title: TRAIT_LABELS[t]?.label ?? t,
        desc: TRAIT_LABELS[t]?.description ?? getCountryTraitDescription(t),
      })),
      ...(country.traits ?? [])
        .filter((t) => !state.egypt.traits.includes(t))
        .map((t) => ({
          key: t,
          title: t,
          desc: getCountryTraitDescription(t),
        })),
    ];

    return (
      <div
        className="fixed inset-0 z-40 bg-[#0b0e14]/88 backdrop-blur-[2px] flex flex-col justify-start overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-dossier-title"
      >
        {/* Top Angled Nation Banner */}
        <div
          className="relative bg-[#1d7534] text-[#f5f1e8] px-6 sm:px-10 pt-4 pb-6 shadow-2xl border-b-2 border-[#12191f]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)',
          }}
        >
          {/* Subtle CW2 right-edge decorative streaks */}
          <div className="pointer-events-none absolute right-0 top-2 w-48 h-10 opacity-25 flex flex-col gap-1.5 items-end">
            <div className="w-40 h-0.5 bg-[#090d10]" />
            <div className="w-28 h-0.5 bg-[#090d10]" />
            <div className="w-44 h-0.5 bg-[#090d10]" />
          </div>

          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="flex items-center bg-[#14201b]/90 border border-[#e5dcc5]/60 p-1.5 shadow-md">
                <CountryFlag
                  countryId="egypt"
                  flagVariant={state.egypt.flagVariant ?? country.flagVariant}
                  emoji={country.flag}
                  state={state}
                  alt={state.egypt.nationName}
                  size="lg"
                />
              </div>
              <div>
                <h2
                  id="player-dossier-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-wider uppercase text-white drop-shadow"
                >
                  {state.egypt.nationName}
                </h2>
                <div className="font-display text-sm tracking-wider text-[#e2efe7] uppercase tabular-nums mt-0.5">
                  {state.egypt.prestige} POINTS · {state.egypt.leaderName}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close nation dossier"
              className="w-7 h-7 bg-[#e5dcc5] text-[#14171d] hover:bg-white flex items-center justify-center cursor-pointer shadow z-10"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Main 2-Column Command Body */}
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
          {/* LEFT PERSISTENT COLUMN: Leader Card + Status Bullets + National Policies List */}
          <div className="lg:col-span-5 space-y-5">
            {/* Leader Portrait & Traits */}
            <div className="flex items-start gap-5">
              <LeaderPortrait
                src={getEgyptLeaderPortrait(state.egypt.leaderName)}
                name={state.egypt.leaderName}
                titleLabel={
                  state.egypt.nationName === 'United Arab Republic' ? 'UAR President' : 'President'
                }
              />

              <div className="space-y-1.5 pt-1">
                <div className="text-lg font-medium text-[#f2eee4]">
                  {state.egypt.leaderName}
                </div>
                <div className="space-y-0.5 text-sm">
                  {state.egypt.traits.length > 0 ? (
                    state.egypt.traits.slice(0, 4).map((t) => (
                      <div key={t} className={getTraitColor(t)}>
                        * {TRAIT_LABELS[t]?.label ?? t}
                      </div>
                    ))
                  ) : (
                    <div className="text-[#cbd2dc]">* Revolutionary Command Council</div>
                  )}
                </div>
              </div>
            </div>

            {/* Brass divider with dot */}
            <div className="relative flex items-center justify-center py-1">
              <div className="w-full h-px bg-[#a38b66]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
            </div>

            {/* National Status Readouts */}
            <div className="space-y-1 text-sm tabular-nums">
              <div
                className={
                  state.egypt.popularity <= 20
                    ? 'text-[#f87171]'
                    : state.egypt.popularity >= 65
                      ? 'text-[#4ade80]'
                      : 'text-[#67b7e1]'
                }
              >
                * Nasser Popularity: {state.egypt.popularity}/100
              </div>
              <div className="text-[#67b7e1]">
                * Third World Score:{' '}
                {state.egypt.thirdWorldScore > 0
                  ? `+${state.egypt.thirdWorldScore}`
                  : state.egypt.thirdWorldScore}{' '}
                (-10 to +10)
              </div>
              <div
                className={
                  state.egypt.ikhwanStrength >= 10 ? 'text-[#f87171]' : 'text-[#e5c07b]'
                }
              >
                * Muslim Brotherhood Strength: {state.egypt.ikhwanStrength}/20
              </div>
              <div className="text-[#cbd2dc]">
                * Army Competence: {state.egypt.militaryCompetence}/10 · DEFCON {state.defcon}
              </div>
            </div>

            {/* Brass divider with dot */}
            <div className="relative flex items-center justify-center py-1">
              <div className="w-full h-px bg-[#a38b66]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
            </div>

            {/* National Policies Summary */}
            <div className="space-y-1 text-sm text-[#e6e2d8]">
              <div className="font-display tracking-wider uppercase text-[#f2eee4] mb-1">
                National Policies:
              </div>
              <div>* {activeForeign?.title ?? state.foreignPolicy}</div>
              <div>* {activeSociety?.title ?? state.societyPolicy}</div>
              <div>* {activeEconomic?.title ?? state.economicPolicy}</div>
              <div className="text-[#cbd2dc] pt-0.5 tabular-nums">
                * Economic development level: {Math.round(state.egypt.development)} / monthly
                budget base +${state.egypt.baseIncome}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Command Panel + Vertical Right Icon Rail */}
          <div className="lg:col-span-7 flex gap-3 items-stretch">
            <div className="flex-1 bg-[#06080b]/95 border border-[#232b36] p-6 min-h-[470px] flex flex-col justify-between shadow-2xl">
              {/* TAB: BUDGET (Image 6) */}
              {playerTab === 'budget' && (
                <div className="space-y-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center mb-5">
                      Budget
                    </h3>

                    <div className="text-sm font-mono tabular-nums space-y-1">
                      <div className="text-[#4ade80]">
                        Monthly budget: ${budgetInfo.grossIncome} (Base ${state.egypt.baseIncome} + Suez $
                        {state.egypt.suezIncome} + Oil ${state.egypt.oilIncome} + Arab Aid $
                        {state.egypt.arabAidIncome})
                      </div>
                    </div>

                    <div className="relative flex items-center justify-center my-4">
                      <div className="w-full h-px bg-[#a38b66]/70" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
                    </div>

                    <div className="text-sm font-mono tabular-nums">
                      <div className="text-[#e06c58] mb-3">Expenses</div>
                      <div className="space-y-1.5 text-[#e6e2d8]">
                        {budgetInfo.breakdown
                          .filter((row) => row.amount < 0)
                          .map((row, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                              <span>{row.label}:</span>
                              <span className="text-[#fca5a5]">${Math.abs(row.amount)}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="relative flex items-center justify-center my-4">
                      <div className="w-full h-px bg-[#a38b66]/70" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
                    </div>

                    <div className="flex items-center justify-between font-mono text-sm tabular-nums mb-3">
                      <span
                        className={
                          budgetInfo.net >= 0 ? 'text-[#4ade80]' : 'text-[#f87171]'
                        }
                      >
                        Remaining: {budgetInfo.net >= 0 ? `$${budgetInfo.net}` : `-$${Math.abs(budgetInfo.net)}`}
                        /mo
                      </span>
                      <span className={state.egypt.budget < 0 ? 'text-[#f87171]' : 'text-[#fbbf24]'}>
                        Treasury Reserves:{' '}
                        {state.egypt.budget < 0
                          ? `-$${Math.abs(state.egypt.budget)} (DEBT)`
                          : `$${state.egypt.budget}`}{' '}
                        / ${budgetCap} Cap
                      </span>
                    </div>

                    <p className="text-xs text-[#9aa6b5] leading-relaxed">
                      Monthly revenue comes from the Nile economy, Suez Canal tolls, oil fields,
                      and Arab solidarity. Due to inflation, treasury reserves are capped at 10×
                      monthly net income (up to $100 normally, or $200 once Arab unity is achieved;
                      currently ${budgetCap}). Cairo may still spend into debt via events or
                      actions, though being in debt suspends country-screen diplomacy until
                      reserves recover to $0 or above.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB: R&D & MEGA-PROJECTS (Image 7) */}
              {playerTab === 'rnd' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center mb-3">
                    R&D & Mega-Projects
                  </h3>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-2">
                    {state.rndProjects.map((proj) => {
                      const canToggle = proj.unlocked && !proj.completed && Boolean(onToggleRnD);
                      return (
                        <div
                          key={proj.id}
                          className="bg-[#0d1117] border border-[#1f2631] px-3.5 py-2.5 flex items-center gap-3"
                        >
                          {proj.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0" />
                          ) : !proj.unlocked ? (
                            <Lock className="w-5 h-5 text-[#dc2626] shrink-0" />
                          ) : (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={!proj.active || !canToggle}
                                onClick={() => onToggleRnD?.(proj.id)}
                                aria-label={`Pause ${proj.title}`}
                                className="w-6 h-6 bg-[#e5dcc5] text-[#14171d] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                              </button>
                              <button
                                type="button"
                                disabled={proj.active || !canToggle}
                                onClick={() => onToggleRnD?.(proj.id)}
                                aria-label={`Fund ${proj.title}`}
                                className="w-6 h-6 bg-[#e5dcc5] text-[#14171d] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                              </button>
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            <div
                              className={`text-sm font-mono tabular-nums ${
                                proj.completed
                                  ? 'text-[#4ade80]'
                                  : !proj.unlocked
                                    ? 'text-[#64748b]'
                                    : proj.active
                                      ? 'text-[#facc15]'
                                      : 'text-[#cbd2dc]'
                              }`}
                            >
                              {proj.title}:{' '}
                              {!proj.unlocked
                                ? 'Locked until historical event'
                                : proj.completed
                                  ? 'progresses 100%'
                                  : `progresses ${proj.progress.toFixed(0)}% / budget $${
                                      proj.active ? proj.monthlyCost : 0
                                    } ($${proj.monthlyCost}/mo when active)`}
                            </div>
                            <div className="text-[11px] text-[#8f9cab] mt-0.5 leading-relaxed max-h-28 overflow-y-auto pr-2">
                              <FormattedGameText text={proj.description} state={state} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB: NATIONAL POLICIES (Image 8) */}
              {playerTab === 'policies' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    National Policies
                  </h3>

                  {(
                    [
                      {
                        label: 'DIPLOMACY',
                        track: 'foreign' as const,
                        items: FOREIGN_POLICIES,
                        activeId: state.foreignPolicy,
                      },
                      {
                        label: 'SOCIETY',
                        track: 'society' as const,
                        items: SOCIETY_POLICIES,
                        activeId: state.societyPolicy,
                      },
                      {
                        label: 'ECONOMY TYPE',
                        track: 'economic' as const,
                        items: ECONOMIC_POLICIES,
                        activeId: state.economicPolicy,
                      },
                    ] as const
                  ).map((row) => (
                    <div key={row.track} className="space-y-1.5">
                      <div className="font-display text-xs tracking-wider text-[#cbd2dc] text-center uppercase">
                        {row.label}
                      </div>
                      <div className="flex flex-wrap justify-center gap-2">
                        {row.items.map((rawPol) => {
                          const pol = getEffectivePolicyMeta(rawPol, state.flags);
                          const isActive = pol.id === row.activeId;
                          const check = canSwitchPolicy(state, row.track, pol.id);
                          const isFailState =
                            pol.id === 'military_deep_state' ||
                            pol.id === 'dying_dream' ||
                            pol.id === 'economic_stagnation';
                          if (isFailState && !isActive) return null;

                          const isSelectedPreview = inspectedPolicy.id === pol.id;

                          return (
                            <button
                              key={pol.id}
                              type="button"
                              onMouseEnter={() => setHoveredPolicy(pol)}
                              onClick={() => setHoveredPolicy(pol)}
                              title={pol.title}
                              className={`relative w-16 h-14 px-1 border text-[9px] font-display uppercase leading-tight flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                                isActive
                                  ? 'border-2 border-[#facc15] bg-[#2a2414] text-[#fef08a] shadow-[0_0_10px_rgba(250,204,21,0.35)]'
                                  : isSelectedPreview
                                    ? 'border-[#93c5fd] bg-[#1a222d] text-[#f2eee4]'
                                    : 'border-[#333c4a] bg-[#121720] text-[#cbd2dc] hover:border-[#8e856d]'
                              }`}
                            >
                              <span className="line-clamp-3">{getPolicyShortLabel(pol.title)}</span>
                              {!isActive && !check.allowed && (
                                <Lock className="w-3 h-3 text-[#dc2626] absolute bottom-0.5 right-0.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Live Policy Details Footer (Image 8 bottom) */}
                  <div className="border-t border-[#252d38] pt-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#facc15]">
                        {inspectedPolicy.title}
                      </span>
                      {inspectedPolicy.id !== inspectedActiveId && onSwitchPolicy && (
                        <button
                          type="button"
                          disabled={!inspectedCheck.allowed}
                          onClick={() => onSwitchPolicy(inspectedTrack, inspectedPolicy.id)}
                          className="px-3 py-1 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-xs tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        >
                          {inspectedCheck.allowed
                            ? `Adopt (${inspectedCheck.cost} PT)`
                            : inspectedCheck.reason}
                        </button>
                      )}
                      {inspectedPolicy.id === inspectedActiveId && (
                        <span className="font-mono text-[11px] text-[#4ade80]">
                          ACTIVE POLICY
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#e6e2d8] leading-relaxed max-h-40 overflow-y-auto pr-2">
                      <FormattedGameText text={inspectedPolicy.description} state={state} />
                    </div>
                    <div className="text-xs text-[#cbd2dc] space-y-0.5 pt-1">
                      <div className="text-[#9aa6b5]">
                        Instant effect when selected: {inspectedCheck.cost} Prestige
                      </div>
                      {inspectedPolicy.effectsSummary.map((line, i) => (
                        <div key={i}>
                          <FormattedGameText text={line} state={state} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: CAIRO NEWS & TELEX */}
              {playerTab === 'news' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center mb-3">
                    News
                  </h3>
                  {(state.countryNews?.egypt ?? []).length === 0 ? (
                    <p className="text-sm text-[#9aa6b5] text-center pt-6">
                      No dispatches recorded in Cairo archives yet.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-2 text-sm text-[#e6e2d8]">
                      {(state.countryNews?.egypt ?? []).map((entry, idx) => (
                        <div key={`${idx}-${entry.slice(0, 18)}`} className="leading-relaxed">
                          * {entry}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB: TRAITS & OVERVIEW */}
              {playerTab === 'traits' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center mb-3">
                    Details of the Traits
                  </h3>
                  {egyptTraits.length === 0 ? (
                    <p className="text-sm text-[#9aa6b5]">
                      No special national traits unlocked yet. Historical events will shape
                      Egypt’s diplomatic and ideological stature.
                    </p>
                  ) : (
                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                      {egyptTraits.map((item) => (
                        <div key={item.key} className="text-sm leading-relaxed">
                          <span
                            className={`font-display font-bold uppercase tracking-wide mr-2 ${getTraitColor(
                              item.key
                            )}`}
                          >
                            {item.title}:
                          </span>
                          <span className="text-[#d4d8df]">
                            <FormattedGameText text={item.desc} state={state} />
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB: SPHERE & UAR PROTECTORATES */}
              {playerTab === 'sphere' && (
                <div className="space-y-3">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center mb-2">
                    Sphere & UAR Protectorates
                  </h3>
                  {sphereCountries.length === 0 ? (
                    <p className="text-sm text-[#9aa6b5]">
                      Egypt has not yet incorporated foreign countries into its Sphere of
                      Influence or the United Arab Republic. Click neighboring nations on the
                      map to extend Cairo’s diplomacy, economic pacts, or liberation fronts.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                      {sphereCountries.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onSelectCountry?.(c.id)}
                          className="w-full text-left border border-[#252d38] bg-[#0c1017] hover:border-[#d97706] px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div>
                            <div className="font-display text-sm text-[#f2eee4] flex items-center gap-2">
                              <CountryFlag
                                countryId={c.id}
                                flagVariant={c.flagVariant}
                                emoji={c.flag}
                                state={state}
                                alt={c.name}
                                size="sm"
                              />
                              <span>{c.name}</span>
                            </div>
                            <div className="font-mono text-[11px] text-[#9aa6b5]">
                              {[
                                c.isProtectorate ? `UAR Province (${c.neglect}% Neglect)` : null,
                                c.hasDefenseTreaty ? 'Defense Treaty' : null,
                                c.inEgyptSphere && !c.isProtectorate
                                  ? 'In Sphere (Prestige ×2)'
                                  : null,
                                ...getCountryGuerrillas(c).map(
                                  (g) => `${g.name} (${g.strength}/${g.maxStrength})`
                                ),
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </div>
                          </div>
                          <span className="font-mono text-xs text-[#fbbf24] tabular-nums">
                            Rel {c.relationWithEgypt > 0 ? `+${c.relationWithEgypt}` : c.relationWithEgypt}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Far-Right Vertical Icon Tab Rail (Images 6, 7, 8) */}
            <div className="flex flex-col gap-2.5 pt-2 shrink-0">
              {playerRailTabs.map((tab) => {
                const active = playerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPlayerTab(tab.id)}
                    title={tab.label}
                    aria-label={tab.label}
                    className={`w-11 h-11 flex items-center justify-center border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5f1e8] bg-[#1a222d] text-[#fbbf24]'
                        : 'border-[#333c4a] bg-[#0c1016] text-[#cbd2dc] hover:text-white hover:border-[#8e856d]'
                    }`}
                  >
                    {tab.icon}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // SUPERPOWER PLAYER SCREEN (UNITED STATES & USSR)
  // Matches Cold War II Superpower Dossier Screens
  // ------------------------------------------------------------------
  if (isSuperpower) {
    const profile = getSuperpowerProfile(country.id as 'usa' | 'ussr', state);
    const isUSA = profile.id === 'usa';
    const blocCode = isUSA ? 'USA_BLOC' : 'USSR_BLOC';
    const blocCountries = Object.values(state.countries).filter(
      (c) => c.id !== country.id && c.bloc === blocCode
    );
    const sphereCountries = Object.values(state.countries).filter(
      (c) =>
        c.id !== country.id &&
        c.bloc !== blocCode &&
        !isInUAR(c) &&
        (isUSA ? isInUSASphere(c) : isInUSSRSphere(c))
    );
    const egyptRel = getRelationDescriptor(country.relationWithEgypt);
    const rivalRel = getRelationDescriptor(
      isUSA ? (country.relationWithUSSR ?? -80) : (country.relationWithUSA ?? -80)
    );

    const countryNewsList = state.countryNews?.[country.id] ?? [];

    const superpowerTabs: Array<{
      id: SuperpowerTabId;
      label: string;
      icon: React.ReactNode;
    }> = [
      { id: 'overview', label: 'Strategic Overview', icon: <Globe className="w-5 h-5" /> },
      { id: 'news', label: 'Country News & Telex', icon: <Newspaper className="w-5 h-5" /> },
      { id: 'bloc', label: 'Bloc & Sphere', icon: <Flag className="w-5 h-5" /> },
      { id: 'diplomacy', label: 'Diplomatic Channel', icon: <Handshake className="w-5 h-5" /> },
      { id: 'doctrine', label: 'Doctrine & Traits', icon: <Landmark className="w-5 h-5" /> },
    ];

    return (
      <div
        className="fixed inset-0 z-40 bg-[#0b0e14]/88 backdrop-blur-[2px] flex flex-col justify-start overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="superpower-dossier-title"
      >
        {/* Top Angled Superpower Banner (USA Sky-Blue / USSR Red-Orange) */}
        <div
          className="relative text-white px-6 sm:px-10 pt-4 pb-6 shadow-2xl border-b-2 border-[#12191f]"
          style={{
            backgroundColor: profile.bannerBg,
            clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)',
          }}
        >
          <div className="pointer-events-none absolute right-0 top-2 w-48 h-10 opacity-25 flex flex-col gap-1.5 items-end">
            <div className="w-40 h-0.5 bg-[#090d10]" />
            <div className="w-28 h-0.5 bg-[#090d10]" />
            <div className="w-44 h-0.5 bg-[#090d10]" />
          </div>

          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="flex items-center bg-[#141a22]/85 border border-[#f5f1e8]/75 p-1.5 shadow-md">
                <CountryFlag
                  countryId={country.id}
                  flagVariant={country.flagVariant}
                  emoji={country.flag}
                  state={state}
                  alt={profile.title}
                  size="lg"
                />
              </div>
              <div>
                <h2
                  id="superpower-dossier-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-wider uppercase text-white"
                  style={{ textShadow: '0 2px 4px rgba(0,0,0,0.65)' }}
                >
                  {profile.title}
                </h2>
                <div
                  className="font-display text-sm tracking-wider uppercase tabular-nums mt-0.5 text-[#fdfcf7]"
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
                >
                  {profile.prestige} POINTS · {profile.leaderName}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${profile.title} dossier`}
              className="w-7 h-7 bg-[#e5dcc5] text-[#14171d] hover:bg-white flex items-center justify-center cursor-pointer shadow z-10"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Main Two-Column Superpower Player Body */}
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
          {/* LEFT COLUMN: Leader Portrait + Traits + Superpower Status + National Policies */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-start gap-5">
              <LeaderPortrait
                src={profile.leaderPortraitUrl}
                name={profile.leaderName}
                titleLabel={profile.leaderTitle}
                grayscale={profile.leaderGrayscale}
              />

              <div className="space-y-1.5 pt-1 bg-[#141820]/75 border border-[#232b36] px-4 py-3 flex-1">
                <div className="text-lg font-medium text-[#f2eee4]">{profile.leaderName}</div>
                <div className="space-y-0.5 text-sm text-[#cbd2dc]">
                  {profile.leaderTraits.map((trait) => (
                    <div key={trait}>* {trait}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Brass divider with dot */}
            <div className="relative flex items-center justify-center py-1">
              <div className="w-full h-px bg-[#a38b66]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
            </div>

            {/* Superpower Status Bullets */}
            <div className="space-y-1 text-sm tabular-nums">
              {profile.statusBullets.map((item) => (
                <div key={item.text} className={item.colorClass}>
                  * {item.text}
                </div>
              ))}
            </div>

            {/* Brass divider with dot */}
            <div className="relative flex items-center justify-center py-1">
              <div className="w-full h-px bg-[#a38b66]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
            </div>

            {/* National Policies Summary */}
            <div className="space-y-1 text-sm text-[#e6e2d8]">
              <div className="font-display tracking-wider uppercase text-[#f2eee4] mb-1">
                National Policies:
              </div>
              {profile.nationalPolicies.map((line) => (
                <div key={line}>* {line}</div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Command Panel + Vertical Right Icon Rail */}
          <div className="lg:col-span-7 flex gap-3 items-start">
            <div className="flex-1 bg-[#06080b]/95 border border-[#232b36] p-6 min-h-[450px] flex flex-col justify-between shadow-2xl">
              {superpowerTab === 'overview' && (
                <div className="space-y-5">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    Superpower Strategic Balance
                  </h3>

                  <div className="grid grid-cols-2 gap-4 text-sm font-mono tabular-nums">
                    <div className="bg-[#0d1118] border border-[#222934] p-3">
                      <div className="text-[11px] text-[#9aa6b5] uppercase">Global Prestige</div>
                      <div className="text-xl font-bold text-[#fbbf24] mt-1">
                        {profile.prestige} PT
                      </div>
                    </div>
                    <div className="bg-[#0d1118] border border-[#222934] p-3">
                      <div className="text-[11px] text-[#9aa6b5] uppercase">Armed Forces</div>
                      <div className="text-xl font-bold text-[#f2eee4] mt-1">
                        {country.armedForces ?? 45} / {country.maxArmedForces ?? 60}
                      </div>
                    </div>
                    <div className="bg-[#0d1118] border border-[#222934] p-3">
                      <div className="text-[11px] text-[#9aa6b5] uppercase">Bloc Allies</div>
                      <div className="text-xl font-bold text-[#67b7e1] mt-1">
                        {blocCountries.length} States
                      </div>
                    </div>
                    <div className="bg-[#0d1118] border border-[#222934] p-3">
                      <div className="text-[11px] text-[#9aa6b5] uppercase">Sphere Influence</div>
                      <div className="text-xl font-bold text-[#86efac] mt-1">
                        {sphereCountries.length} States
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm font-mono tabular-nums border-t border-[#1e2530] pt-4">
                    <div>
                      <span className="text-[#cbd2dc]">Relations with Egypt: </span>
                      <span className={egyptRel.color}>{egyptRel.text}</span>
                    </div>
                    <div>
                      <span className="text-[#cbd2dc]">
                        Relations with {isUSA ? 'USSR' : 'United States'}:{' '}
                      </span>
                      <span className={rivalRel.color}>{rivalRel.text}</span>
                    </div>
                    <div>
                      <span className="text-[#cbd2dc]">Government / Economy: </span>
                      <span className={getGovernmentColor(country.government)}>
                        {formatGovernment(country)}
                      </span>
                      <span className="text-[#64748b]"> · </span>
                      <span className={getEconomyColor(country.economy)}>
                        {country.economy ?? 'Market Economy'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#1e2530] pt-4 text-xs text-[#9aa6b5] leading-relaxed">
                    {profile.title} is an autonomous Cold War superpower competing globally across
                    Europe, Asia, Africa, and the Middle East. Cairo can manage bilateral diplomacy
                    and respond to crises involving {profile.title}, but superpowers cannot be
                    annexed, subverted, or painted into Egypt’s bloc.
                  </div>
                </div>
              )}

              {superpowerTab === 'news' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    News
                  </h3>
                  {countryNewsList.length === 0 ? (
                    <p className="text-sm text-[#9aa6b5] text-center pt-6">
                      No dispatches recorded for {profile.title} yet. Advance turns or conduct
                      diplomacy to populate telex history.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2 text-sm text-[#e6e2d8]">
                      {countryNewsList.map((entry, idx) => (
                        <div key={`${idx}-${entry.slice(0, 18)}`} className="leading-relaxed">
                          * {entry}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {superpowerTab === 'bloc' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    {profile.title} Bloc & Sphere ({blocCountries.length + sphereCountries.length})
                  </h3>

                  <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                    {[...blocCountries, ...sphereCountries].map((member) => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => onSelectCountry?.(member.id)}
                        className="w-full text-left border border-[#222a35] bg-[#0c1017] hover:border-[#8e856d] px-3 py-2 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CountryFlag
                            countryId={member.id}
                            flagVariant={member.flagVariant}
                            emoji={member.flag}
                            state={state}
                            alt={member.name}
                            size="sm"
                          />
                          <span className="font-display text-sm text-[#f2eee4] truncate">
                            {member.name}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[11px] shrink-0 ${
                            member.bloc === blocCode ? 'text-[#fbbf24]' : 'text-[#9aa6b5]'
                          }`}
                        >
                          {member.bloc === blocCode ? 'Full Bloc' : 'Sphere'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {superpowerTab === 'diplomacy' && (
                <div className="space-y-5">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    Cairo–{isUSA ? 'Washington' : 'Moscow'} Channel
                  </h3>

                  <div className="font-mono text-xs text-[#9aa6b5]">
                    Cairo Treasury:{' '}
                    <span className={state.egypt.budget < 0 ? 'text-[#f87171]' : 'text-[#e6e2d8]'}>
                      {state.egypt.budget < 0
                        ? `-$${Math.abs(state.egypt.budget)} (DEBT)`
                        : `$${state.egypt.budget}`}
                      /${getBudgetCap(state)}
                    </span>{' '}
                    · Current Relations:{' '}
                    <span className={egyptRel.color}>{egyptRel.text}</span>
                  </div>

                  <div className="bg-[#0d1118] border border-[#232b36] p-4 space-y-4">
                    <p className="text-xs text-[#cbd2dc] leading-relaxed">
                      Egypt engages {profile.title} through sovereign diplomacy, summit channels,
                      and arms/aid negotiations rather than minor-state subversion or bloc annexation.
                    </p>

                    {isInDebt && (
                      <div className="border border-[#7f2a2a] bg-[#241214] px-3 py-2 text-xs font-mono text-[#fca5a5]">
                        Treasury in Debt (-${Math.abs(state.egypt.budget)}): Diplomatic actions are
                        suspended until Egypt’s balance returns to $0 or higher.
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'improve_relations')}
                        className="flex items-center gap-3 px-4 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#60a5fa] hover:bg-[#1c2838] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Handshake className="w-5 h-5 text-[#93c5fd]" />
                        <div className="text-left">
                          <div className="font-mono text-xs text-[#f2eee4] font-semibold">
                            Dispatch Cairo Envoys ($5)
                          </div>
                          <div className="font-mono text-[10px] text-[#9aa6b5]">
                            Improve diplomatic ties with {profile.title} (+5 Prestige)
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {superpowerTab === 'doctrine' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg tracking-wider text-[#f2eee4] uppercase text-center">
                    Superpower Institutions & Doctrine
                  </h3>

                  <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
                    {profile.traitDetails.map((item) => (
                      <div key={item.title} className="text-sm leading-relaxed">
                        <span className="font-display font-bold uppercase tracking-wide text-[#eab308] mr-2">
                          {item.title}:
                        </span>
                        <span className="text-[#d4d8df]">{item.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Far-Right Vertical Icon Rail */}
            <div className="flex flex-col gap-2.5 pt-2 shrink-0">
              {superpowerTabs.map((tab) => {
                const active = superpowerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSuperpowerTab(tab.id)}
                    title={tab.label}
                    aria-label={tab.label}
                    className={`w-11 h-11 flex items-center justify-center border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5f1e8] bg-[#1a222d] text-[#fbbf24]'
                        : 'border-[#333c4a] bg-[#0c1016] text-[#cbd2dc] hover:text-white hover:border-[#8e856d]'
                    }`}
                  >
                    {tab.icon}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // FOREIGN COUNTRY DOSSIER VIEW
  // Matches CW2 Foreign Country Dossier & Details of the Traits (Images 1 & 4)
  // ------------------------------------------------------------------
  const stab = getStabilityLabel(country.stability);
  const egyptRel = getRelationDescriptor(country.relationWithEgypt);
  const usaRel = getRelationDescriptor(country.relationWithUSA ?? 0);
  const ussrRel = getRelationDescriptor(country.relationWithUSSR ?? 0);
  const colonialMasterFlag =
    country.government === 'Colony' && country.colonialMaster
      ? COLONIAL_MASTER_FLAG_KEYS[country.colonialMaster] ?? null
      : null;
  const oppLabel = getOppositionLabel(country.opposition);
  const countryTraits = country.traits ?? [];
  const activeSpheres = getCountrySpheres(country);
  const guerrillas = getCountryGuerrillas(country);
  const totalGuerrillaStrength = guerrillas.reduce((sum, g) => sum + g.strength, 0);
  const safeGuerrillaIdx = Math.min(
    selectedGuerrillaIdx,
    Math.max(0, guerrillas.length - 1)
  );
  const activeGuerrilla = guerrillas[safeGuerrillaIdx] ?? null;

  const isHostileGuerrilla = Boolean(
    activeGuerrilla &&
      (activeGuerrilla.alignment === 'Royalist' ||
        (activeGuerrilla.alignment === 'Separatist' && country.isProtectorate))
  );

  const handleRunGuerrillaAction = (actionType: GuerrillaActionType) => {
    if (!onGuerrillaAction || !activeGuerrilla) return;
    const report = onGuerrillaAction(country.id, safeGuerrillaIdx, actionType);
    if (report) {
      setActionReport(report);
    }
  };

  const renderGuerrillaTiles = () => (
    <div className="flex flex-wrap gap-3">
      {guerrillas.map((g, idx) => {
        const isAlignedCairo =
          g.alignment === 'Nasserist' ||
          g.alignment === 'Pan-Africanist' ||
          (g.relationWithEgypt ?? 0) >= 40;
        const isTileActive =
          foreignMode === 'guerrillas' && idx === safeGuerrillaIdx;

        return (
          <button
            key={g.id ?? `${g.name}-${idx}`}
            type="button"
            onClick={() => {
              setSelectedGuerrillaIdx(idx);
              setForeignMode('guerrillas');
              setActionReport(null);
            }}
            title={`${g.name} (${g.strength}/${g.maxStrength})`}
            className={`relative flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
              isTileActive ? 'ring-2 ring-[#facc15] p-0.5 bg-[#1b222c]' : ''
            }`}
          >
            {isAlignedCairo && (
              <span
                className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-[#4ade80] border border-[#0b0e14] z-10"
                title="Aligned / Friendly with Cairo"
              />
            )}
            <div className="bg-[#1a222d] border border-[#56606d] p-1 flex items-center justify-center shadow">
              <CountryFlag
                countryId={g.flagVariant ? undefined : country.id}
                flagVariant={g.flagVariant ?? country.flagVariant}
                emoji={g.flag ?? country.flag}
                state={state}
                alt={g.name}
                size="md"
              />
            </div>
            <div className="bg-[#7f1d1d] border border-[#b91c1c] text-[#f5f1e8] font-mono text-[11px] font-bold px-2 leading-tight -mt-0.5 tabular-nums">
              {g.strength}
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-40 bg-[#0b0e14]/88 backdrop-blur-[2px] flex flex-col justify-start overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="country-dossier-title"
    >
      {/* Top Angled Bloc-Colored Banner (Matches Cold War II Country Dossier Screenshot) */}
      <div
        className="relative text-[#f5f1e8] px-6 sm:px-10 pt-4 pb-6 shadow-2xl border-b-2 border-[#161b22]"
        style={{
          ...getCountryBannerStyle(country, state),
          clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)',
        }}
      >
        <div className="pointer-events-none absolute right-0 top-2 w-48 h-10 opacity-35 flex flex-col gap-1.5 items-end">
          <div className="w-40 h-0.5 bg-[#12161c]" />
          <div className="w-28 h-0.5 bg-[#12161c]" />
          <div className="w-44 h-0.5 bg-[#12161c]" />
        </div>

        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 bg-[#1a1f26]/85 border border-[#c8c0ae]/60 p-1.5 shadow-md">
              {colonialMasterFlag && (
                <CountryFlag
                  countryId={colonialMasterFlag.countryId}
                  flagVariant={colonialMasterFlag.flagVariant}
                  state={state}
                  title={`Ruled by ${country.colonialMaster}`}
                  alt={`${country.colonialMaster} flag`}
                  size="md"
                />
              )}
              <CountryFlag
                countryId={country.id}
                flagVariant={country.flagVariant}
                emoji={country.flag}
                state={state}
                alt={country.name}
                size="lg"
              />
            </div>
            <div>
              <h2
                id="country-dossier-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-wider uppercase text-white"
                style={{ textShadow: '0 2px 4px rgba(0,0,0,0.65)' }}
              >
                {country.name}
              </h2>
              <div
                className="font-display text-sm tracking-wider text-[#fdfcf7] uppercase tabular-nums mt-0.5"
                style={{ textShadow: '0 1px 2px rgba(0,0,0,0.65)' }}
              >
                {country.prestigeValue} POINTS · {BLOC_LABEL[country.bloc]}
              </div>
            </div>
          </div>

          {activeSpheres.length > 0 && (
            <div
              className="hidden md:block font-display text-xs tracking-widest uppercase text-[#fdfcf7] bg-[#0b0e14]/55 border border-[#f5f1e8]/30 px-3 py-1"
              style={{ textShadow: '0 1px 2px rgba(0,0,0,0.75)' }}
            >
              Sphere of Influence: {activeSpheres.join(' & ')} (Prestige ×2)
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close country dossier"
            className="w-7 h-7 bg-[#e5dcc5] text-[#14171d] hover:bg-white flex items-center justify-center cursor-pointer shadow z-10"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Main Two-Column Body */}
      <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 flex-1 items-start">
        {/* LEFT COLUMN: Country Metadata OR Guerrilla Details OR Action Aftermath Report */}
        <div className="lg:col-span-5 space-y-5">
          {actionReport ? (
            /* CW2 BEFORE / AFTER ACTION REPORT CARD (Screenshot 3) */
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase text-center">
                {actionReport.category}
              </h3>

              <div className="max-w-[260px] mx-auto border border-[#8e856d] bg-[#0b0e12] aspect-[16/10] overflow-hidden shadow-lg">
                <img
                  src="/src/assets/images/crisis_card_briefing_1797332435174.jpg"
                  alt={actionReport.targetName}
                  className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                />
              </div>

              <div className="space-y-1.5 text-sm text-[#e6e2d8] leading-snug">
                {actionReport.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                {actionReport.warningCountries && actionReport.warningCountries.length > 0 && (
                  <div>
                    <div>
                      These countries believe that your irresponsible behavior will
                      destabilize the region:
                    </div>
                    <div className="text-[#eab308]">
                      {actionReport.warningCountries.join(', ')}
                    </div>
                  </div>
                )}
                <div className="pt-2 font-mono text-sm">
                  <span className="text-[#eab308]">Budget left: </span>
                  <span
                    className={
                      actionReport.budgetLeft < 0
                        ? 'text-[#f87171] tabular-nums'
                        : 'text-[#f2eee4] tabular-nums'
                    }
                  >
                    {actionReport.budgetLeft < 0
                      ? `-$${Math.abs(actionReport.budgetLeft)} (DEBT)`
                      : `$${actionReport.budgetLeft}`}
                  </span>
                </div>
              </div>

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              {/* Side-by-side Before vs After Comparison Boxes */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
                <div className="bg-[#0b0e14]/90 border border-[#222934] p-3 space-y-1">
                  <div className="text-center text-[#cbd2dc] mb-2">Before</div>
                  <div>
                    <span className="text-[#cbd2dc]">Relations With {country.name}: </span>
                    <span className={actionReport.before.relationsWithTargetColor}>
                      {actionReport.before.relationsWithTargetLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#cbd2dc]">Your prestige: </span>
                    <span className="text-[#f2eee4]">{actionReport.before.prestige}</span>
                  </div>
                  {actionReport.before.guerrillaStrength !== undefined && (
                    <div>
                      <span className="text-[#cbd2dc]">Guerrilla strength: </span>
                      <span className="text-[#f2eee4]">
                        {actionReport.before.guerrillaStrength}
                      </span>
                    </div>
                  )}
                </div>

                <div className="bg-[#0b0e14]/90 border border-[#222934] p-3 space-y-1">
                  <div className="text-center text-[#cbd2dc] mb-2">After</div>
                  <div>
                    <span className="text-[#cbd2dc]">Relations With {country.name}: </span>
                    <span className={actionReport.after.relationsWithTargetColor}>
                      {actionReport.after.relationsWithTargetLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#cbd2dc]">Your prestige: </span>
                    <span className="text-[#f2eee4]">{actionReport.after.prestige}</span>
                  </div>
                  {actionReport.after.guerrillaStrength !== undefined && (
                    <div>
                      <span className="text-[#cbd2dc]">Guerrilla strength: </span>
                      <span className="text-[#f2eee4]">
                        {actionReport.after.guerrillaStrength}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setActionReport(null)}
                  aria-label="Close action report"
                  className="w-6 h-6 bg-[#e5dcc5] text-[#14171d] hover:bg-white flex items-center justify-center font-bold text-xs cursor-pointer shadow"
                >
                  ×
                </button>
              </div>
            </div>
          ) : foreignMode === 'guerrillas' && activeGuerrilla ? (
            /* CW2 GUERRILLA LEFT DOSSIER (Screenshot 2) */
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-[#1a222d] border border-[#56606d] p-1 flex items-center justify-center shadow">
                  <CountryFlag
                    countryId={activeGuerrilla.flagVariant ? undefined : country.id}
                    flagVariant={activeGuerrilla.flagVariant ?? country.flagVariant}
                    emoji={activeGuerrilla.flag ?? country.flag}
                    state={state}
                    alt={activeGuerrilla.name}
                    size="md"
                  />
                </div>
                <div className="text-lg font-medium text-[#f2eee4]">{activeGuerrilla.name}</div>
              </div>

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              <div className="space-y-1 text-sm tabular-nums">
                <div>
                  <span className="text-[#cbd2dc]">Armed Force: </span>
                  <span className="text-[#f2eee4]">{activeGuerrilla.strength}</span>
                </div>
                <div>
                  <span className="text-[#cbd2dc]">Armed Force Maximum Potential: </span>
                  <span className="text-[#f2eee4]">{activeGuerrilla.maxStrength}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[#cbd2dc]">Relations With Egypt: </span>
                  <span className={getRelationDescriptor(activeGuerrilla.relationWithEgypt ?? 20).color}>
                    {getRelationDescriptor(activeGuerrilla.relationWithEgypt ?? 20).text}
                  </span>
                </div>
                <div>
                  <span className="text-[#cbd2dc]">Relations With United States: </span>
                  <span className={getRelationDescriptor(activeGuerrilla.relationWithUSA ?? -25).color}>
                    {getRelationDescriptor(activeGuerrilla.relationWithUSA ?? -25).text}
                  </span>
                </div>
                <div>
                  <span className="text-[#cbd2dc]">Relations With USSR: </span>
                  <span className={getRelationDescriptor(activeGuerrilla.relationWithUSSR ?? 25).color}>
                    {getRelationDescriptor(activeGuerrilla.relationWithUSSR ?? 25).text}
                  </span>
                </div>
              </div>

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              {/* Guerrilla Traits Breakdown */}
              <div className="space-y-3 text-sm leading-snug">
                {activeGuerrilla.coalitionWith && (
                  <div>
                    <div className="text-[#eab308]">
                      Coalition: {activeGuerrilla.coalitionWith}
                    </div>
                    <div className="text-[#e6e2d8]">
                      This movement is part of a coalition of guerrillas against the
                      government. It will be on the offensive more often.
                    </div>
                  </div>
                )}

                {(activeGuerrilla.traits && activeGuerrilla.traits.length > 0
                  ? activeGuerrilla.traits
                  : ['Rural Guerrilla', activeGuerrilla.alignment]
                ).map((trait) => (
                  <div key={trait}>
                    <span className={`font-medium mr-1.5 ${getTraitColor(trait)}`}>{trait}:</span>
                    <span className="text-[#e6e2d8]">
                      {GUERRILLA_TRAIT_DESCRIPTIONS[trait] ??
                        `Active operational doctrine shaping this movement’s insurgency inside ${country.name}.`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* STANDARD COUNTRY LEFT METADATA (Screenshot 1) */
            <>
              {/* 2x2 Core Metadata */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <div className="font-display text-sm tracking-wider text-[#f2eee4] uppercase">
                    Government
                  </div>
                  <div className={`text-sm mt-0.5 ${getGovernmentColor(country.government)}`}>
                    {formatGovernment(country)}
                  </div>
                </div>
                <div>
                  <div className="font-display text-sm tracking-wider text-[#f2eee4] uppercase">
                    Economy
                  </div>
                  <div className={`text-sm mt-0.5 ${getEconomyColor(country.economy)}`}>
                    {country.economy ?? 'Market Economy'}
                  </div>
                </div>
                <div>
                  <div className="font-display text-sm tracking-wider text-[#f2eee4] uppercase">
                    Wealth
                  </div>
                  <div className={`text-sm mt-0.5 ${getWealthColor(country.wealth)}`}>
                    {country.wealth === 'Third World' ? 'Third-world' : country.wealth}
                  </div>
                </div>
                <div>
                  <div className="font-display text-sm tracking-wider text-[#f2eee4] uppercase">
                    Stability
                  </div>
                  <div className={`text-sm mt-0.5 tabular-nums ${stab.color}`}>
                    {stab.text} ({country.stability}/10)
                  </div>
                </div>
              </div>

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              {/* Traits & Special Status */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setActionReport(null);
                    setForeignMode((m) => (m === 'traits' ? 'actions' : 'traits'));
                  }}
                  title="Click to inspect Details of the Traits"
                  className="text-sm leading-relaxed text-left w-full rounded-sm px-1.5 py-1 -mx-1.5 hover:bg-[#161c25]/80 transition-colors cursor-pointer"
                >
                  <span className="font-display tracking-wider text-[#f2eee4] uppercase mr-2">
                    Traits:
                  </span>
                  {countryTraits.length > 0 ? (
                    <span>
                      {countryTraits.map((trait, idx) => (
                        <React.Fragment key={trait}>
                          <span className={getTraitColor(trait)}>{trait}</span>
                          {idx < countryTraits.length - 1 && (
                            <span className="text-[#9aa6b5]">, </span>
                          )}
                        </React.Fragment>
                      ))}
                    </span>
                  ) : (
                    <span className="text-[#9aa6b5]">Standard Sovereignty</span>
                  )}
                </button>

                {country.contestation && (
                  <div className="text-xs font-mono text-[#fbbf24]">
                    Ideological Contestation: {country.contestation}
                  </div>
                )}
                {(country.hasDefenseTreaty ||
                  country.hasEconomicTreaty ||
                  activeSpheres.length > 0 ||
                  country.isProtectorate) && (
                  <div className="text-xs font-mono text-[#93c5fd]">
                    {[
                      country.isProtectorate ? 'UAR Protectorate' : null,
                      activeSpheres.length > 0
                        ? `Sphere${activeSpheres.length > 1 ? 's' : ''}: ${activeSpheres.join(' + ')} (Prestige ×2)`
                        : null,
                      country.hasDefenseTreaty ? 'Defense Treaty' : null,
                      country.hasEconomicTreaty ? 'Economic Treaty' : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                )}
              </div>

              {country.isProtectorate && (
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                    <span className="text-[#fbbf24]">UAR Provincial Neglect</span>
                    <span
                      className={country.neglect >= 70 ? 'text-[#f87171]' : 'text-[#e5dcc5]'}
                    >
                      {country.neglect}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1f2631]">
                    <div
                      className={`h-full ${
                        country.neglect >= 70 ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'
                      }`}
                      style={{ width: `${country.neglect}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              {/* Relations, Opposition Controlled By & Armed Forces */}
              <div className="space-y-1.5 text-sm font-mono tabular-nums">
                <div>
                  <span className="text-[#cbd2dc]">Relations with United States: </span>
                  <span className={usaRel.color}>{usaRel.text}</span>
                </div>
                <div>
                  <span className="text-[#cbd2dc]">Relations with USSR: </span>
                  <span className={ussrRel.color}>{ussrRel.text}</span>
                </div>
                <div>
                  <span className="text-[#cbd2dc]">Relations with Egypt: </span>
                  <span className={egyptRel.color}>{egyptRel.text}</span>
                </div>
                {oppLabel && (
                  <div>
                    <span className="text-[#cbd2dc]">Opposition Controlled By: </span>
                    <span className="text-[#d9877b]">{oppLabel}</span>
                  </div>
                )}
                <div className="pt-1">
                  <span className="text-[#cbd2dc]">Armed Forces: </span>
                  <span className="text-[#f2eee4]">
                    {country.armedForces ?? 1} / ({country.maxArmedForces ?? 20}max)
                  </span>
                </div>
              </div>

              {/* Brass divider with dot */}
              <div className="relative flex items-center justify-center py-1">
                <div className="w-full h-px bg-[#a38b66]/80" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#e5dcc5] absolute" />
              </div>

              {/* GUERRILLAS AND ARMED GROUPS SECTION (Screenshot 1) */}
              {guerrillas.length > 0 ? (
                <div className="space-y-3">
                  <div className="font-display text-sm tracking-wider text-[#f2eee4] uppercase tabular-nums">
                    Guerrillas and Armed Groups:{' '}
                    <span className="ml-2 text-[#f2eee4]">{totalGuerrillaStrength}</span>
                  </div>
                  {renderGuerrillaTiles()}
                </div>
              ) : (
                <div className="text-xs text-[#b5bec9] leading-relaxed max-h-40 overflow-y-auto pr-2">
                  <FormattedGameText text={country.summary} state={state} />
                </div>
              )}
            </>
          )}
        </div>

        {/* RIGHT COLUMN: Actions / News / Traits Details / Guerrillas & Armed Groups */}
        <div className="lg:col-span-7 flex gap-3 items-start">
          <div className="flex-1">
            {foreignMode === 'news' ? (
              <div className="bg-[#06080b]/96 border border-[#242b35] p-6 space-y-5 shadow-2xl min-h-[380px] max-h-[460px] overflow-y-auto pr-3">
                <h3 className="font-display text-base tracking-wider text-[#f2eee4] uppercase text-center">
                  News
                </h3>
                {(state.countryNews?.[country.id] ?? []).length === 0 ? (
                  <p className="text-sm text-[#9aa6b5] text-center pt-6">
                    No telex dispatches or actions recorded for {country.name} yet.
                  </p>
                ) : (
                  <div className="space-y-2 text-sm text-[#e6e2d8] leading-relaxed">
                    {(state.countryNews?.[country.id] ?? []).map((entry, idx) => (
                      <div key={`${idx}-${entry.slice(0, 18)}`}>* {entry}</div>
                    ))}
                  </div>
                )}
              </div>
            ) : foreignMode === 'traits' ? (
              <div className="bg-[#06080b]/96 border border-[#242b35] p-6 space-y-5 shadow-2xl max-h-[460px] overflow-y-auto pr-3">
                <h3 className="font-display text-base tracking-wider text-[#f2eee4] uppercase text-center">
                  Details of the Traits
                </h3>

                {country.alertNote && (
                  <div className="border-b border-[#222933] pb-3 text-xs text-[#fbbf24]">
                    <span className="font-display uppercase tracking-wider mr-2">
                      Intelligence Alert:
                    </span>
                    <FormattedGameText text={country.alertNote} state={state} />
                  </div>
                )}

                {countryTraits.length === 0 ? (
                  <p className="text-sm text-[#cbd2dc]">
                    {country.name} maintains standard sovereignty with no specialized regional
                    traits.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {countryTraits.map((trait) => (
                      <div key={trait} className="text-sm leading-relaxed">
                        <span
                          className={`font-display font-bold uppercase tracking-wide mr-2 ${getTraitColor(
                            trait
                          )}`}
                        >
                          {trait}:
                        </span>
                        <span className="text-[#d4d8df]">
                          <FormattedGameText text={getCountryTraitDescription(trait)} state={state} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : foreignMode === 'guerrillas' ? (
              /* CW2 GUERRILLA RIGHT PANE (Screenshots 2 & 3) */
              <div className="space-y-6 pt-2">
                <div className="text-center text-sm tracking-wide text-[#e6e2d8]">
                  guerrillas and armed groups
                </div>

                {isInDebt && (
                  <div className="border border-[#7f2a2a] bg-[#241214] px-3 py-2 text-xs font-mono text-[#fca5a5]">
                    Treasury in Debt (-${Math.abs(state.egypt.budget)}): Guerrilla and covert
                    actions are suspended until Egypt’s balance returns to $0 or higher.
                  </div>
                )}

                {guerrillas.length === 0 ? (
                  <div className="border border-[#2b3442] bg-[#12161d] p-5 text-center space-y-3">
                    <p className="text-sm text-[#cbd2dc]">
                      No active armed guerrillas currently operate inside {country.name}.
                    </p>
                    <button
                      type="button"
                      disabled={isInDebt}
                      title={debtTooltip}
                      onClick={() => onAction(country.id, 'fund_guerrilla')}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#5c4125] bg-[#241d15] hover:border-[#fbbf24] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed text-xs font-mono text-[#fde68a] cursor-pointer"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>Organize Nasserist / Liberation Guerrilla ($10)</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-center">{renderGuerrillaTiles()}</div>

                    {activeGuerrilla && (
                      <div className="pt-4 space-y-5">
                        <div className="bg-[#1b2028]/70 border-y border-[#2d3542] py-1.5 text-center text-base font-medium text-[#f2eee4]">
                          {activeGuerrilla.name}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                          {/* Button 1: Establish Contact OR Counter-Insurgency ($5) */}
                          <button
                            type="button"
                            disabled={isInDebt}
                            onClick={() => handleRunGuerrillaAction('contact_or_suppress')}
                            title={
                              debtTooltip ??
                              (isHostileGuerrilla
                                ? 'Counter-Insurgency Strike ($5)'
                                : 'Establish Direct Liaison with Guerrilla ($5)')
                            }
                            className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#60a5fa] hover:bg-[#1c2838] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[96px]"
                          >
                            <div className="relative">
                              <Users
                                className={`w-6 h-6 ${
                                  isHostileGuerrilla ? 'text-[#f87171]' : 'text-[#93c5fd]'
                                }`}
                              />
                              <span className="absolute -bottom-1 -right-2.5 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                                $5
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#e6e2d8] mt-1">
                              {isHostileGuerrilla ? 'Counter-Raid' : 'Liaison'}
                            </span>
                          </button>

                          {/* Button 2: Small Arms Aid ($5) */}
                          <button
                            type="button"
                            disabled={isInDebt}
                            onClick={() => handleRunGuerrillaAction('aid_small')}
                            title={debtTooltip ?? 'Small Arms Delivery ($5)'}
                            className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#f59e0b] hover:bg-[#241d15] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[96px]"
                          >
                            <div className="relative">
                              <Coins className="w-6 h-6 text-[#e5dcc5]" />
                              <span className="absolute -bottom-1 -right-2.5 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                                $5
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#e6e2d8] mt-1">
                              Small Arms
                            </span>
                          </button>

                          {/* Button 3: Medium Arms Aid ($10) */}
                          <button
                            type="button"
                            disabled={isInDebt}
                            onClick={() => handleRunGuerrillaAction('aid_medium')}
                            title={debtTooltip ?? 'Medium Arms Shipment ($10)'}
                            className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#f59e0b] hover:bg-[#241d15] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[96px]"
                          >
                            <div className="relative">
                              <Coins className="w-6 h-6 text-[#fde68a]" />
                              <span className="absolute -bottom-1 -right-3 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                                $10
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#e6e2d8] mt-1">
                              Arms Convoy
                            </span>
                          </button>

                          {/* Button 4: Heavy Arms Aid ($25) */}
                          <button
                            type="button"
                            disabled={isInDebt}
                            onClick={() => handleRunGuerrillaAction('aid_heavy')}
                            title={debtTooltip ?? 'Heavy Weapons Airlift ($25)'}
                            className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#ef4444] hover:bg-[#29191c] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[96px]"
                          >
                            <div className="relative">
                              <ShieldAlert className="w-6 h-6 text-[#fbbf24]" />
                              <span className="absolute -bottom-1 -right-3 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                                $25
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#e6e2d8] mt-1">
                              Heavy Airlift
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div>
                <div className="font-mono text-xs text-[#9aa6b5] mb-3">
                  Cairo Treasury:{' '}
                  <span className={state.egypt.budget < 0 ? 'text-[#f87171]' : 'text-[#e6e2d8]'}>
                    {state.egypt.budget < 0
                      ? `-$${Math.abs(state.egypt.budget)} (DEBT)`
                      : `$${state.egypt.budget}`}
                    /${getBudgetCap(state)}
                  </span>{' '}
                  · Prestige: {state.egypt.prestige}
                </div>

                {isInDebt && (
                  <div className="mb-4 border border-[#7f2a2a] bg-[#241214] px-3 py-2 text-xs font-mono text-[#fca5a5]">
                    Treasury in Debt (-${Math.abs(state.egypt.budget)}): All diplomatic, aid,
                    covert, and military actions on the country screen are suspended until Egypt’s
                    balance recovers to $0 or above.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                  {/* ECONOMIC AID */}
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase mb-3">
                      Economic Aid
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'economic_aid')}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#d97706] hover:bg-[#1e2633] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <Coins className="w-6 h-6 text-[#e5dcc5]" />
                          <span className="absolute -bottom-1 -right-2.5 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                            $5
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          Economic Aid
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAction(country.id, 'sign_economic_treaty')}
                        disabled={isInDebt || Boolean(country.hasEconomicTreaty)}
                        title={debtTooltip}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#34d399] hover:bg-[#1a2923] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <Handshake className="w-6 h-6 text-[#86efac]" />
                          <span className="absolute -bottom-1 -right-2.5 bg-[#2d7a58] text-white font-mono text-[10px] font-bold px-1">
                            $5
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          {country.hasEconomicTreaty ? 'Trade Signed' : 'Economic Pact'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* DIPLOMACY */}
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase mb-3">
                      Diplomacy
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'improve_relations')}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#60a5fa] hover:bg-[#1c2838] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <Handshake className="w-6 h-6 text-[#93c5fd]" />
                          <span className="absolute -bottom-1 -right-2.5 bg-[#3168b0] text-white font-mono text-[10px] font-bold px-1">
                            $5
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          Improve Ties
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAction(country.id, 'sign_defense_treaty')}
                        disabled={isInDebt || Boolean(country.hasDefenseTreaty)}
                        title={debtTooltip}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#34d399] hover:bg-[#1a2923] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <ShieldAlert className="w-6 h-6 text-[#86efac]" />
                          <span className="absolute -bottom-1 -right-2.5 bg-[#2d7a58] text-white font-mono text-[10px] font-bold px-1">
                            $5
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          {country.hasDefenseTreaty ? 'Defense Active' : 'Defense Pact'}
                        </span>
                      </button>

                      {country.isProtectorate && (
                        <button
                          type="button"
                          onClick={() => onAction(country.id, 'uar_speak_to_people')}
                          disabled={isInDebt || state.speakUsedThisTurn}
                          title={debtTooltip}
                          className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#5e4d2d] bg-[#241e14] hover:border-[#fbbf24] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                        >
                          <Users className="w-6 h-6 text-[#fde68a]" />
                          <span className="font-mono text-[11px] text-[#fde68a] mt-1">
                            {state.speakUsedThisTurn ? 'Spoke This Mo' : 'Speak to People'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* MILITARY AID */}
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase mb-3">
                      Military Aid
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'fund_guerrilla')}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#f59e0b] hover:bg-[#241d15] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <ShieldAlert className="w-6 h-6 text-[#fbbf24]" />
                          <span className="absolute -bottom-1 -right-3 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                            $10
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          Arm Guerrillas
                        </span>
                      </button>

                      {country.isProtectorate && (
                        <button
                          type="button"
                          disabled={isInDebt}
                          title={debtTooltip}
                          onClick={() => onAction(country.id, 'uar_create_militia')}
                          className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#5e4d2d] bg-[#241e14] hover:border-[#fbbf24] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                        >
                          <div className="relative">
                            <Users className="w-6 h-6 text-[#fde68a]" />
                            <span className="absolute -bottom-1 -right-2.5 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                              $5
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-[#fde68a] mt-1">
                            UAR Militia
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* SUBVERSION */}
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase mb-3">
                      Subversion
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'create_opposition')}
                        className="flex flex-col items-center gap-1.5 px-3 py-2.5 border border-[#323d4d] bg-[#161c25] hover:border-[#ef4444] hover:bg-[#29191c] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer min-w-[116px]"
                      >
                        <div className="relative">
                          <Users className="w-6 h-6 text-[#fca5a5]" />
                          <span className="absolute -bottom-1 -right-2.5 bg-[#c63527] text-white font-mono text-[10px] font-bold px-1">
                            $5
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#e6e2d8] mt-1">
                          Opposition Cell
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* MILITARY ACTION */}
                  <div className="sm:col-span-2">
                    <h3 className="font-display text-lg font-bold tracking-wider text-[#f2eee4] uppercase mb-3">
                      Military Action
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isInDebt}
                        title={debtTooltip}
                        onClick={() => onAction(country.id, 'invade_or_pressure')}
                        className="flex items-center gap-3 px-4 py-2.5 border border-[#7f2a2a] bg-[#2a1416] hover:bg-[#3d1b1e] disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Swords className="w-5 h-5 text-[#fca5a5]" />
                        <div className="text-left">
                          <div className="font-mono text-xs text-[#fee2e2] font-semibold">
                            Border Pressure ($10 · -1 DEFCON)
                          </div>
                          <div className="font-mono text-[10px] text-[#fca5a5]/80">
                            Requires shared border, UAR neighbor, or Pan-Arab supremacy
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right-Edge Vertical Icon Buttons: Country News + Dedicated Traits Details + Raised Fist Guerrillas */}
          <div className="flex flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActionReport(null);
                setForeignMode((m) => (m === 'news' ? 'actions' : 'news'));
              }}
              title={
                foreignMode === 'news'
                  ? 'Back to Diplomatic & Military Actions'
                  : 'News (Past Telex Events & Actions)'
              }
              aria-label={foreignMode === 'news' ? 'Show actions' : 'Country news'}
              className={`p-2 border transition-colors cursor-pointer ${
                foreignMode === 'news'
                  ? 'border-[#f5f1e8] bg-[#1a222d] text-[#fbbf24]'
                  : 'border-[#4a4438] bg-[#1a2029] text-[#e5dcc5] hover:text-white'
              }`}
            >
              <Newspaper className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActionReport(null);
                setForeignMode((m) => (m === 'traits' ? 'actions' : 'traits'));
              }}
              title={
                foreignMode === 'traits'
                  ? 'Back to Diplomatic & Military Actions'
                  : 'Details of the Traits'
              }
              aria-label={foreignMode === 'traits' ? 'Show actions' : 'Details of the traits'}
              className={`p-2 border transition-colors cursor-pointer ${
                foreignMode === 'traits'
                  ? 'border-[#f5f1e8] bg-[#1a222d] text-[#fbbf24]'
                  : 'border-[#4a4438] bg-[#1a2029] text-[#e5dcc5] hover:text-white'
              }`}
            >
              <Tags className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActionReport(null);
                setForeignMode((m) => (m === 'guerrillas' ? 'actions' : 'guerrillas'));
              }}
              title={
                foreignMode === 'guerrillas'
                  ? 'Back to Country Actions'
                  : 'Guerrillas and Armed Groups'
              }
              aria-label="Guerrillas and armed groups"
              className={`p-2 border transition-colors cursor-pointer ${
                foreignMode === 'guerrillas'
                  ? 'border-[#f5f1e8] bg-[#291714] text-[#fb923c]'
                  : guerrillas.length > 0
                    ? 'border-[#7c3d22] bg-[#1f1512] text-[#fb923c] hover:text-white'
                    : 'border-[#4a4438] bg-[#1a2029] text-[#9aa6b5] hover:text-white'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M9 3c-1.1 0-2 .9-2 2v4H6.5C5.67 9 5 9.67 5 10.5V14c0 2.21 1.79 4 4 4h1v3h5v-3h.5c1.93 0 3.5-1.57 3.5-3.5V9.5C19 8.67 18.33 8 17.5 8H17V5.5C17 4.67 16.33 4 15.5 4S14 4.67 14 5.5V4.5C14 3.67 13.33 3 12.5 3S11 3.67 11 4.5V5c0-1.1-.9-2-2-2zm0 2v4h1V5.5C10 5.22 9.78 5 9.5 5H9zm3 0v4h1V4.5c0-.28-.22-.5-.5-.5s-.5.22-.5.5V5zm3 .5V9h1V5.5c0-.28-.22-.5-.5-.5s-.5.22-.5.5zM8 11h8v2H8v-2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
