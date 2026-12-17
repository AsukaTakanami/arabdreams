import React from 'react';
import { X } from 'lucide-react';
import { GameState } from '../types/game';
import { CountryFlag } from './CountryFlag';

interface WorldStatusModalProps {
  state: GameState;
  onClose: () => void;
}

function formatDelta(delta: number): string {
  return delta >= 0 ? `+${delta}` : `${delta}`;
}

export const WorldStatusModal: React.FC<WorldStatusModalProps> = ({ state, onClose }) => {
  const enemyItems = state.monthlyReport.filter((item) => item.column === 'enemy');
  const worldItems = state.monthlyReport.filter((item) => item.column === 'world');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-status-title"
    >
      <div className="max-w-5xl w-full relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close world status report"
          className="absolute -top-2 right-0 w-7 h-7 bg-[#e5dcc5] text-[#14171d] hover:bg-white flex items-center justify-center cursor-pointer shadow"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        <h2
          id="world-status-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#f5f1e8] uppercase text-center mb-5"
        >
          World Status and Activities
        </h2>

        {/* PRESTIGE THIS MONTH Strip */}
        <div className="border border-[#474135] bg-[#14161b]/95 px-5 py-3 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-display text-base tracking-wide text-[#e5dcc5] uppercase">
              Prestige This Month
            </span>
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums">
              <CountryFlag
                countryId="egypt"
                flagVariant={state.egypt.flagVariant}
                state={state}
                alt={state.egypt.nationName}
                size="sm"
              />
              <span className="font-display text-[#f2eee4]">
                {state.egypt.nationName === 'United Arab Republic'
                  ? 'UAR'
                  : state.egypt.nationName === 'Federation of Arab Republics'
                    ? 'FAR'
                    : 'EGYPT'}
              </span>
              <span className="text-[#f5f1e8] font-bold">{state.egypt.prestige}</span>
              <span
                className={
                  state.lastMonthEgyptPrestigeDelta >= 0 ? 'text-[#fbbf24]' : 'text-[#f87171]'
                }
              >
                {formatDelta(state.lastMonthEgyptPrestigeDelta)}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums">
              <CountryFlag countryId="usa" state={state} alt="United States" size="sm" />
              <span className="font-display text-[#f2eee4]">UNITED STATES</span>
              <span className="text-[#f5f1e8] font-bold">{state.usaPrestige}</span>
              <span className="text-[#7da7e8]">
                {formatDelta(state.lastMonthUsaPrestigeDelta)}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums">
              <CountryFlag countryId="ussr" state={state} alt="Soviet Union" size="sm" />
              <span className="font-display text-[#f2eee4]">USSR</span>
              <span className="text-[#f5f1e8] font-bold">{state.ussrPrestige}</span>
              <span className="text-[#e07a7a]">
                {formatDelta(state.lastMonthUssrPrestigeDelta)}
              </span>
            </div>
          </div>

          <div className="font-mono text-xs text-[#9aa6b5] tabular-nums">
            Turn {state.turn} / {state.totalMonths}
          </div>
        </div>

        {/* Two-Column Activities Split with Center Brass Line */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[60vh] overflow-y-auto px-2">
          <div className="hidden md:flex flex-col items-center justify-center absolute left-1/2 top-4 bottom-4 -translate-x-1/2 pointer-events-none">
            <div className="w-px flex-1 bg-[#8a7554]" />
            <div className="w-2 h-2 rounded-full bg-[#e5dcc5] my-1" />
            <div className="w-px flex-1 bg-[#8a7554]" />
          </div>

          {/* Left Column: Superpower & Regional Activities */}
          <div>
            <h3 className="text-sm font-semibold text-[#d8d1c2] mb-4">
              Superpower & Enemy Actions
            </h3>
            <div className="space-y-3">
              {enemyItems.length === 0 ? (
                <div className="text-xs font-mono text-[#8f9cab]">
                  Advance to the next month to view Superpower intelligence dispatches.
                </div>
              ) : (
                enemyItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-sm text-[#e6e2d8]">
                    <CountryFlag
                      countryId={item.actorCountryId}
                      flagVariant={item.actorFlagVariant}
                      emoji={item.actorFlag}
                      state={state}
                      size="sm"
                    />
                    {item.actionTag && (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[#262b34] border border-[#4a4337] text-[#e5dcc5] shrink-0">
                        {item.actionTag}
                        {item.costTag ? ` ${item.costTag}` : ''}
                      </span>
                    )}
                    {(item.targetCountryId || item.targetFlagVariant || item.targetFlag) && (
                      <CountryFlag
                        countryId={item.targetCountryId}
                        flagVariant={item.targetFlagVariant}
                        emoji={item.targetFlag}
                        state={state}
                        size="sm"
                      />
                    )}
                    <span className="leading-snug">{item.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Elsewhere in the world */}
          <div>
            <h3 className="text-sm font-semibold text-[#d8d1c2] mb-4">
              Elsewhere in the world
            </h3>
            <div className="space-y-3">
              {worldItems.length === 0 ? (
                <div className="text-xs font-mono text-[#8f9cab]">
                  No global wire dispatches yet for this month.
                </div>
              ) : (
                worldItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-sm text-[#e6e2d8]">
                    <CountryFlag
                      countryId={item.actorCountryId}
                      flagVariant={item.actorFlagVariant}
                      emoji={item.actorFlag}
                      state={state}
                      size="sm"
                    />
                    <span className="leading-snug">{item.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
