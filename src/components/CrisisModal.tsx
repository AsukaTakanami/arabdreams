import React, { useEffect, useMemo, useState } from 'react';
import { getBudgetCap } from '../engine/gameEngine';
import { EventChoice, GameState, HistoricalEvent } from '../types/game';
import { CountryFlag } from './CountryFlag';
import { FormattedGameText } from './FormattedGameText';

interface CrisisModalProps {
  event: HistoricalEvent;
  state: GameState;
  onSelectChoice: (choice: EventChoice) => void;
}

const CHOICE_GRADIENT_BLUE =
  'linear-gradient(90deg, #7aa7cf 0%, #cce2f2 50%, #7aa7cf 100%)';
const CHOICE_GRADIENT_GREEN =
  'linear-gradient(90deg, #62bf89 0%, #b5edd0 50%, #62bf89 100%)';
const CHOICE_GRADIENT_ORANGE =
  'linear-gradient(90deg, #cf8e63 0%, #f1ceb3 50%, #cf8e63 100%)';
const CHOICE_GRADIENT_PURPLE =
  'linear-gradient(90deg, #a18cc7 0%, #ddd2f0 50%, #a18cc7 100%)';

const HISTORICAL_CHOICE_IDS = new Set([
  'naguib_must_go',
  'bring_naguib_back',
  'unleash_fedayeen',
  'reject_baghdad_pact',
  'accept_czech_arms',
  'nationalize_canal_now',
  'nationalize_canal_bp',
  'never_give_in',
  'cave_to_soviets',
  'turn_blind_eye_amer',
  'decline_ganefo',
  'sign_syria_pact_1966',
  'expel_unef_now',
  'block_tiran_straits',
  'wait_for_israel',
  'nasser_stays_1967',
  'asu_further_discussions',
  'accept_soviet_help_1967',
  'grant_soviet_bases',
  'scrap_helwan_300',
  'accept_rogers_plan',
  'keep_sadat_vp',
  'oau_yes',
  'sand_war_lots',
  'algeria_accept_peace',
  'soviet_aid_sudan_yes',
  'bombing_biafra',
  'syria_crisis_send_contingent',
  'unify_syria_yes',
  'syria_neg_our_terms',
  'uas_accept_confederation',
  'sarraj_keep',
  'mend_fences_monarchies',
  'ban_gebelawi',
  'syria_econ_nationalize',
  'conakry_silent',
  'kuwait_defend',
  'syria_coup_call_off',
  'doubts_stay_pan_arab',
  'yemen_spiral_troops',
  'yemen_un_refuse',
  'ramadan_attack',
  'haradh_attack',
  'yemen_resume_bombing',
  'yemen_call_soviets',
  'sallal_stand_back',
  'aden_aid_light',
  'tripartite_inflexible',
  'syrian_crackdown_break',
  'call_arab_summit',
  'fyp1_heavy',
  'fyp2_heavy',
  'fyp2_annual',
  'prague_neutral',
]);

const RNG_OUTCOME_KEYS = new Set([
  'black_arrow_attack',
  'suez_world_reaction',
  'ussr_suez_volunteers',
  'amer_standoff_resolve',
  'operation_fajr_strike',
  'wait_1967_crisis',
  'six_day_land_war',
  'uas_total_integration_gamble',
  'west_bank_showdown_check',
  'west_bank_war_check',
  'west_bank_all_fronts_check',
  'kurdish_question_crackdown',
  'qasim_kuwait_gamble',
  'haradh_offensive_roll',
  'yemen_1965_talks_roll',
  'yemen_referendum_outcome',
  'syrian_crackdown_plead',
  'nkrumah_support_roll',
  'peace_villages_roll',
  'sudan_communist_coup_roll',
  'sudan_escape_fight_roll',
  'unite_sudan_roll',
  'biafra_bombing_roll',
  'abu_dhabi_military_roll',
  'america_visit_both_roll',
  'fajr_usa_strike_roll',
]);

function classifyChoice(choice: EventChoice): {
  isEndGame: boolean;
  isHistorical: boolean;
  isRng: boolean;
  background: string;
} {
  const isEndGame =
    Boolean(choice.effects.endGameStatus) ||
    Boolean(choice.effects.setFlags?.includes('zero_popularity_coup'));
  const isHistorical =
    HISTORICAL_CHOICE_IDS.has(choice.id) ||
    choice.effectsText.some((line) => /\(historical choice\)/i.test(line));
  const isRng =
    Boolean(
      choice.effects.conditionalOutcomeKey &&
        RNG_OUTCOME_KEYS.has(choice.effects.conditionalOutcomeKey)
    ) ||
    Boolean(
      choice.effects.setFlags?.some((f) =>
        ['fajr_launched', 'waited_1967', 'amer_confronted_1962', 'nakba_usa_month2_wait'].includes(
          f
        )
      )
    );

  // Precedence: Game-Ending (purple) > Historical (green, even if also RNG) > RNG (orange) > Default (blue)
  let background = CHOICE_GRADIENT_BLUE;
  if (isEndGame) {
    background = CHOICE_GRADIENT_PURPLE;
  } else if (isHistorical) {
    background = CHOICE_GRADIENT_GREEN;
  } else if (isRng) {
    background = CHOICE_GRADIENT_ORANGE;
  }

  return { isEndGame, isHistorical, isRng, background };
}

function formatPolicyTitle(id: string): string {
  return id
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function isChoiceVisible(choice: EventChoice, state: GameState): boolean {
  if (choice.requiresFlags && !choice.requiresFlags.every((f) => state.flags.includes(f))) {
    return false;
  }
  if (choice.forbidsFlags && choice.forbidsFlags.some((f) => state.flags.includes(f))) {
    return false;
  }
  if (
    choice.requiresTraits &&
    !choice.requiresTraits.every((t) => state.egypt.traits.includes(t))
  ) {
    return false;
  }
  if (
    choice.forbidsTraits &&
    choice.forbidsTraits.some((t) => state.egypt.traits.includes(t))
  ) {
    return false;
  }
  if (choice.minPopularity !== undefined && state.egypt.popularity < choice.minPopularity) {
    return false;
  }
  if (choice.maxPopularity !== undefined && state.egypt.popularity > choice.maxPopularity) {
    return false;
  }
  if (
    choice.minThirdWorld !== undefined &&
    state.egypt.thirdWorldScore < choice.minThirdWorld
  ) {
    return false;
  }
  if (
    choice.maxThirdWorld !== undefined &&
    state.egypt.thirdWorldScore > choice.maxThirdWorld
  ) {
    return false;
  }
  if (
    choice.minMilitary !== undefined &&
    state.egypt.militaryCompetence < choice.minMilitary
  ) {
    return false;
  }
  if (choice.requiresForeignPolicy && state.foreignPolicy !== choice.requiresForeignPolicy) {
    return false;
  }
  if (choice.forbidsForeignPolicy && state.foreignPolicy === choice.forbidsForeignPolicy) {
    return false;
  }
  if (choice.requiresSocietyPolicy && state.societyPolicy !== choice.requiresSocietyPolicy) {
    return false;
  }
  if (choice.forbidsSocietyPolicy && state.societyPolicy === choice.forbidsSocietyPolicy) {
    return false;
  }
  if (choice.requiresEconomicPolicy && state.economicPolicy !== choice.requiresEconomicPolicy) {
    return false;
  }
  if (choice.forbidsEconomicPolicy && state.economicPolicy === choice.forbidsEconomicPolicy) {
    return false;
  }
  if (
    choice.requiresProtectorates &&
    !choice.requiresProtectorates.every((cid) => state.countries[cid]?.isProtectorate)
  ) {
    return false;
  }
  if (
    choice.forbidsProtectorates &&
    choice.forbidsProtectorates.some((cid) => state.countries[cid]?.isProtectorate)
  ) {
    return false;
  }
  if (
    choice.requiresDefenseTreaties &&
    !choice.requiresDefenseTreaties.every(
      (cid) => state.countries[cid]?.hasDefenseTreaty || state.countries[cid]?.isProtectorate
    )
  ) {
    return false;
  }
  if (
    choice.requiresCountryIds &&
    !choice.requiresCountryIds.every((cid) => Boolean(state.countries[cid]))
  ) {
    return false;
  }
  return true;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({
  event,
  state,
  onSelectChoice,
}) => {
  const [hoveredChoice, setHoveredChoice] = useState<EventChoice | null>(null);
  const [resolvedChoice, setResolvedChoice] = useState<EventChoice | null>(null);
  const [showHelpers, setShowHelpers] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  useEffect(() => {
    setHoveredChoice(null);
    setResolvedChoice(null);
    setShowHelpers(false);
    setImgFailed(false);
  }, [event.id]);

  const visibleChoices = useMemo(() => {
    const filtered = event.choices.filter((c) => isChoiceVisible(c, state));
    return filtered.length > 0 ? filtered : event.choices;
  }, [event.choices, state]);

  const imagePath =
    event.imageVariant === 'warroom'
      ? '/src/assets/images/coldwar_title_warroom_1797332436719.jpg'
      : '/src/assets/images/crisis_card_briefing_1797332435174.jpg';

  const playerBudget = state.egypt.budget;
  const budgetCap = getBudgetCap(state);
  const playerPrestige = state.egypt.prestige;

  const renderEffectLine = (line: string, key: number) => {
    const isHistorical = line.toLowerCase().includes('(historical choice)');
    return (
      <div key={key} className={isHistorical ? 'text-[#22c55e]' : undefined}>
        <FormattedGameText text={line} state={state} />
      </div>
    );
  };

  const activeTitle = resolvedChoice?.aftermathTitle ?? event.title;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070a0f]/86 backdrop-blur-[1.5px] flex flex-col items-center p-4 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cw-event-title"
    >
      <div className="my-auto w-full flex flex-col items-center">
        {/* Centered Tall Condensed Uppercase Title with Active National Flag */}
        <div className="flex items-center justify-center gap-4 mb-6 max-w-4xl">
          <CountryFlag
            countryId="egypt"
            flagVariant={state.egypt.flagVariant}
            state={state}
            alt={state.egypt.nationName}
            size="lg"
          />
          <h2
            id="cw-event-title"
            className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-[#f5f1e8] uppercase text-center drop-shadow"
          >
            <FormattedGameText text={activeTitle} state={state} />
          </h2>
        </div>

        {/* 2-Column Cold War II Event Body */}
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Framed Archival Photo + Clickable Decision Helpers */}
          <div className="lg:col-span-6">
            <div className="relative border border-[#c3cdd9] bg-[#0b0e12] aspect-[16/10] overflow-hidden shadow-2xl">
              {!imgFailed ? (
                <img
                  src={imagePath}
                  alt={activeTitle}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1f2733] to-[#11151b]" />
              )}
              <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.65) 2px, rgba(0,0,0,0.65) 4px)',
                }}
              />
            </div>

            {!resolvedChoice && (
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => setShowHelpers((s) => !s)}
                  className="text-xs text-[#c7ccd4] hover:text-[#f5f1e8] underline-offset-2 hover:underline cursor-pointer text-left"
                >
                  Decision helpers: click to access more datas for an informed choice
                </button>

                {showHelpers && (
                  <div className="mt-2.5 bg-[#080b10]/95 border border-[#2b3442] p-3.5 text-xs font-mono tabular-nums space-y-2 shadow-xl">
                    <div className="font-display text-[11px] tracking-wider uppercase text-[#c9b99b] border-b border-[#222933] pb-1">
                      Cairo Intelligence Briefing · {state.egypt.leaderName}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      <div>
                        <span className="text-[#8f9cab] block">Treasury</span>
                        <span
                          className={
                            playerBudget < 0
                              ? 'text-[#f87171] font-semibold'
                              : 'text-[#f5f1e8] font-semibold'
                          }
                        >
                          {playerBudget < 0 ? `-$${Math.abs(playerBudget)}` : `$${playerBudget}`}/$
                          {budgetCap}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">Prestige</span>
                        <span className="text-[#fbbf24] font-semibold">{playerPrestige}</span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">Popularity</span>
                        <span
                          className={
                            state.egypt.popularity <= 20
                              ? 'text-[#f87171] font-semibold'
                              : 'text-[#4ade80] font-semibold'
                          }
                        >
                          {state.egypt.popularity}/100
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">3rd World</span>
                        <span className="text-[#93c5fd] font-semibold">
                          {state.egypt.thirdWorldScore > 0
                            ? `+${state.egypt.thirdWorldScore}`
                            : state.egypt.thirdWorldScore}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">Ikhwan</span>
                        <span className="text-[#fca5a5]">{state.egypt.ikhwanStrength}/20</span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">Army</span>
                        <span className="text-[#e6e2d8]">{state.egypt.militaryCompetence}/10</span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">DEFCON</span>
                        <span className="text-[#fbbf24]">Level {state.defcon}</span>
                      </div>
                      <div>
                        <span className="text-[#8f9cab] block">Development</span>
                        <span className="text-[#34d399]">{Math.round(state.egypt.development)}</span>
                      </div>
                    </div>
                    <div className="pt-1.5 border-t border-[#222933] text-[11px] text-[#9aa6b5]">
                      Doctrine: {formatPolicyTitle(state.foreignPolicy)} ·{' '}
                      {formatPolicyTitle(state.societyPolicy)} ·{' '}
                      {formatPolicyTitle(state.economicPolicy)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Fixed-Size Scrollable Narrative / Hover Box + Scrollable Choices */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {resolvedChoice ? (
              <>
                <div className="h-[40vh] lg:h-[42vh] min-h-[240px] max-h-[430px] overflow-y-auto pr-3 py-2 space-y-4">
                  {resolvedChoice.aftermathText && (
                    <div className="text-base text-[#e6e2d8] leading-relaxed">
                      <FormattedGameText text={resolvedChoice.aftermathText} state={state} />
                    </div>
                  )}

                  {resolvedChoice.effectsText.length > 0 && (
                    <div className="border-t border-[#2b3442] pt-3 space-y-1 text-sm text-[#cbd2dc]">
                      {resolvedChoice.effectsText.map((line, i) => renderEffectLine(line, i))}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectChoice(resolvedChoice)}
                    className="w-full sm:w-[92%] py-2.5 px-6 font-display text-base tracking-wide text-[#0f172a] transform -skew-x-12 transition-transform hover:scale-[1.01] cursor-pointer shadow-lg"
                    style={{
                      background: classifyChoice(resolvedChoice).isEndGame
                        ? CHOICE_GRADIENT_PURPLE
                        : CHOICE_GRADIENT_BLUE,
                    }}
                  >
                    <span className="block skew-x-12 font-semibold">
                      <FormattedGameText
                        text={resolvedChoice.aftermathButtonLabel ?? 'Close'}
                        state={state}
                      />
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <>
                {hoveredChoice ? (
                  <div className="h-[40vh] lg:h-[42vh] min-h-[240px] max-h-[430px] overflow-y-auto bg-[#05070a]/96 border border-[#252d38] p-5 shadow-2xl">
                    <div className="relative flex items-center justify-center mb-4">
                      <div className="w-full h-px bg-[#a38b66]" />
                      <div className="w-2 h-2 rounded-full bg-[#e5dcc5] absolute" />
                    </div>

                    <div className="text-center mb-4">
                      <div className="font-semibold text-base text-[#f2eee4]">
                        <FormattedGameText text={hoveredChoice.label} state={state} />
                      </div>
                      <div className="text-xs font-semibold text-[#e6e2d8] mt-0.5">
                        Choice effects
                      </div>
                    </div>

                    <div className="space-y-1.5 text-sm text-[#e6e2d8]">
                      {hoveredChoice.effectsText.map((line, i) => renderEffectLine(line, i))}
                      {classifyChoice(hoveredChoice).isRng && (
                        <div className="text-[#fb923c] font-semibold">
                          (This choice has multiple outcomes!)
                        </div>
                      )}
                    </div>

                    {hoveredChoice.ongoingEffectsText &&
                      hoveredChoice.ongoingEffectsText.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-[#232b36] text-sm text-[#cbd2dc]">
                          <div className="text-[#9aa6b5] mb-1">
                            While conditions remain fulfilled:
                          </div>
                          {hoveredChoice.ongoingEffectsText.map((line, i) =>
                            renderEffectLine(line, i)
                          )}
                        </div>
                      )}

                    {(hoveredChoice.cost || hoveredChoice.prestigeReq) && (
                      <div className="mt-4 pt-3 border-t border-[#232b36] text-xs font-mono text-[#fbbf24] tabular-nums">
                        Requirements:{' '}
                        {[
                          hoveredChoice.cost
                            ? playerBudget - hoveredChoice.cost < 0
                              ? `$${hoveredChoice.cost} (enters -$${Math.abs(playerBudget - hoveredChoice.cost)} debt)`
                              : `$${hoveredChoice.cost}`
                            : null,
                          hoveredChoice.prestigeReq
                            ? `${hoveredChoice.prestigeReq} Prestige`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-[40vh] lg:h-[42vh] min-h-[240px] max-h-[430px] overflow-y-auto pr-3 py-2 text-base text-[#e6e2d8] leading-relaxed">
                    <FormattedGameText text={event.description} state={state} />
                  </div>
                )}

                {/* Bottom-Right Slanted Metallic Gradient Choice Bars */}
                <div className="mt-5 flex flex-col gap-2.5 items-end max-h-[26vh] overflow-y-auto pr-2 py-1">
                  {visibleChoices.map((choice) => {
                    const cost = choice.cost ?? 0;
                    const pReq = choice.prestigeReq ?? 0;
                    const affordable = playerPrestige >= pReq;
                    const reqTags = [
                      cost > 0 ? `$${cost}` : null,
                      pReq > 0 ? `${pReq} PT` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ');
                    const { background } = classifyChoice(choice);

                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={!affordable}
                        onMouseEnter={() => setHoveredChoice(choice)}
                        onMouseLeave={() => setHoveredChoice(null)}
                        onFocus={() => setHoveredChoice(choice)}
                        onBlur={() => setHoveredChoice(null)}
                        onClick={() => {
                          if (choice.aftermathText) {
                            setResolvedChoice(choice);
                          } else {
                            onSelectChoice(choice);
                          }
                        }}
                        className="w-full sm:w-[92%] py-2.5 px-6 font-display text-base tracking-wide text-[#0f172a] transform -skew-x-12 transition-transform hover:scale-[1.01] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-lg shrink-0"
                        style={{ background }}
                      >
                        <span className="block skew-x-12 font-semibold">
                          <FormattedGameText text={choice.label} state={state} />
                          {reqTags && !choice.label.includes(`$${cost}`) ? ` (${reqTags})` : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
