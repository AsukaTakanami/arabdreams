import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Factory,
  FileText,
  Flag,
  Globe,
  HelpCircle,
  Home,
  Landmark,
  Save,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CountryFlag } from './components/CountryFlag';
import { CrisisModal } from './components/CrisisModal';
import { EndGameModal } from './components/EndGameModal';
import { DrawerTab, MedallionDrawer } from './components/MedallionDrawer';
import { ImportScenarioModal, RulesModal } from './components/RulesAndImportModal';
import { TitleScreen } from './components/TitleScreen';
import { WorldMap } from './components/WorldMap';
import { WorldStatusModal } from './components/WorldStatusModal';
import { EGYPT_SCENARIOS } from './data/egyptScenarios';
import {
  advanceMonth,
  computeMonthlyNetBudget,
  CountryActionType,
  createInitialGameState,
  getBudgetCap,
  GuerrillaActionType,
  MONTH_NAMES,
  performCountryAction,
  performGuerrillaAction,
  resolveEventChoice,
  switchPolicy,
  syncAllDynamicFlags,
  toggleRnDProject,
} from './engine/gameEngine';
import {
  ActionReport,
  CampaignRecord,
  DifficultyLevel,
  EventChoice,
  GameState,
} from './types/game';
import { soundEngine } from './utils/audio';

type MedallionId = DrawerTab | 'status' | 'manual';

const STORAGE_ACTIVE_KEY = 'cw2_egypt_active_v2';
const STORAGE_RECORDS_KEY = 'cw2_egypt_records_v2';

export default function App() {
  const [screen, setScreen] = useState<'TITLE' | 'GAME'>('TITLE');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(EGYPT_SCENARIOS[0].id);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('NORMAL');

  const [gameState, setGameState] = useState<GameState | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACTIVE_KEY);
      return saved ? syncAllDynamicFlags(JSON.parse(saved) as GameState) : null;
    } catch {
      return null;
    }
  });

  const [records, setRecords] = useState<CampaignRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RECORDS_KEY);
      return saved ? (JSON.parse(saved) as CampaignRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [activeDrawer, setActiveDrawer] = useState<DrawerTab | null>(null);
  const [showWorldStatus, setShowWorldStatus] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);
  const [showImport, setShowImport] = useState<boolean>(false);
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [notice, setNotice] = useState<{ text: string; isError?: boolean } | null>(null);
  const [recordedOutcomeKey, setRecordedOutcomeKey] = useState<string | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), notice.isError ? 6000 : 4000);
    return () => window.clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    if (!gameState) return;
    try {
      localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage errors
    }

    if (gameState.outcome) {
      const key = `${gameState.scenarioId}-${gameState.turn}`;
      if (recordedOutcomeKey !== key) {
        setRecordedOutcomeKey(key);
        if (gameState.outcome.status === 'VICTORY') {
          soundEngine.playVictory();
        } else {
          soundEngine.playDefeat();
        }
        const scenario = EGYPT_SCENARIOS.find((s) => s.id === gameState.scenarioId);
        const rec: CampaignRecord = {
          id: `${Date.now()}`,
          date: new Date().toLocaleDateString(),
          scenarioTitle: scenario?.title ?? gameState.scenarioId,
          difficulty: gameState.difficulty,
          status: gameState.outcome.status,
          egyptPrestige: gameState.egypt.prestige,
          finalDefcon: gameState.defcon,
          monthsPlayed: gameState.turn,
        };
        setRecords((prev) => {
          const next = [rec, ...prev].slice(0, 8);
          try {
            localStorage.setItem(STORAGE_RECORDS_KEY, JSON.stringify(next));
          } catch {
            // Ignore
          }
          return next;
        });
      }
    }
  }, [gameState, recordedOutcomeKey]);

  const startNewCampaign = () => {
    soundEngine.playTurnAdvance();
    const fresh = createInitialGameState(selectedScenarioId, selectedDifficulty);
    setGameState(fresh);
    setRecordedOutcomeKey(null);
    setActiveDrawer(null);
    setSelectedCountryId(null);
    setShowWorldStatus(false);
    setScreen('GAME');
    setNotice(null);
  };

  const handleContinueCampaign = () => {
    if (!gameState) return;
    soundEngine.playSelect();
    setScreen('GAME');
  };

  const handleMedallionClick = (tab: MedallionId) => {
    soundEngine.playSelect();
    if (tab === 'status') {
      setShowWorldStatus(true);
      setActiveDrawer(null);
      return;
    }
    if (tab === 'manual') {
      setShowRules(true);
      return;
    }
    setActiveDrawer((prev) => (prev === tab ? null : tab));
  };

  const handleCountryAction = (countryId: string, actionType: CountryActionType) => {
    if (!gameState) return;
    const prevDefcon = gameState.defcon;
    const res = performCountryAction(gameState, countryId, actionType);
    setGameState(res.state);
    setNotice({ text: res.message, isError: !res.success });
    if (!res.success) {
      soundEngine.playDefconWarning();
    } else if (res.state.defcon < prevDefcon && res.state.defcon <= 2) {
      soundEngine.playDefconWarning();
    } else {
      soundEngine.playActionSuccess();
    }
  };

  const handleGuerrillaAction = (
    countryId: string,
    guerrillaIndex: number,
    actionType: GuerrillaActionType
  ): ActionReport | null => {
    if (!gameState) return null;
    const res = performGuerrillaAction(gameState, countryId, guerrillaIndex, actionType);
    setGameState(res.state);
    if (!res.success) {
      soundEngine.playDefconWarning();
      setNotice({ text: res.message, isError: true });
      return null;
    }
    soundEngine.playActionSuccess();
    setNotice({ text: res.message, isError: false });
    return res.report ?? null;
  };

  const handleSwitchPolicy = (
    track: 'foreign' | 'society' | 'economic',
    targetId: string
  ) => {
    if (!gameState) return;
    const res = switchPolicy(gameState, track, targetId);
    if (res.error) {
      soundEngine.playDefconWarning();
      setNotice({ text: res.error, isError: true });
      return;
    }
    setGameState(res.state);
    soundEngine.playActionSuccess();
    setNotice({ text: `Adopted new ${track} policy.` });
  };

  const handleToggleRnD = (projectId: string) => {
    if (!gameState) return;
    const next = toggleRnDProject(gameState, projectId);
    setGameState(next);
    soundEngine.playSelect();
  };

  const handleNextMonth = () => {
    if (!gameState || gameState.activeEvent || gameState.outcome) return;
    const prevDefcon = gameState.defcon;
    const next = advanceMonth(gameState);
    setGameState(next);
    if (next.defcon < prevDefcon && next.defcon <= 2) {
      soundEngine.playDefconWarning();
    } else {
      soundEngine.playTurnAdvance();
    }
    const label = `${MONTH_NAMES[next.month - 1]} ${next.year}`;
    setNotice({ text: `Advanced to ${label}.` });
  };

  const handleSelectEventChoice = (choice: EventChoice) => {
    if (!gameState) return;
    const prevDefcon = gameState.defcon;
    const next = resolveEventChoice(gameState, choice);
    setGameState(next);
    if (next.defcon < prevDefcon && next.defcon <= 2) {
      soundEngine.playDefconWarning();
    } else {
      soundEngine.playActionSuccess();
    }
    setNotice({ text: choice.label });
  };

  const handleImportState = (loadedState: GameState) => {
    setGameState(syncAllDynamicFlags(loadedState));
    setRecordedOutcomeKey(null);
    setActiveDrawer(null);
    setSelectedCountryId(null);
    setScreen('GAME');
    soundEngine.playActionSuccess();
    setNotice({ text: 'Loaded saved campaign JSON.' });
  };

  if (screen === 'TITLE' || !gameState) {
    return (
      <>
        <TitleScreen
          selectedScenarioId={selectedScenarioId}
          selectedDifficulty={selectedDifficulty}
          hasSavedGame={Boolean(gameState && !gameState.outcome)}
          records={records}
          onSelectScenario={(id) => {
            soundEngine.playSelect();
            setSelectedScenarioId(id);
          }}
          onSelectDifficulty={(diff) => {
            soundEngine.playSelect();
            setSelectedDifficulty(diff);
          }}
          onStartGame={startNewCampaign}
          onContinueGame={handleContinueCampaign}
          onOpenRules={() => setShowRules(true)}
          onOpenImport={() => setShowImport(true)}
        />
        {showRules && <RulesModal onClose={() => setShowRules(false)} />}
        {showImport && (
          <ImportScenarioModal
            currentState={gameState}
            onImportState={handleImportState}
            onClose={() => setShowImport(false)}
          />
        )}
      </>
    );
  }

  const currentDate = `${MONTH_NAMES[gameState.month - 1] ?? 'Jan'} ${gameState.year}`;
  const budgetInfo = computeMonthlyNetBudget(gameState);
  const budgetCap = getBudgetCap(gameState);

  const medallions: Array<{
    id: MedallionId;
    label: string;
    icon: React.ReactNode;
    ringColor: string;
  }> = [
    {
      id: 'policies',
      label: 'Policies & Doctrine',
      icon: <Landmark className="w-5 h-5" />,
      ringColor: 'border-[#c63527] bg-[#2a1d1f]',
    },
    {
      id: 'dossier',
      label: 'Cairo Dossier & Budget',
      icon: <FileText className="w-5 h-5" />,
      ringColor: 'border-[#d97706] bg-[#292116]',
    },
    {
      id: 'rnd',
      label: 'R&D & Mega-Projects',
      icon: <Factory className="w-5 h-5" />,
      ringColor: 'border-[#547299] bg-[#182230]',
    },
    {
      id: 'uar',
      label: 'Sphere & UAR Protectorates',
      icon: <Flag className="w-5 h-5" />,
      ringColor: 'border-[#4a7c59] bg-[#17261d]',
    },
    {
      id: 'status',
      label: 'World Status',
      icon: <Globe className="w-5 h-5" />,
      ringColor: 'border-[#64748b] bg-[#1a222d]',
    },
    {
      id: 'manual',
      label: 'Manual',
      icon: <HelpCircle className="w-5 h-5" />,
      ringColor: 'border-[#64748b] bg-[#1a222d]',
    },
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#182538] text-[#ebe4d4]">
      {/* Full-Viewport Interactive Cold War II Map */}
      <WorldMap
        state={gameState}
        selectedCountryId={selectedCountryId}
        isModalOpen={Boolean(
          activeDrawer || showWorldStatus || showRules || showImport
        )}
        onSelectCountry={(id) => {
          soundEngine.playSelect();
          setSelectedCountryId(id);
        }}
        onCountryAction={handleCountryAction}
        onGuerrillaAction={handleGuerrillaAction}
        onSwitchPolicy={handleSwitchPolicy}
        onToggleRnD={handleToggleRnD}
      />

      {/* TOP FLOATING HUD BAR */}
      <header className="absolute top-0 left-0 right-0 z-30 px-5 py-2.5 flex items-center justify-between gap-4 bg-gradient-to-b from-[#0e1522]/90 via-[#0e1522]/65 to-transparent pointer-events-none">
        {/* Left: Month/Year + Prestige Counters */}
        <div className="flex items-center gap-6 pointer-events-auto">
          <div className="text-center min-w-[120px]">
            <div className="h-px bg-[#a38b66]/70 mb-1" />
            <div className="font-sans text-sm sm:text-base font-medium text-[#f2eee4] whitespace-nowrap">
              {currentDate}
            </div>
            <div className="h-px bg-[#a38b66]/70 mt-1" />
          </div>

          <div className="hidden md:flex items-center gap-5 font-mono text-sm tabular-nums">
            <div className="flex items-center gap-2" title={`${gameState.egypt.nationName} Prestige`}>
              <CountryFlag
                countryId="egypt"
                flagVariant={gameState.egypt.flagVariant}
                state={gameState}
                alt={gameState.egypt.nationName}
                size="sm"
              />
              <span className="text-[#fbbf24] font-bold">{gameState.egypt.prestige}</span>
            </div>
            <div className="flex items-center gap-2" title="USSR Prestige">
              <CountryFlag countryId="ussr" state={gameState} alt="USSR" size="sm" />
              <span className="text-[#e6e2d8]">{gameState.ussrPrestige}</span>
            </div>
            <div className="flex items-center gap-2" title="USA Prestige">
              <CountryFlag countryId="usa" state={gameState} alt="USA" size="sm" />
              <span className="text-[#e6e2d8]">{gameState.usaPrestige}</span>
            </div>
          </div>
        </div>

        {/* Center: Ribbon Banner + DEFCON 5-4-3-2-1 Meter */}
        <div className="flex items-center gap-5 pointer-events-auto">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSelect();
              setSelectedCountryId((prev) => (prev === 'egypt' ? null : 'egypt'));
            }}
            title="Open Egypt / UAR Supreme Command Screen"
            className="hidden lg:block bg-[#c63527] hover:bg-[#dc3f30] px-5 py-1 transform -skew-x-12 shadow-md border border-[#f2c48d]/30 cursor-pointer transition-colors"
          >
            <span className="block skew-x-12 font-display text-lg font-bold tracking-wider text-[#fdf6e7] uppercase whitespace-nowrap">
              ARAB DREAMS ·{' '}
              {gameState.egypt.nationName === 'United Arab Republic' ? 'UAR' : 'EGYPT'}
            </span>
          </button>

          <div className="flex flex-col items-center">
            <span className="font-display text-[10px] tracking-widest text-[#e07a7a] uppercase leading-none mb-1">
              DEFCON
            </span>
            <div className="flex items-center gap-1 font-display text-sm font-bold tabular-nums">
              {[5, 4, 3, 2, 1].map((lvl) => {
                const active = gameState.defcon === lvl;
                const colors: Record<number, string> = {
                  5: 'bg-[#2b74a8]',
                  4: 'bg-[#4f84b8]',
                  3: 'bg-[#8d769b]',
                  2: 'bg-[#c95b42]',
                  1: 'bg-[#b91c1c]',
                };
                return (
                  <div
                    key={lvl}
                    className={`w-6 h-6 flex items-center justify-center rounded-sm border transition-transform ${
                      colors[lvl]
                    } ${
                      active
                        ? 'border-[#f5f1e8] scale-110 ring-1 ring-[#f5f1e8] text-white'
                        : 'border-[#1d2735] opacity-45 text-[#d8d3c8]'
                    }`}
                  >
                    {lvl}
                  </div>
                );
              })}
            </div>
          </div>

          {gameState.suezWarActive && (
            <div className="hidden xl:flex items-center gap-2 border border-[#b91c1c] bg-[#2a1214]/90 px-2.5 py-1 font-mono text-xs text-[#fecaca] tabular-nums">
              <span>Suez Front</span>
              <span className="font-bold text-[#f87171]">
                Enemy {gameState.enemyForces}
              </span>
            </div>
          )}
        </div>

        {/* Right: Budget + Utility Controls */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div
            className="font-mono text-sm sm:text-base tabular-nums whitespace-nowrap"
            title={`Treasury Reserves: ${
              gameState.egypt.budget < 0
                ? `-$${Math.abs(gameState.egypt.budget)} (In Debt)`
                : `$${gameState.egypt.budget}`
            } · Inflation Cap: $${budgetCap}`}
          >
            <span
              className={
                gameState.egypt.budget < 0 ? 'text-[#f87171] font-bold' : 'text-[#f59e0b] font-bold'
              }
            >
              {gameState.egypt.budget < 0 ? '-$' : '$'}
            </span>
            <span
              className={
                gameState.egypt.budget < 0
                  ? 'text-[#f87171] font-semibold'
                  : 'text-[#f5f1e8] font-semibold'
              }
            >
              {Math.abs(gameState.egypt.budget)}
            </span>
            <span className="text-[#8f9cab] text-xs ml-0.5">/${budgetCap}</span>
            <span
              className={`hidden sm:inline text-xs ml-1.5 ${
                budgetInfo.net >= 0 ? 'text-[#34d399]' : 'text-[#f87171]'
              }`}
            >
              ({budgetInfo.net >= 0 ? `+$${budgetInfo.net}` : `-$${Math.abs(budgetInfo.net)}`}/mo)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="text-[#cbd2dc] hover:text-white cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setShowImport(true)}
            aria-label="Export or import save JSON"
            title="Save / Import JSON"
            className="text-[#cbd2dc] hover:text-white cursor-pointer"
          >
            <Save className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowRules(true)}
            aria-label="Open manual"
            className="text-[#cbd2dc] hover:text-white cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setScreen('TITLE')}
            aria-label="Return to title menu"
            className="text-[#cbd2dc] hover:text-white cursor-pointer"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* LEFT VERTICAL CIRCULAR MEDALLIONS */}
      <nav
        aria-label="Command categories"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3"
      >
        {medallions.map((m) => {
          const isActive = activeDrawer === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleMedallionClick(m.id)}
              title={m.label}
              aria-label={m.label}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-[#f2eee4] transition-transform hover:scale-105 cursor-pointer shadow-lg ${
                m.ringColor
              } ${isActive ? 'ring-2 ring-[#fbbf24] scale-105' : ''}`}
            >
              {m.icon}
            </button>
          );
        })}
      </nav>

      {/* Action Feedback Toast */}
      {notice && (
        <button
          type="button"
          onClick={() => setNotice(null)}
          className={`absolute top-16 left-1/2 -translate-x-1/2 z-50 max-w-xl px-4 py-2 text-xs font-mono shadow-xl cursor-pointer text-left border ${
            notice.isError
              ? 'bg-[#281214]/96 border-[#b91c1c] text-[#fecaca]'
              : 'bg-[#12161c]/95 border-[#736852] text-[#f5f1e8]'
          }`}
        >
          {notice.text}
        </button>
      )}

      {/* Left Medallion Action Drawer */}
      {activeDrawer && (
        <MedallionDrawer
          category={activeDrawer}
          state={gameState}
          onSwitchPolicy={handleSwitchPolicy}
          onToggleRnD={handleToggleRnD}
          onSelectCountry={(countryId) => {
            setSelectedCountryId(countryId);
            soundEngine.playSelect();
          }}
          onClose={() => setActiveDrawer(null)}
        />
      )}

      {/* BOTTOM RIGHT NEXT MONTH ARROW BUTTON */}
      {!selectedCountryId && (
        <div className="absolute bottom-14 right-5 z-30">
          <button
            type="button"
            disabled={Boolean(gameState.activeEvent || gameState.outcome)}
            onClick={handleNextMonth}
            className="relative px-7 py-2.5 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-lg font-bold tracking-wider uppercase disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xl"
            style={{
              clipPath: 'polygon(0% 0%, 86% 0%, 100% 50%, 86% 100%, 0% 100%, 8% 50%)',
            }}
          >
            Next Month
          </button>
        </div>
      )}

      {/* Also keep NEXT MONTH accessible at bottom-center-right when a country card is open */}
      {selectedCountryId && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30">
          <button
            type="button"
            disabled={Boolean(gameState.activeEvent || gameState.outcome)}
            onClick={handleNextMonth}
            className="relative px-7 py-2.5 bg-[#c63527] hover:bg-[#dc3f30] text-white font-display text-lg font-bold tracking-wider uppercase disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xl"
            style={{
              clipPath: 'polygon(0% 0%, 86% 0%, 100% 50%, 86% 100%, 0% 100%, 8% 50%)',
            }}
          >
            Next Month
          </button>
        </div>
      )}

      {/* BOTTOM GLOBAL WIRE TICKER BAR */}
      <footer className="absolute bottom-0 left-0 right-0 z-30 h-9 bg-[#14171c] border-t border-[#2f2b24] px-4 flex items-center gap-4 text-xs">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSelect();
            setShowWorldStatus(true);
          }}
          title="Open World Status and Activities Report"
          aria-label="Open World Status Report"
          className="inline-flex items-center gap-2 text-[#fbbf24] hover:text-white font-display tracking-wider uppercase shrink-0 cursor-pointer"
        >
          <Globe className="w-4 h-4" />
          <span>World Wire</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSelect();
            setShowWorldStatus(true);
          }}
          className="flex-1 flex items-center gap-8 overflow-hidden text-left text-[#dfd9cc] hover:text-white cursor-pointer"
        >
          {gameState.tickerItems.slice(0, 2).map((item) => (
            <span key={item.id} className="truncate flex items-center gap-2">
              <CountryFlag
                countryId={item.actorCountryId}
                flagVariant={item.actorFlagVariant}
                emoji={item.actorFlag}
                state={gameState}
                size="xs"
              />
              <span className="truncate">{item.text}</span>
            </span>
          ))}
        </button>

        <div className="hidden md:flex items-center gap-3 font-mono text-[11px] text-[#9aa6b5] tabular-nums shrink-0">
          <span>Pop {gameState.egypt.popularity}%</span>
          <span>·</span>
          <span>
            3W{' '}
            {gameState.egypt.thirdWorldScore > 0
              ? `+${gameState.egypt.thirdWorldScore}`
              : gameState.egypt.thirdWorldScore}
          </span>
          <span>·</span>
          <span>Ikhwan {gameState.egypt.ikhwanStrength}/20</span>
        </div>
      </footer>

      {/* Modals */}
      {showWorldStatus && (
        <WorldStatusModal
          state={gameState}
          onClose={() => setShowWorldStatus(false)}
        />
      )}

      {gameState.activeEvent && (
        <CrisisModal
          event={gameState.activeEvent}
          state={gameState}
          onSelectChoice={handleSelectEventChoice}
        />
      )}

      {gameState.outcome && (
        <EndGameModal
          state={gameState}
          onPlayAgain={startNewCampaign}
          onReturnTitle={() => setScreen('TITLE')}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      {showImport && (
        <ImportScenarioModal
          currentState={gameState}
          onImportState={handleImportState}
          onClose={() => setShowImport(false)}
        />
      )}
    </div>
  );
}
