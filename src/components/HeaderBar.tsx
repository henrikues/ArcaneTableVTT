/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ConnectedPeer, FogMode, UserRole } from '../types/vtt';
import { Users, Copy, Check, Eye, EyeOff, Sparkles, Settings } from 'lucide-react';

interface HeaderBarProps {
  role: UserRole;
  roomCode: string;
  shareUrl: string;
  connectedPeers: ConnectedPeer[];
  fogEnabled: boolean;
  onToggleFog: () => void;
  fogMode: FogMode;
  onFogModeChange: (mode: FogMode) => void;
  displayNpcHealth: boolean;
  onDisplayNpcHealthChange: (show: boolean) => void;
  displayNpcName: boolean;
  onDisplayNpcNameChange: (show: boolean) => void;
  onRevealAllFog: () => void;
  onResetAllFog: () => void;
  dmFogOpacity: number;
  onDmFogOpacityChange: (opacity: number) => void;
  defaultVisionRadius: number;
  onDefaultVisionRadiusChange: (radius: number) => void;
  dmViewMode: 'master' | 'player-preview';
  onDmViewModeChange: (mode: 'master' | 'player-preview') => void;
  viewingPlayerId: string;
  onViewingPlayerIdChange: (id: string) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  role,
  connectedPeers,
  shareUrl,
  fogEnabled,
  onToggleFog,
  fogMode,
  onFogModeChange,
  displayNpcHealth,
  onDisplayNpcHealthChange,
  displayNpcName,
  onDisplayNpcNameChange,
  onRevealAllFog,
  onResetAllFog,
  dmFogOpacity,
  onDmFogOpacityChange,
  defaultVisionRadius,
  onDefaultVisionRadiusChange,
  dmViewMode,
  onDmViewModeChange,
  viewingPlayerId,
  onViewingPlayerIdChange,
}) => {
  const [copied, setCopied] = useState(false);
  const [showRoster, setShowRoster] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setShowRoster(false);
        setShowSettingsMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const playerPeers = connectedPeers.filter((p) => !p.isHost);

  return (
    <header
      ref={headerRef}
      className="absolute top-0 inset-x-0 h-14 z-30 flex items-center justify-between px-6 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-200"
    >
      {/* Brand & Role Zone */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <img
            src="/favicon.ico"
            alt="ArcaneTable VTT"
            className="w-7 h-7 rounded-md object-cover border border-amber-500/40 shadow-sm shrink-0"
          />
          <h1 className="font-serif font-bold text-base tracking-wide text-white whitespace-nowrap">
            ArcaneTable <span className="text-amber-400 font-sans text-xs font-semibold">VTT</span>
          </h1>
        </div>

        <span className="text-slate-600">·</span>

        <span
          className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
            role === 'dm'
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
          }`}
        >
          {role === 'dm' ? 'Dungeon Master' : 'Adventurer View'}
        </span>
      </div>

      {/* Middle Center: Fog & View Controls (for DM) or Hint (for Player) */}
      <div className="hidden md:flex items-center gap-3">
        {role === 'dm' ? (
          <div className="flex items-center gap-2">
            {/* Quick Fog of War Toggle */}
            <div className="flex items-center bg-slate-950/60 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={onToggleFog}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold transition-colors ${
                  fogEnabled ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                {fogEnabled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>Fog: {fogEnabled ? 'ACTIVE' : 'OFF'}</span>
              </button>
            </div>

            {/* DM View Mode Switch: Master vs Player Preview */}
            <div className="flex items-center bg-slate-950/60 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => onDmViewModeChange('master')}
                className={`px-2.5 py-1 rounded font-medium transition-colors ${
                  dmViewMode === 'master' ? 'bg-slate-800 text-amber-400 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                DM View (See All)
              </button>
              <button
                onClick={() => onDmViewModeChange('player-preview')}
                className={`px-2.5 py-1 rounded font-medium transition-colors ${
                  dmViewMode === 'player-preview'
                    ? 'bg-slate-800 text-cyan-400 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Player Preview
              </button>

              {dmViewMode === 'player-preview' && playerPeers.length > 0 && !(fogEnabled && fogMode === 'shared') && (
                <select
                  value={viewingPlayerId}
                  onChange={(e) => onViewingPlayerIdChange(e.target.value)}
                  className="ml-1.5 px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-xs text-white"
                >
                  <option value="all">Combined View</option>
                  {playerPeers.map((p) => (
                    <option key={p.peerId} value={p.peerId}>
                      {p.playerName}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/50 px-3 py-1.5 rounded-lg border border-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              Click or drag on map to use your <strong>Laser Pointer</strong> and guide the DM
            </span>
          </div>
        )}
      </div>

      {/* Right Actions: DM Settings + Invite OR Player Party + Roster */}
      <div className="flex items-center gap-2.5 shrink-0">
        {role === 'dm' ? (
          <div className="relative">
            <button
              onClick={() => {
                setShowSettingsMenu((prev) => !prev);
                setShowRoster(false);
              }}
              aria-pressed={showSettingsMenu}
              title="Board, Fog & NPC Display Settings"
              className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-semibold transition-colors ${
                showSettingsMenu
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                  : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200'
              }`}
            >
              <Settings className={`w-4 h-4 ${showSettingsMenu ? 'text-slate-950' : 'text-amber-400'}`} />
              <span>Settings</span>
            </button>

            {/* DM Settings Dropdown Menu */}
            {showSettingsMenu && (
              <div className="absolute top-11 right-0 w-80 bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-2xl space-y-4 z-50">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Campaign Settings</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">DM Only</span>
                </div>

                {/* Token / NPC Display Options */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    NPC Token Display (Players)
                  </div>

                  {/* Display NPC Health */}
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium text-slate-200">Display NPC Health</div>
                      <div className="text-[10px] text-slate-500">Show NPC health bars to players</div>
                    </div>
                    <div className="grid grid-cols-2 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px] shrink-0">
                      <button
                        type="button"
                        onClick={() => onDisplayNpcHealthChange(true)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          displayNpcHealth ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        On
                      </button>
                      <button
                        type="button"
                        onClick={() => onDisplayNpcHealthChange(false)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          !displayNpcHealth ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Off
                      </button>
                    </div>
                  </div>

                  {/* Display NPC Name */}
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium text-slate-200">Display NPC Name</div>
                      <div className="text-[10px] text-slate-500">Show NPC names to players</div>
                    </div>
                    <div className="grid grid-cols-2 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px] shrink-0">
                      <button
                        type="button"
                        onClick={() => onDisplayNpcNameChange(true)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          displayNpcName ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        On
                      </button>
                      <button
                        type="button"
                        onClick={() => onDisplayNpcNameChange(false)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          !displayNpcName ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Off
                      </button>
                    </div>
                  </div>
                </div>

                {/* Fog of War Settings */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Fog of War
                    </span>
                    <button
                      type="button"
                      onClick={onToggleFog}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors ${
                        fogEnabled
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {fogEnabled ? 'Active' : 'Off'}
                    </button>
                  </div>

                  {!fogEnabled && (
                    <div className="text-[10px] text-amber-400/90 bg-amber-950/30 border border-amber-800/40 rounded-lg px-2.5 py-1.5">
                      Fog is currently off. Turn Fog Active to apply visibility settings.
                    </div>
                  )}

                  <div className={`space-y-3 transition-opacity ${!fogEnabled ? 'opacity-45 pointer-events-none' : ''}`}>
                    {/* Individual vs Shared Fog */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-200">Fog Sharing</span>
                        <div className="grid grid-cols-2 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px]">
                          <button
                            type="button"
                            disabled={!fogEnabled}
                            onClick={() => onFogModeChange('individual')}
                            className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                              fogMode === 'individual'
                                ? 'bg-cyan-500 text-slate-950 font-bold'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Individual
                          </button>
                          <button
                            type="button"
                            disabled={!fogEnabled}
                            onClick={() => onFogModeChange('shared')}
                            className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                              fogMode === 'shared'
                                ? 'bg-cyan-500 text-slate-950 font-bold'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Shared
                          </button>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        {fogMode === 'shared'
                          ? 'All players share one combined sight map across the party.'
                          : 'Each player only sees areas revealed for their own token.'}
                      </p>
                    </div>

                    {/* Default Vision Radius */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Default Player Vision Radius</span>
                        <span className="font-mono text-cyan-400 font-bold">{defaultVisionRadius} ft</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {[30, 60, 90, 120].map((rad) => (
                          <button
                            type="button"
                            key={rad}
                            disabled={!fogEnabled}
                            onClick={() => onDefaultVisionRadiusChange(rad)}
                            className={`py-1 rounded text-center text-xs font-mono ${
                              defaultVisionRadius === rad
                                ? 'bg-cyan-500 text-slate-950 font-bold'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                            }`}
                          >
                            {rad}ft
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-slate-500">Applied when new players connect to the encounter.</p>
                    </div>

                    {/* DM Shroud Darkness */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>DM Shroud Darkness</span>
                        <span className="font-mono text-amber-400 font-semibold">{Math.round(dmFogOpacity * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        disabled={!fogEnabled}
                        min={0.15}
                        max={0.8}
                        step={0.05}
                        value={dmFogOpacity}
                        onChange={(e) => onDmFogOpacityChange(Number(e.target.value))}
                        className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                      />
                      <p className="text-[10px] text-slate-500">Allows DM to see tokens hidden in the dark.</p>
                    </div>

                    {/* Bulk Reveal / Hide */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        disabled={!fogEnabled}
                        onClick={() => {
                          onRevealAllFog();
                          setShowSettingsMenu(false);
                        }}
                        className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded transition-colors"
                      >
                        Reveal All
                      </button>
                      <button
                        type="button"
                        disabled={!fogEnabled}
                        onClick={() => {
                          onResetAllFog();
                          setShowSettingsMenu(false);
                        }}
                        className="py-1.5 px-2 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 text-xs rounded transition-colors border border-rose-900/40"
                      >
                        Reset Fog
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Connected Party Members (Players Only) */
          <div className="relative">
            <button
              onClick={() => {
                setShowRoster((prev) => !prev);
                setShowSettingsMenu(false);
              }}
              aria-pressed={showRoster}
              title="View Connected Party"
              className="flex items-center gap-2 px-3 py-1.5 border rounded-lg text-xs font-semibold transition-colors bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200"
            >
              <Users className="w-4 h-4 text-slate-400" />
              <span>Party ({connectedPeers.length})</span>
            </button>

            {/* Roster Popup (Player view) */}
            {showRoster && (
              <div className="absolute top-10 right-0 w-64 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl space-y-2 z-50">
                <div className="text-xs font-bold text-slate-300 border-b border-slate-800 pb-1.5 flex items-center justify-between">
                  <span>Connected Adventurers</span>
                  <span className="text-[10px] text-slate-500 font-normal">
                    {connectedPeers.filter((p) => p.status !== 'offline').length} active
                  </span>
                </div>
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {connectedPeers.length === 0 ? (
                    <div className="text-xs text-slate-500 py-2 text-center">Waiting for players to connect...</div>
                  ) : (
                    connectedPeers.map((peer) => {
                      const isOffline = peer.status === 'offline';
                      return (
                        <div
                          key={peer.peerId}
                          className={`flex items-center justify-between text-xs py-1.5 px-2 rounded-lg transition-colors ${
                            isOffline ? 'bg-slate-900/40 text-slate-500 opacity-60' : 'hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                              style={{ backgroundColor: peer.color }}
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-medium text-slate-200 truncate">{peer.playerName}</span>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isOffline ? 'bg-slate-600' : 'bg-emerald-400 animate-pulse'
                                  }`}
                                  title={isOffline ? 'Offline / Disconnected' : 'Connected'}
                                />
                              </div>
                              <div className="text-[9px] text-slate-500 font-mono">
                                {peer.isHost ? 'Dungeon Master' : isOffline ? 'Disconnected' : 'Online'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 ml-2">
                            <span className="text-[10px] text-slate-400 font-mono px-1 bg-slate-800/80 rounded border border-slate-700/50">
                              {peer.isHost ? 'DM' : 'Player'}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share Invite Link */}
        {role === 'dm' && (
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-md ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Invite Players'}</span>
          </button>
        )}
      </div>
    </header>
  );
};
