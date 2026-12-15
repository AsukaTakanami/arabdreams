import React from 'react';
import { Award, RotateCcw, Skull } from 'lucide-react';
import { GameState } from '../types/game';
import { FormattedGameText } from './FormattedGameText';

interface EndGameModalProps {
  state: GameState;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

export const EndGameModal: React.FC<EndGameModalProps> = ({
  state,
  onPlayAgain,
  onReturnTitle,
}) => {
  if (!state.outcome) return null;

  const { status, title, reason } = state.outcome;
  const isVictory = status === 'VICTORY';
  const isMad = status === 'MAD';
  const protectorates = Object.values(state.countries).filter((c) => c.isProtectorate).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/86 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="endgame-egypt-title"
    >
      <div className="max-w-lg w-full rounded-sm border border-[#615642] bg-[#14181f] p-7 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          {isMad ? (
            <Skull className="w-7 h-7 text-[#ef4444]" />
          ) : (
            <Award className={`w-7 h-7 ${isVictory ? 'text-[#fbbf24]' : 'text-[#9aa6b5]'}`} />
          )}
          <h2 id="endgame-egypt-title" className="font-display text-3xl font-bold text-[#f5f1e8] uppercase">
            {title}
          </h2>
        </div>

        <p className="text-xs font-mono text-[#c9b99b] mb-3">
          {state.egypt.nationName} · Leader: {state.egypt.leaderName}
        </p>

        <div className="text-sm text-[#cbd2dc] leading-relaxed mb-6 max-h-56 overflow-y-auto pr-2">
          <FormattedGameText text={reason} />
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="border border-[#2b3442] bg-[#0e1218] p-3">
            <div className="text-xs text-[#fbbf24] font-mono mb-1">Prestige</div>
            <div className="font-display text-2xl font-bold text-[#f2eee4] tabular-nums">
              {state.egypt.prestige}
            </div>
            <div className="text-[11px] font-mono text-[#8f9cab] tabular-nums">
              3rd World {state.egypt.thirdWorldScore}
            </div>
          </div>
          <div className="border border-[#2b3442] bg-[#0e1218] p-3">
            <div className="text-xs text-[#34d399] font-mono mb-1">Popularity</div>
            <div className="font-display text-2xl font-bold text-[#f2eee4] tabular-nums">
              {state.egypt.popularity}%
            </div>
            <div className="text-[11px] font-mono text-[#8f9cab] tabular-nums">
              UAR Provinces {protectorates}
            </div>
          </div>
          <div className="border border-[#2b3442] bg-[#0e1218] p-3">
            <div className="text-xs text-[#e07a7a] font-mono mb-1">DEFCON</div>
            <div className="font-display text-2xl font-bold text-[#f2eee4] tabular-nums">
              {state.defcon}
            </div>
            <div className="text-[11px] font-mono text-[#8f9cab] tabular-nums">
              Month {state.turn}/{state.totalMonths}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display tracking-wider uppercase text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="px-5 py-2.5 bg-[#1e2632] hover:bg-[#2a3444] border border-[#3a4659] text-[#e6e2d8] font-display tracking-wider uppercase text-sm transition-colors cursor-pointer"
          >
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};
