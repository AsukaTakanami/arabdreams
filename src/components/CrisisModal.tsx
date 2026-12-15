import React, { useEffect, useState } from 'react';
import { EventChoice, GameState, HistoricalEvent } from '../types/game';
import { FormattedGameText } from './FormattedGameText';

interface CrisisModalProps {
  event: HistoricalEvent;
  state: GameState;
  onSelectChoice: (choice: EventChoice) => void;
}

const CHOICE_GRADIENTS = [
  'linear-gradient(90deg, #7aa7cf 0%, #cce2f2 50%, #7aa7cf 100%)',
  'linear-gradient(90deg, #62bf89 0%, #b5edd0 50%, #62bf89 100%)',
  'linear-gradient(90deg, #cf8e63 0%, #f1ceb3 50%, #cf8e63 100%)',
  'linear-gradient(90deg, #a18cc7 0%, #ddd2f0 50%, #a18cc7 100%)',
];

function formatPolicyTitle(id: string): string {
  return id
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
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

  const imagePath =
    event.imageVariant === 'warroom'
      ? '/src/assets/images/coldwar_title_warroom_1797332436719.jpg'
      : '/src/assets/images/crisis_card_briefing_1797332435174.jpg';

  const playerBudget = state.egypt.budget;
  const playerPrestige = state.egypt.prestige;

  const renderEffectLine = (line: string, key: number) => {
    const isHistorical = line.toLowerCase().includes('(historical choice)');
    return (
      <div key={key} className={isHistorical ? 'text-[#22c55e]' : undefined}>
        <FormattedGameText text={line} />
      </div>
    );
  };

  const activeTitle = resolvedChoice?.aftermathTitle ?? event.title;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070a0f]/86 backdrop-blur-[1.5px] flex flex-col items-center justify-center p-4 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cw-event-title"
    >
      {/* Centered Tall Condensed Uppercase Title */}
      <h2
        id="cw-event-title"
        className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-[#f5f1e8] uppercase text-center mb-6 drop-shadow max-w-4xl"
      >
        {activeTitle}
      </h2>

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
                      <span className="text-[#f5f1e8] font-semibold">${playerBudget}</span>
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

        {/* Right: Narrative / Choice Effects Hover Box / Two-Step Aftermath Screen */}
        <div className="lg:col-span-6 flex flex-col justify-between min-h-[300px]">
          {resolvedChoice ? (
            <>
              <div className="py-2 space-y-4 max-h-[44vh] overflow-y-auto pr-2">
                {resolvedChoice.aftermathText && (
                  <div className="text-base text-[#e6e2d8] leading-relaxed">
                    <FormattedGameText text={resolvedChoice.aftermathText} />
                  </div>
                )}

                {resolvedChoice.effectsText.length > 0 && (
                  <div className="border-t border-[#2b3442] pt-3 space-y-1 text-sm text-[#cbd2dc]">
                    {resolvedChoice.effectsText.map((line, i) => (
                      <div key={i}>
                        <FormattedGameText text={line} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelectChoice(resolvedChoice)}
                  className="w-full sm:w-[92%] py-2.5 px-6 font-display text-base tracking-wide text-[#0f172a] transform -skew-x-12 transition-transform hover:scale-[1.01] cursor-pointer shadow-lg"
                  style={{ background: CHOICE_GRADIENTS[0] }}
                >
                  <span className="block skew-x-12 font-semibold">
                    {resolvedChoice.aftermathButtonLabel ?? 'Close'}
                  </span>
                </button>
              </div>
            </>
          ) : (
            <>
              {hoveredChoice ? (
                <div className="bg-[#05070a]/96 border border-[#252d38] p-5 shadow-2xl max-h-[42vh] overflow-y-auto">
                  <div className="relative flex items-center justify-center mb-4">
                    <div className="w-full h-px bg-[#a38b66]" />
                    <div className="w-2 h-2 rounded-full bg-[#e5dcc5] absolute" />
                  </div>

                  <div className="text-center mb-4">
                    <div className="font-semibold text-base text-[#f2eee4]">
                      {hoveredChoice.label}
                    </div>
                    <div className="text-xs font-semibold text-[#e6e2d8] mt-0.5">
                      Choice effects
                    </div>
                  </div>

                  <div className="space-y-1.5 text-sm text-[#e6e2d8]">
                    {hoveredChoice.effectsText.map((line, i) => renderEffectLine(line, i))}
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
                        hoveredChoice.cost ? `$${hoveredChoice.cost}` : null,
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
                <div className="py-2 text-base text-[#e6e2d8] leading-relaxed max-h-[44vh] overflow-y-auto pr-2">
                  <FormattedGameText text={event.description} />
                </div>
              )}

              {/* Bottom-Right Slanted Metallic Gradient Choice Bars */}
              <div className="mt-5 flex flex-col gap-2.5 items-end max-h-[30vh] overflow-y-auto pr-1 py-1">
                {event.choices.map((choice, idx) => {
                  const cost = choice.cost ?? 0;
                  const pReq = choice.prestigeReq ?? 0;
                  const affordable = playerBudget >= cost && playerPrestige >= pReq;
                  const reqTags = [
                    cost > 0 ? `$${cost}` : null,
                    pReq > 0 ? `${pReq} PT` : null,
                  ]
                    .filter(Boolean)
                    .join(' · ');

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
                      style={{
                        background: CHOICE_GRADIENTS[idx % CHOICE_GRADIENTS.length],
                      }}
                    >
                      <span className="block skew-x-12 font-semibold">
                        {choice.label}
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
  );
};
