/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Dices, RotateCcw } from 'lucide-react';
import { playDiceRollSound } from '../utils/audio';

interface RollRecord {
  id: string;
  dice: string;
  rolls: number[];
  modifier: number;
  total: number;
  isCrit: boolean;
  isFumble: boolean;
  advMode?: 'adv' | 'dis';
  time: string;
}

interface DiceRollerProps {
  isOpen: boolean;
  onClose: () => void;
  playerName: string;
}

export const DiceRoller: React.FC<DiceRollerProps> = ({ isOpen, onClose, playerName }) => {
  const [modifier, setModifier] = useState<number>(0);
  const [advMode, setAdvMode] = useState<'normal' | 'adv' | 'dis'>('normal');
  const [history, setHistory] = useState<RollRecord[]>([]);

  if (!isOpen) return null;

  const rollDice = (sides: number) => {
    playDiceRollSound();

    let rolls: number[] = [];
    let total = 0;
    let isCrit = false;
    let isFumble = false;

    if (sides === 20 && advMode !== 'normal') {
      const r1 = Math.floor(Math.random() * 20) + 1;
      const r2 = Math.floor(Math.random() * 20) + 1;
      rolls = [r1, r2];
      const chosen = advMode === 'adv' ? Math.max(r1, r2) : Math.min(r1, r2);
      total = chosen + modifier;
      isCrit = chosen === 20;
      isFumble = chosen === 1;
    } else {
      const r = Math.floor(Math.random() * sides) + 1;
      rolls = [r];
      total = r + modifier;
      if (sides === 20) {
        isCrit = r === 20;
        isFumble = r === 1;
      }
    }

    const record: RollRecord = {
      id: Math.random().toString(36).substring(2, 9),
      dice: `d${sides}`,
      rolls,
      modifier,
      total,
      isCrit,
      isFumble,
      advMode: sides === 20 && advMode !== 'normal' ? advMode : undefined,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };

    setHistory((prev) => [record, ...prev.slice(0, 15)]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 w-80 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-4 flex flex-col space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Dices className="w-5 h-5 text-amber-400" />
          <h3 className="text-sm font-bold text-white font-serif">Dice Roller</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* D20 Advantage / Disadvantage Mode */}
      <div className="flex rounded-lg bg-slate-950/60 p-1 border border-slate-800">
        <button
          onClick={() => setAdvMode('normal')}
          className={`flex-1 py-1 text-xs font-semibold rounded transition-colors ${
            advMode === 'normal' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Normal
        </button>
        <button
          onClick={() => setAdvMode('adv')}
          className={`flex-1 py-1 text-xs font-semibold rounded transition-colors ${
            advMode === 'adv' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Advantage
        </button>
        <button
          onClick={() => setAdvMode('dis')}
          className={`flex-1 py-1 text-xs font-semibold rounded transition-colors ${
            advMode === 'dis' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Disadvantage
        </button>
      </div>

      {/* Modifier Input */}
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>Roll Modifier:</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setModifier((m) => m - 1)}
            className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold"
          >
            -
          </button>
          <span className="w-8 text-center font-mono font-bold text-amber-400">
            {modifier >= 0 ? `+${modifier}` : modifier}
          </span>
          <button
            onClick={() => setModifier((m) => m + 1)}
            className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold"
          >
            +
          </button>
          {modifier !== 0 && (
            <button onClick={() => setModifier(0)} className="text-[10px] text-slate-500 hover:text-slate-300 ml-1">
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Quick Dice Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {[20, 12, 10, 8, 6, 4, 100].map((sides) => (
          <button
            key={sides}
            onClick={() => rollDice(sides)}
            className={`py-2 px-1 rounded-xl border text-xs font-bold transition-all shadow-md active:scale-95 ${
              sides === 20
                ? 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/40 text-amber-300 col-span-2'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
            }`}
          >
            d{sides}
          </button>
        ))}
      </div>

      {/* Roll History */}
      <div className="pt-2 border-t border-slate-800 space-y-1.5 max-h-48 overflow-y-auto">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Recent Rolls</span>
          {history.length > 0 && (
            <button onClick={() => setHistory([])} className="hover:text-white flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-4 text-xs text-slate-600">Click a die to roll</div>
        ) : (
          history.map((rec) => (
            <div
              key={rec.id}
              className={`flex items-center justify-between p-2 rounded-lg text-xs border ${
                rec.isCrit
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : rec.isFumble
                  ? 'bg-rose-950/40 border-rose-500/50 text-rose-300'
                  : 'bg-slate-800/40 border-slate-800 text-slate-300'
              }`}
            >
              <div>
                <span className="font-bold mr-1">{rec.dice}</span>
                <span className="text-[10px] text-slate-400">
                  [{rec.rolls.join(', ')}]
                  {rec.modifier !== 0 && (rec.modifier > 0 ? ` +${rec.modifier}` : ` ${rec.modifier}`)}
                </span>
                {rec.advMode && (
                  <span className="ml-1 text-[9px] uppercase px-1 rounded bg-slate-800 font-mono">
                    {rec.advMode}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <span className="font-mono text-sm font-bold text-white">{rec.total}</span>
                {rec.isCrit && <span className="text-[10px] font-bold text-emerald-400">NAT 20</span>}
                {rec.isFumble && <span className="text-[10px] font-bold text-rose-400">NAT 1</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
