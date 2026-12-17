import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { EGYPT_SCENARIOS } from '../data/egyptScenarios';
import { CampaignRecord, DifficultyLevel } from '../types/game';
import { CountryFlag } from './CountryFlag';
import { FormattedGameText } from './FormattedGameText';

interface TitleScreenProps {
  selectedScenarioId: string;
  selectedDifficulty: DifficultyLevel;
  hasSavedGame: boolean;
  records: CampaignRecord[];
  onSelectScenario: (id: string) => void;
  onSelectDifficulty: (diff: DifficultyLevel) => void;
  onStartGame: () => void;
  onContinueGame: () => void;
  onOpenRules: () => void;
  onOpenImport: () => void;
}

const DIFFICULTIES: DifficultyLevel[] = [
  'TUTORIAL',
  'NORMAL',
  'DIFFICULT',
  'HARDCORE',
  'GULAG',
];

function getMonthsSpan(startY: number, startM: number, endY: number, endM: number): number {
  return (endY - startY) * 12 + (endM - startM) + 1;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedScenarioId,
  selectedDifficulty,
  hasSavedGame,
  records,
  onSelectScenario,
  onSelectDifficulty,
  onStartGame,
  onContinueGame,
  onOpenRules,
  onOpenImport,
}) => {
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [cardImgFailed, setCardImgFailed] = useState(false);

  const activeScenario =
    EGYPT_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? EGYPT_SCENARIOS[0];
  const totalMonths = getMonthsSpan(
    activeScenario.startYear,
    activeScenario.startMonth,
    activeScenario.endYear,
    activeScenario.endMonth
  );

  return (
    <div className="min-h-screen bg-[#261b14] text-[#ebe4d4] flex flex-col">
      {/* Top Utility Bar */}
      <header className="bg-[#18120e] border-b border-[#3a2a1e] px-6 py-2.5 flex items-center justify-between gap-8 text-xs font-mono text-[#c2b8a3]">
        <div className="flex items-center gap-4">
          <span className="font-display text-sm tracking-wider text-[#f2eee4] whitespace-nowrap shrink-0">
            ARAB DREAMS · AT YOUR SERVICE, ABDEL NASSER
          </span>
        </div>
        <nav className="flex items-center gap-5">
          <button
            type="button"
            onClick={onOpenRules}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            How to Play
          </button>
          <button
            type="button"
            onClick={onOpenImport}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Save / Import JSON
          </button>
        </nav>
        <div className="shrink-0">
          <button
            type="button"
            onClick={onStartGame}
            className="px-4 py-1.5 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display tracking-wider text-xs rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            PLAY
          </button>
        </div>
      </header>

      {/* Vintage Propaganda Top Banner */}
      <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b-2 border-[#3c2b1f] bg-[#1a2230]">
        {!bannerImgFailed ? (
          <img
            src="/src/assets/images/coldwar_title_warroom_1797332436719.jpg"
            alt="Cold War strategic command room"
            onError={() => setBannerImgFailed(true)}
            className="w-full h-full object-cover opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-[#213a6c] via-[#2b2024] to-[#8c231c]" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(31,59,115,0.68) 0%, rgba(28,22,19,0.58) 50%, rgba(163,40,28,0.68) 100%)',
          }}
        />

        {/* Centered Red Ribbon Title */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="font-serif italic text-base sm:text-lg text-[#f7ebd2] drop-shadow mb-1">
            From the rebellious Gulf · To the roaring ocean
          </span>
          <div className="bg-[#c63527] border border-[#f2c48d]/40 px-8 py-2.5 shadow-xl transform -skew-x-6">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-wider text-[#fdf6e7] skew-x-6 uppercase">
              Arab Dreams
            </h1>
          </div>
        </div>
      </div>

      {/* Main 3-Column Setup Area */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Playable Nation, Difficulty, Scenario Grid */}
        <section className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="font-display text-lg tracking-wide text-[#f2eee4] uppercase mb-2.5">
              Playable Nation (Minor Power)
            </h2>
            <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#1b140f] border border-[#8e6e46] rounded-sm">
              <CountryFlag
                countryId="egypt"
                flagVariant={
                  activeScenario.initialFlags.includes('uar_formed') ||
                  activeScenario.initialEgypt.nationName === 'United Arab Republic'
                    ? 'uar'
                    : 'egypt_republic'
                }
                alt={`${activeScenario.initialEgypt.nationName} flag`}
                size="lg"
              />
              <div>
                <div className="font-display text-base font-semibold text-[#f5f1e8] tracking-wide">
                  {activeScenario.initialEgypt.nationName.toUpperCase()}
                </div>
                <div className="font-mono text-[11px] text-[#c9b99b]">
                  Leader: {activeScenario.initialEgypt.leaderName} · Navigate USA & USSR Blocs
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg tracking-wide text-[#f2eee4] uppercase mb-2.5">
              Select a Difficulty Level
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {DIFFICULTIES.map((diff) => {
                const active = selectedDifficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => onSelectDifficulty(diff)}
                    className={`py-1.5 px-2 font-display text-xs tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#c63527] text-white'
                        : 'bg-[#e5dcc5] text-[#231b15] hover:bg-[#f2ebd8]'
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg tracking-wide text-[#f2eee4] uppercase mb-2.5">
              Select a Scenario (6 Campaigns)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {EGYPT_SCENARIOS.map((scenario) => {
                const active = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => onSelectScenario(scenario.id)}
                    className={`py-2 px-2.5 text-left border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#c63527] border-[#f2eee4] text-white'
                        : 'bg-[#e5dcc5] border-transparent text-[#231b15] hover:bg-[#f2ebd8]'
                    }`}
                  >
                    <div className="font-display text-xs font-bold tracking-wider uppercase truncate">
                      {scenario.title}
                    </div>
                    <div
                      className={`font-mono text-[10px] tabular-nums ${
                        active ? 'text-[#fde68a]' : 'text-[#5b4938]'
                      }`}
                    >
                      {scenario.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {records.length > 0 && (
            <div className="pt-3 border-t border-[#3d2e22]">
              <h3 className="font-display text-sm tracking-wider text-[#d4c7af] uppercase mb-2">
                Previous Campaigns
              </h3>
              <div className="space-y-1">
                {records.slice(0, 4).map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between text-xs font-mono text-[#b8aa91] tabular-nums"
                  >
                    <span>
                      {rec.scenarioTitle} · {rec.difficulty}
                    </span>
                    <span>
                      {rec.status} · {rec.egyptPrestige} PT
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Center Column: Slanted Action Stack */}
        <section className="lg:col-span-3 flex flex-col items-stretch gap-3 pt-2 lg:pt-8">
          <button
            type="button"
            onClick={onStartGame}
            className="py-2.5 px-6 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-lg tracking-widest uppercase transform -skew-x-12 transition-colors cursor-pointer shadow-md"
          >
            <span className="block skew-x-12">Play</span>
          </button>

          {hasSavedGame && (
            <button
              type="button"
              onClick={onContinueGame}
              className="py-2.5 px-6 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-lg tracking-widest uppercase transform -skew-x-12 transition-colors cursor-pointer shadow-md"
            >
              <span className="block skew-x-12">Continue</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRules}
            className="py-2.5 px-6 bg-[#3168b0] hover:bg-[#3d79c7] text-white font-display text-lg tracking-widest uppercase transform -skew-x-12 transition-colors cursor-pointer shadow-md"
          >
            <span className="block skew-x-12">How to Play?</span>
          </button>

          <button
            type="button"
            onClick={onOpenImport}
            className="py-2.5 px-6 bg-[#3168b0] hover:bg-[#3d79c7] text-white font-display text-lg tracking-widest uppercase transform -skew-x-12 transition-colors cursor-pointer shadow-md"
          >
            <span className="block skew-x-12">Scenario Data</span>
          </button>
        </section>

        {/* Right Column: Scenario Briefing & Archival Image */}
        <section className="lg:col-span-4">
          <h2 className="font-display text-2xl font-bold tracking-wide text-[#f2eee4] uppercase mb-3">
            {activeScenario.title} · {activeScenario.shortLabel}
          </h2>

          <div className="border-2 border-[#e5dcc5] bg-[#16110e] mb-4 overflow-hidden aspect-[16/9]">
            {!cardImgFailed ? (
              <img
                src="/src/assets/images/crisis_card_briefing_1797332435174.jpg"
                alt="Archival Cold War dossier"
                onError={() => setCardImgFailed(true)}
                className="w-full h-full object-cover grayscale contrast-125"
              />
            ) : (
              <div className="w-full h-full bg-[#1e1712]" />
            )}
          </div>

          <div className="text-sm text-[#dfd6c3] leading-relaxed mb-4 max-h-56 overflow-y-auto pr-2">
            <FormattedGameText text={activeScenario.summary || activeScenario.openingText} />
          </div>

          <div className="font-mono text-xs text-[#c7b99e] space-y-1 tabular-nums mb-4">
            <div>
              Timeline: {activeScenario.yearsLabel} ({totalMonths} Monthly Turns)
            </div>
            <div>
              Treasury: ${activeScenario.initialEgypt.budget} · Popularity{' '}
              {activeScenario.initialEgypt.popularity}% · DEFCON {activeScenario.startingDefcon}
            </div>
            <div>
              Third World Score: {activeScenario.initialEgypt.thirdWorldScore} · Prestige{' '}
              {activeScenario.initialEgypt.prestige}
            </div>
          </div>

          {/* Thin brass divider with center dot */}
          <div className="relative flex items-center justify-center py-2">
            <div className="w-full h-px bg-[#a38b66]" />
            <div className="w-2 h-2 rounded-full bg-[#e5dcc5] absolute" />
          </div>
        </section>
      </main>

      {/* Credits, Original Game & Inspiration Section */}
      <section
        aria-label="Credits and Original Game Attribution"
        className="border-t border-[#3a2a1e] bg-[#1b140f]/95 px-6 py-6"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <h2 className="font-display text-base font-bold tracking-wider text-[#fbbf24] uppercase">
              Credits &amp; Inspiration
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed text-[#dfd6c3]">
              <div className="border border-[#3d2e22] bg-[#140f0b] px-3.5 py-2.5">
                <div className="font-display uppercase tracking-wider text-[#f2eee4] mb-0.5">
                  Writing
                </div>
                <p className="text-[#c7b99e]">
                  Asuka : all original narrative, event writing, and historical scenario text (aside
                  from passages that explicitly state they belong to someone else.)
                </p>
              </div>
              <div className="border border-[#3d2e22] bg-[#140f0b] px-3.5 py-2.5">
                <div className="font-display uppercase tracking-wider text-[#f2eee4] mb-0.5">
                  Major Inspiration
                </div>
                <p className="text-[#c7b99e]">
                  Maestro Cinetik : creator of{' '}
                  <span className="text-[#f2eee4] font-medium">Cold War II</span>, the foundational
                  inspiration for this project, built with the developer’s express blessing. Several of the UI elements (including the entire layout) and texts here are credited to him.
                  </p>
                <p className="text-[#c7b99e] mt-2">
                  Fun fact: the game was originally supposed to be a mod - or even a DLC - for Cold War II!
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <a
              href="https://store.steampowered.com/app/3204120"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1b2838] hover:bg-[#2a3f5a] border border-[#66c0f4]/60 text-[#f2eee4] font-display text-xs tracking-wider uppercase transition-colors shadow"
            >
              <span>Play Cold War II on Steam</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#66c0f4] shrink-0" />
            </a>
            <a
              href="https://www.patreon.com/maestrocinetik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2a1714] hover:bg-[#3d201c] border border-[#ff424d]/65 text-[#f2eee4] font-display text-xs tracking-wider uppercase transition-colors shadow"
            >
              <span>Maestro Cinetik Patreon</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#ff767d] shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Studio Attribution & Rights Notice */}
      <footer className="bg-[#120d0a] border-t border-[#2e2118] px-6 py-4 text-center space-y-1">
        <div className="font-display text-xs tracking-widest uppercase text-[#e5dcc5]">
          A project of Asuka-Takanami Games
        </div>
        <p className="font-mono text-[11px] text-[#9e917b] max-w-4xl mx-auto leading-relaxed">
          All rights to third-party materials—including archival photographs, leader portraits,
          flags, emblems, trademarks, and referenced artwork—belong exclusively to their respective
          current owners.
        </p>
      </footer>
    </div>
  );
};
