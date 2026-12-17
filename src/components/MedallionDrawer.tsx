import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { TRAIT_LABELS } from '../data/egyptContent';
import {
  ECONOMIC_POLICIES,
  FOREIGN_POLICIES,
  SOCIETY_POLICIES,
} from '../data/egyptPolicies';
import {
  canSwitchPolicy,
  computeMonthlyNetBudget,
  getCountryGuerrillas,
} from '../engine/gameEngine';
import { GameState, PolicyDefinition } from '../types/game';
import { CountryFlag } from './CountryFlag';
import { FormattedGameText } from './FormattedGameText';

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

export type DrawerTab = 'policies' | 'dossier' | 'rnd' | 'uar';

interface MedallionDrawerProps {
  category: DrawerTab;
  state: GameState;
  onSwitchPolicy: (track: 'foreign' | 'society' | 'economic', targetId: string) => void;
  onToggleRnD: (projectId: string) => void;
  onSelectCountry: (countryId: string) => void;
  onClose: () => void;
}

const CATEGORY_META: Record<DrawerTab, { title: string; subtitle: string }> = {
  policies: {
    title: 'National Policies & Doctrine',
    subtitle: 'Steer Foreign, Society, and Economic lines across 12-month policy cycles.',
  },
  dossier: {
    title: 'Cairo Dossier & Domestic Meters',
    subtitle: 'Monitor Leader popularity, Third World alignment, Ikhwan pressure, and budget.',
  },
  rnd: {
    title: 'R&D & Pharaonic Mega-Projects',
    subtitle: 'Allocate monthly funds to the Aswan High Dam, Qattara Hydro, and strategic works.',
  },
  uar: {
    title: 'Sphere & UAR Protectorates',
    subtitle: 'Track Arab Unity treaties, provincial neglect, and active revolutionary fronts.',
  },
};

export const MedallionDrawer: React.FC<MedallionDrawerProps> = ({
  category,
  state,
  onSwitchPolicy,
  onToggleRnD,
  onSelectCountry,
  onClose,
}) => {
  const [policyTrack, setPolicyTrack] = useState<'foreign' | 'society' | 'economic'>('foreign');
  const meta = CATEGORY_META[category];
  const budgetInfo = computeMonthlyNetBudget(state);

  const policyList =
    policyTrack === 'foreign'
      ? FOREIGN_POLICIES
      : policyTrack === 'society'
        ? SOCIETY_POLICIES
        : ECONOMIC_POLICIES;

  const activePolicyId =
    policyTrack === 'foreign'
      ? state.foreignPolicy
      : policyTrack === 'society'
        ? state.societyPolicy
        : state.economicPolicy;

  const activePolicyMonths =
    policyTrack === 'foreign'
      ? state.foreignPolicyMonths
      : policyTrack === 'society'
        ? state.societyPolicyMonths
        : state.economicPolicyMonths;

  const sphereCountries = Object.values(state.countries).filter(
    (c) =>
      c.inEgyptSphere ||
      c.isProtectorate ||
      c.hasDefenseTreaty ||
      getCountryGuerrillas(c).length > 0
  );

  const protectorates = Object.values(state.countries).filter((c) => c.isProtectorate);
  const twNormalized = ((state.egypt.thirdWorldScore + 10) / 20) * 100;

  return (
    <aside
      className="fixed top-14 bottom-10 left-16 z-30 w-[410px] max-w-[calc(100vw-5rem)] bg-[#13171e]/97 border border-[#615642] shadow-2xl flex flex-col"
      aria-label={meta.title}
    >
      {/* Header */}
      <div className="p-4 border-b border-[#2b3340] flex items-start justify-between gap-3 bg-[#171c24]">
        <div>
          <h2 className="font-display text-xl font-bold tracking-wide text-[#f2eee4] uppercase">
            {meta.title}
          </h2>
          <p className="text-xs text-[#9aa6b5] mt-0.5">{meta.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="p-1 text-[#9aa6b5] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Readout Strip */}
      <div className="px-4 py-2.5 border-b border-[#262d38] bg-[#10141a] grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
        <div>
          <div className="text-[#8f9cab]">Popularity</div>
          <div
            className={`font-semibold ${
              state.egypt.popularity <= 20
                ? 'text-[#f87171]'
                : state.egypt.popularity >= 70
                  ? 'text-[#34d399]'
                  : 'text-[#f2eee4]'
            }`}
          >
            {state.egypt.popularity}/100
          </div>
        </div>
        <div>
          <div className="text-[#8f9cab]">3rd World</div>
          <div className="text-[#fbbf24] font-semibold">
            {state.egypt.thirdWorldScore > 0
              ? `+${state.egypt.thirdWorldScore}`
              : state.egypt.thirdWorldScore}
          </div>
        </div>
        <div>
          <div className="text-[#8f9cab]">Net Budget</div>
          <div className={budgetInfo.net >= 0 ? 'text-[#34d399]' : 'text-[#f87171]'}>
            {budgetInfo.net >= 0 ? `+$${budgetInfo.net}/mo` : `-$${Math.abs(budgetInfo.net)}/mo`}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {category === 'policies' && (
          <>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'foreign', label: 'Foreign' },
                  { id: 'society', label: 'Society' },
                  { id: 'economic', label: 'Economic' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPolicyTrack(tab.id)}
                  className={`py-1.5 px-2 font-display text-xs tracking-wider uppercase cursor-pointer ${
                    policyTrack === tab.id
                      ? 'bg-[#c63527] text-white'
                      : 'bg-[#1d232d] text-[#cbd2dc] hover:bg-[#27303e]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-mono text-[#9aa6b5] flex items-center justify-between border-b border-[#242c38] pb-2 tabular-nums">
              <span>Current Policy Age: {activePolicyMonths} mo</span>
              <span>
                {state.policyCooldown > 0
                  ? `Switch Cooldown: ${state.policyCooldown} mo`
                  : 'Switch Ready'}
              </span>
            </div>

            <div className="space-y-2.5">
              {policyList.map((rawPol) => {
                const pol = getEffectivePolicyMeta(rawPol, state.flags);
                const isActive = pol.id === activePolicyId;
                const check = canSwitchPolicy(state, policyTrack, pol.id);
                const isFailState =
                  pol.id === 'military_deep_state' ||
                  pol.id === 'dying_dream' ||
                  pol.id === 'economic_stagnation';

                if (isFailState && !isActive) return null;

                return (
                  <div
                    key={pol.id}
                    className={`border p-3 rounded-sm flex flex-col gap-2 ${
                      isActive
                        ? isFailState
                          ? 'border-[#b91c1c] bg-[#241315]'
                          : 'border-[#d97706] bg-[#1e1b14]'
                        : 'border-[#2b3442] bg-[#161b23]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#f2eee4]">
                          {pol.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#c9b99b]">
                          {isActive
                            ? 'ACTIVE POLICY'
                            : `${check.cost} Prestige to adopt`}
                        </span>
                      </div>
                      {!isActive && !check.allowed && (
                        <Lock className="w-3.5 h-3.5 text-[#9aa6b5] shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="text-xs text-[#b5bec9] leading-relaxed max-h-40 overflow-y-auto pr-2">
                      <FormattedGameText text={pol.description} state={state} />
                    </div>

                    {pol.effectsSummary.length > 0 && (
                      <div className="space-y-0.5 text-[11px] font-mono text-[#9aa6b5]">
                        {pol.effectsSummary.map((line, i) => (
                          <div key={i}>
                            <FormattedGameText text={line} state={state} />
                          </div>
                        ))}
                      </div>
                    )}

                    {!isActive && (
                      <div className="pt-2 border-t border-[#242c38] flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-[#8f9cab]">
                          {check.allowed ? 'Available' : check.reason}
                        </span>
                        <button
                          type="button"
                          disabled={!check.allowed}
                          onClick={() => onSwitchPolicy(policyTrack, pol.id)}
                          className="px-3 py-1 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-xs tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        >
                          Adopt ({check.cost} PT)
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {category === 'dossier' && (
          <div className="space-y-4">
            {/* Leader & Traits */}
            <div className="border border-[#2b3442] bg-[#161b23] p-3.5 rounded-sm">
              <div className="font-mono text-[11px] text-[#8f9cab] uppercase">
                Head of State · {state.egypt.nationName}
              </div>
              <div className="font-display text-xl font-bold text-[#f5f1e8] mt-0.5">
                {state.egypt.leaderName}
              </div>
              {state.egypt.traits.length > 0 ? (
                <div className="mt-2.5 space-y-1.5 border-t border-[#252d3b] pt-2">
                  {state.egypt.traits.map((t) => {
                    const info = TRAIT_LABELS[t];
                    return (
                      <div key={t} className="text-xs">
                        <span className="font-semibold text-[#fbbf24]">
                          {info?.label ?? t}:{' '}
                        </span>
                        <span className="text-[#b5bec9]">
                          <FormattedGameText text={info?.description ?? ''} state={state} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-[#8f9cab] mt-2">
                  No special national traits unlocked yet.
                </div>
              )}
            </div>

            {/* Popularity & Sudden Death Meter */}
            <div className="border border-[#2b3442] bg-[#161b23] p-3.5 rounded-sm space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                  <span className="text-[#e6e2d8]">Nasser Popularity</span>
                  <span className={state.egypt.popularity <= 15 ? 'text-[#f87171]' : 'text-[#34d399]'}>
                    {state.egypt.popularity}/100
                  </span>
                </div>
                <div className="h-2 bg-[#0e1218] overflow-hidden">
                  <div
                    className={`h-full ${
                      state.egypt.popularity <= 15 ? 'bg-[#ef4444]' : 'bg-[#2d7a58]'
                    }`}
                    style={{ width: `${state.egypt.popularity}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono text-[#8f9cab] mt-1">
                  If Popularity hits 0 while Nasser rules, a military coup ends the campaign.
                </div>
              </div>

              {/* Third World Score (-10 to +10) */}
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                  <span className="text-[#e6e2d8]">Third World Score (-10 to +10)</span>
                  <span className="text-[#fbbf24]">
                    {state.egypt.thirdWorldScore > 0
                      ? `+${state.egypt.thirdWorldScore}`
                      : state.egypt.thirdWorldScore}
                  </span>
                </div>
                <div className="relative h-2 bg-[#0e1218]">
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#64748b]" />
                  <div
                    className="absolute top-0 bottom-0 w-2 -ml-1 bg-[#fbbf24]"
                    style={{ left: `${twNormalized}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono text-[#8f9cab] mt-1">
                  Extreme scores (≤ -6 or ≥ +8) grant +$5/mo strategic dividends.
                </div>
              </div>

              {/* Other Core Stats */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#252d3b] font-mono text-xs tabular-nums">
                <div>
                  <div className="text-[#8f9cab]">Ikhwan</div>
                  <div className="text-[#f87171] font-semibold">
                    {state.egypt.ikhwanStrength}/20
                  </div>
                </div>
                <div>
                  <div className="text-[#8f9cab]">Military</div>
                  <div className="text-[#93c5fd] font-semibold">
                    {state.egypt.militaryCompetence}/10
                  </div>
                </div>
                <div>
                  <div className="text-[#8f9cab]">Development</div>
                  <div className="text-[#34d399] font-semibold">
                    {Math.round(state.egypt.development)}/300
                  </div>
                </div>
              </div>
            </div>

            {/* Budget Ledger */}
            <div className="border border-[#2b3442] bg-[#161b23] p-3.5 rounded-sm">
              <div className="flex items-center justify-between text-xs font-display uppercase tracking-wider text-[#f2eee4] pb-2 mb-2 border-b border-[#252d3b]">
                <span>Monthly Treasury Ledger</span>
                <span className="font-mono tabular-nums">
                  {budgetInfo.net >= 0 ? `+$${budgetInfo.net}/mo` : `-$${Math.abs(budgetInfo.net)}/mo`}
                </span>
              </div>
              <div className="space-y-1 text-xs font-mono tabular-nums">
                {budgetInfo.breakdown.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-[#b5bec9]">{row.label}</span>
                    <span className={row.amount >= 0 ? 'text-[#34d399]' : 'text-[#f87171]'}>
                      {row.amount >= 0 ? `+$${row.amount}` : `-$${Math.abs(row.amount)}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {category === 'rnd' && (
          <div className="space-y-3">
            {state.rndProjects.map((proj) => (
              <div
                key={proj.id}
                className="border border-[#2b3442] bg-[#161b23] p-3.5 rounded-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#f2eee4]">
                      {proj.title}
                    </h3>
                    <div className="font-mono text-[11px] text-[#fbbf24] tabular-nums">
                      ${proj.monthlyCost}/mo · Reward +{proj.prestigeReward} Prestige
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#cbd2dc] tabular-nums">
                    {proj.completed ? 'DONE' : `${proj.progress.toFixed(0)}%`}
                  </span>
                </div>

                <div className="text-xs text-[#b5bec9] leading-relaxed max-h-32 overflow-y-auto pr-2">
                  <FormattedGameText text={proj.description} state={state} />
                </div>

                <div className="h-2 bg-[#0e1218] overflow-hidden">
                  <div
                    className={`h-full ${proj.completed ? 'bg-[#34d399]' : 'bg-[#d97706]'}`}
                    style={{ width: `${Math.min(100, proj.progress)}%` }}
                  />
                </div>

                <div className="pt-1 flex items-center justify-between gap-2">
                  {!proj.unlocked ? (
                    <span className="font-mono text-[11px] text-[#8f9cab]">
                      Locked until unlocked by historical event
                    </span>
                  ) : proj.completed ? (
                    <span className="font-mono text-[11px] text-[#34d399]">
                      Project inaugurated and contributing to Egypt
                    </span>
                  ) : (
                    <>
                      <span className="font-mono text-[11px] text-[#8f9cab]">
                        {proj.id === 'aswan_dam' && !proj.active
                          ? 'Warning: Unfunded Dam drains -1 Popularity/mo'
                          : proj.active
                            ? 'Construction active'
                            : 'Paused'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleRnD(proj.id)}
                        className={`px-3 py-1 font-display text-xs tracking-wider uppercase cursor-pointer ${
                          proj.active
                            ? 'bg-[#b45309] hover:bg-[#d97706] text-white'
                            : 'bg-[#2d7a58] hover:bg-[#369169] text-white'
                        }`}
                      >
                        {proj.active ? 'Pause' : 'Fund'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {category === 'uar' && (
          <div className="space-y-3">
            <div className="border border-[#2b3442] bg-[#161b23] p-3 rounded-sm text-xs font-mono text-[#cbd2dc] tabular-nums">
              <div>
                UAR Provinces: {protectorates.length}
                {protectorates.length >= 3
                  ? ' · Neglect mechanics active (keep below 95%)'
                  : ' · 3+ provinces activate UAR provincial administration'}
              </div>
            </div>

            {sphereCountries.length === 0 ? (
              <div className="text-xs text-[#9aa6b5] font-mono p-3 border border-[#242c38]">
                Click countries on the map to expand Egypt’s Sphere of Influence, sign Defense
                Treaties, or arm liberation fronts.
              </div>
            ) : (
              sphereCountries.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCountry(c.id)}
                  className="w-full text-left border border-[#2b3442] hover:border-[#d97706] bg-[#161b23] p-3 rounded-sm cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#f2eee4] inline-flex items-center gap-2">
                      <CountryFlag
                        countryId={c.id}
                        flagVariant={c.flagVariant}
                        emoji={c.flag}
                        state={state}
                        alt={c.name}
                        size="sm"
                      />
                      <span>{c.name}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#fbbf24] tabular-nums">
                      Rel {c.relationWithEgypt > 0 ? `+${c.relationWithEgypt}` : c.relationWithEgypt}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-[#9aa6b5] mt-1 tabular-nums">
                    {[
                      c.isProtectorate ? `UAR Province (${c.neglect}% Neglect)` : null,
                      c.hasDefenseTreaty ? 'Defense Treaty' : null,
                      c.inEgyptSphere && !c.isProtectorate ? 'In Sphere' : null,
                      ...getCountryGuerrillas(c).map(
                        (g) => `${g.name} (${g.strength}/${g.maxStrength})`
                      ),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
