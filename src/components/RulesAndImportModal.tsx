import React, { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { GameState } from '../types/game';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-title"
    >
      <div className="max-w-2xl w-full rounded-sm border border-[#615642] bg-[#14181f] p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#2b3442]">
          <h2 id="manual-title" className="font-display text-2xl font-bold text-[#f2eee4] uppercase">
            How to Play · Egypt (Minor Power)
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manual"
            className="w-7 h-7 bg-[#e5dcc5] text-[#14171d] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#cbd2dc] leading-relaxed">
          <div>
            <h3 className="font-display text-base font-semibold text-[#fbbf24] uppercase mb-1">
              1. Minor Power Survival & Popularity
            </h3>
            <p className="text-xs text-[#b5bec9]">
              You command Egypt (and potentially the United Arab Republic) caught between Washington and Moscow. Watch Nasser’s Popularity (0–100): if it falls to 0 while Nasser rules, a military coup ends the game immediately. Muslim Brotherhood (Ikhwan) strength rises when Popularity drops or concessions are granted.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-[#fbbf24] uppercase mb-1">
              2. Third World Score (-10 to +10)
            </h3>
            <p className="text-xs text-[#b5bec9]">
              Your Third World Score reflects anti-colonial standing. Keeping it very high (≥ +8) or very low (≤ -6) unlocks a +$5/month strategic dividend from either Non-Aligned trade or superpower backing.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-[#fbbf24] uppercase mb-1">
              3. Map Diplomacy, Treaties & UAR Protectorates
            </h3>
            <p className="text-xs text-[#b5bec9]">
              Click any nation on the map to improve relations, send economic aid, sign treaties, organize opposition, or fund guerrillas. Defense Pacts are restricted to your sphere of influence and blocked with monarchies (before 1967), hardline Islamic states, or People’s Republics unless Egypt adopts Pro-Soviet Alignment. Once the UAR holds 3+ protectorates, manage Provincial Neglect using Speak to the People and Economic Aid before separatists revolt.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-[#fbbf24] uppercase mb-1">
              4. Policies & R&D Mega-Projects
            </h3>
            <p className="text-xs text-[#b5bec9]">
              Foreign, Society, and Economic Policies run on 12-month cycles (24 months & 500 Prestige to escape Deep State, Dying Dream, or Economic Stagnation fail-states). Once the Aswan High Dam begins, keep it funded in R&D or Popularity will bleed every month.
            </p>
          </div>

          <div className="pt-3 border-t border-[#2b3442] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#fbbf24] uppercase">
              5. Credits, Inspiration &amp; Original Game
            </h3>
            <div className="text-xs text-[#cbd2dc] space-y-1">
              <div>
                <span className="text-[#f2eee4] font-semibold">Writing:</span> Asuka (aside from
                where the text explicitly states it belongs to someone else).
              </div>
              <div>
                <span className="text-[#f2eee4] font-semibold">Major Inspiration:</span> Maestro
                Cinetik, developer of <span className="italic">Cold War II</span> (created with his
                blessing).
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="https://store.steampowered.com/app/3204120"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1b2838] hover:bg-[#2a3f5a] border border-[#66c0f4]/60 text-xs font-display tracking-wider uppercase text-[#f2eee4]"
              >
                <span>Cold War II on Steam</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#66c0f4]" />
              </a>
              <a
                href="https://www.patreon.com/maestrocinetik"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2a1714] hover:bg-[#3d201c] border border-[#ff424d]/65 text-xs font-display tracking-wider uppercase text-[#f2eee4]"
              >
                <span>Maestro Cinetik Patreon</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#ff767d]" />
              </a>
            </div>
            <div className="pt-2 text-[11px] font-mono text-[#8f9cab]">
              A project of Asuka-Takanami Games · All rights to third-party images, portraits,
              flags, trademarks, and referenced assets belong to their current owners.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ImportScenarioModalProps {
  currentState: GameState | null;
  onImportState: (loadedState: GameState) => void;
  onClose: () => void;
}

export const ImportScenarioModal: React.FC<ImportScenarioModalProps> = ({
  currentState,
  onImportState,
  onClose,
}) => {
  const [jsonText, setJsonText] = useState(() =>
    currentState ? JSON.stringify(currentState, null, 2) : ''
  );
  const [error, setError] = useState<string | null>(null);

  const handleLoad = () => {
    try {
      const parsed = JSON.parse(jsonText) as GameState;
      if (!parsed || !parsed.scenarioId || !parsed.egypt || !parsed.countries) {
        setError('Invalid save JSON: expected scenarioId, egypt, and countries fields.');
        return;
      }
      onImportState(parsed);
      onClose();
    } catch {
      setError('Invalid JSON syntax. Check quotes, brackets, and trailing commas.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-egypt-title"
    >
      <div className="max-w-3xl w-full rounded-sm border border-[#615642] bg-[#14181f] p-6">
        <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#2b3442]">
          <h2 id="import-egypt-title" className="font-display text-2xl font-bold text-[#f2eee4] uppercase">
            Campaign Save Export & Import JSON
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close importer"
            className="w-7 h-7 bg-[#e5dcc5] text-[#14171d] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#b5bec9] mb-3">
          Copy your active campaign JSON below to back up progress, or paste a saved JSON campaign state to resume from any turn.
        </p>

        <textarea
          value={jsonText}
          onChange={(e) => {
            setJsonText(e.target.value);
            setError(null);
          }}
          placeholder="Paste a saved Cold War II: Egypt GameState JSON here..."
          rows={14}
          spellCheck={false}
          className="w-full rounded-sm border border-[#2b3442] bg-[#0b0e13] p-3 font-mono text-xs text-[#e6e2d8] focus:outline-none focus:border-[#d97706]"
        />

        {error && <p className="text-xs text-[#f87171] mt-2">{error}</p>}

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium border border-[#324054] text-[#cbd2dc] hover:bg-[#1e2530] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleLoad}
            disabled={!jsonText.trim()}
            className="px-4 py-2 text-xs font-display tracking-wider uppercase bg-[#c63527] text-white hover:bg-[#dc3f30] disabled:opacity-45 cursor-pointer"
          >
            Load Campaign JSON
          </button>
        </div>
      </div>
    </div>
  );
};
