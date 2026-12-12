/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ActiveTool, ConnectedPeer, UserRole } from '../types/vtt';
import {
  MousePointer,
  Sparkles,
  MapPin,
  Eye,
  EyeOff,
  Ruler,
  Users,
  Map as MapIcon,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Dice5,
  FolderOpen,
  PencilRuler,
} from 'lucide-react';

interface ToolbarProps {
  role: UserRole;
  activeTool: ActiveTool;
  onSelectTool: (tool: ActiveTool) => void;
  fogEnabled: boolean;
  onToggleFog: () => void;
  onOpenTokenDrawer: () => void;
  onOpenMapSettings: () => void;
  onOpenDiceRoller: () => void;
  onOpenSaveLoad: () => void;
  isTokenDrawerOpen?: boolean;
  isMapModalOpen?: boolean;
  isDiceRollerOpen?: boolean;
  isSaveLoadOpen?: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  brushRadius: number;
  onBrushRadiusChange: (radius: number) => void;
  connectedPeers?: ConnectedPeer[];
  fogTargetPlayerId?: string;
  onFogTargetPlayerChange?: (id: string) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  role,
  activeTool,
  onSelectTool,
  fogEnabled,
  onToggleFog,
  onOpenTokenDrawer,
  onOpenMapSettings,
  onOpenDiceRoller,
  onOpenSaveLoad,
  isTokenDrawerOpen = false,
  isMapModalOpen = false,
  isDiceRollerOpen = false,
  isSaveLoadOpen = false,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  brushRadius,
  onBrushRadiusChange,
  connectedPeers = [],
  fogTargetPlayerId = 'all',
  onFogTargetPlayerChange,
}) => {
  return (
    <div className="absolute left-4 top-20 z-30 flex flex-col gap-2">
      {/* Primary Tool Palette */}
      <div className="flex flex-col bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-1.5 shadow-2xl space-y-1">
        {/* DM Move Tool */}
        {role === 'dm' && (
          <button
            onClick={() => onSelectTool('select')}
            title="Select & Move Tokens (V)"
            className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
              activeTool === 'select'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <MousePointer className="w-5 h-5" />
          </button>
        )}

        {/* Laser Pointer (Both) */}
        <button
          onClick={() => onSelectTool('laser')}
          title="Laser Pointer (L) - Hold & drag to guide party"
          className={`p-2.5 rounded-lg transition-colors flex items-center justify-center relative ${
            activeTool === 'laser'
              ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          {role === 'player' && (
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
          )}
        </button>

        {/* Tactical Ping Tool (Both) */}
        <button
          onClick={() => onSelectTool('ping')}
          title="Tactical Ping (P) - Click map to alert party"
          className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
            activeTool === 'ping'
              ? 'bg-purple-500 text-white font-bold shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <MapPin className="w-5 h-5" />
        </button>

        {/* Distance Ruler (Both) */}
        <button
          onClick={() => onSelectTool('measure')}
          title="Distance Ruler (M) - Measure 5ft movements"
          className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
            activeTool === 'measure'
              ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Ruler className="w-5 h-5" />
        </button>

        {/* Dice Roller Tray (Both) */}
        <button
          onClick={onOpenDiceRoller}
          aria-pressed={isDiceRollerOpen}
          title="Dice Tray (D20, D12, D8...) - Click again to close"
          className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
            isDiceRollerOpen
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400'
          }`}
        >
          <Dice5 className="w-5 h-5" />
        </button>

        {/* Fog of War Reveal (DM Only) */}
        {role === 'dm' && (
          <>
            <div className="h-px bg-slate-800 my-1" />

            <button
              onClick={() => onSelectTool('fog-reveal')}
              title="Reveal Fog Brush (F)"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                activeTool === 'fog-reveal'
                  ? 'bg-sky-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Eye className="w-5 h-5" />
            </button>

            <button
              onClick={() => onSelectTool('fog-hide')}
              title="Conceal Fog Brush"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                activeTool === 'fog-hide'
                  ? 'bg-rose-500 text-white font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <EyeOff className="w-5 h-5" />
            </button>

            <div className="h-px bg-slate-800 my-1" />
          </>
        )}

        {/* DM Management Drawers */}
        {role === 'dm' && (
          <>
            <button
              onClick={onOpenTokenDrawer}
              aria-pressed={isTokenDrawerOpen}
              title="Spawn Tokens & Assign Players (T) - Click again to close"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                isTokenDrawerOpen
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400'
              }`}
            >
              <Users className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenMapSettings}
              aria-pressed={isMapModalOpen}
              title="Battlemap & Grid Setup - Click again to close"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                isMapModalOpen
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400'
              }`}
            >
              <MapIcon className="w-5 h-5" />
            </button>

            <button
              onClick={() => onSelectTool(activeTool === 'map-builder' ? 'select' : 'map-builder')}
              aria-pressed={activeTool === 'map-builder'}
              title="Map Architect: Terrain & Props (B) - Click again to close"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                activeTool === 'map-builder'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400'
              }`}
            >
              <PencilRuler className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenSaveLoad}
              aria-pressed={isSaveLoadOpen}
              title="Save & Load Encounters (Local Storage & JSON) - Click again to close"
              className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${
                isSaveLoadOpen
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-amber-400'
              }`}
            >
              <FolderOpen className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* DM Fog Brush Size & Target Player Selector */}
      {role === 'dm' && (activeTool === 'fog-reveal' || activeTool === 'fog-hide') && (
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-2xl flex flex-col gap-2 w-44">
          <div className="flex justify-between text-[11px] text-slate-300">
            <span>Brush Size</span>
            <span className="font-mono text-amber-400 font-semibold">{brushRadius}px</span>
          </div>
          <input
            type="range"
            min={40}
            max={250}
            step={10}
            value={brushRadius}
            onChange={(e) => onBrushRadiusChange(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
          />

          {/* Reveal Target: All vs Specific Player */}
          {onFogTargetPlayerChange && (
            <div className="pt-1.5 border-t border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">Reveal Target</span>
              <select
                value={fogTargetPlayerId}
                onChange={(e) => onFogTargetPlayerChange(e.target.value)}
                className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-[11px] text-white focus:outline-none focus:border-amber-500"
              >
                <option value="all">All Players</option>
                {connectedPeers
                  .filter((p) => !p.isHost)
                  .map((peer) => (
                    <option key={peer.peerId} value={peer.peerId}>
                      {peer.playerName}
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* Viewport Zoom Controls */}
      <div className="flex flex-col bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-1 shadow-2xl space-y-1">
        <button
          onClick={onZoomIn}
          title="Zoom In (+)"
          className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          title="Zoom Out (-)"
          className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={onResetZoom}
          title="Reset Zoom / Center Map"
          className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
