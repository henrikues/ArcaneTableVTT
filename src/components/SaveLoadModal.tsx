/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  CustomPropAsset,
  FogMode,
  FogRevealShape,
  MapProp,
  MapSettings,
  SavedEncounter,
  TerrainType,
  VttToken,
} from '../types/vtt';
import { X, Save, Download, Upload, Trash2, FolderOpen, Clock, Layers } from 'lucide-react';

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMapSettings: MapSettings;
  currentTokens: VttToken[];
  currentFogShapes: FogRevealShape[];
  currentFogEnabled: boolean;
  defaultVisionRadius: number;
  fogMode?: FogMode;
  displayNpcHealth?: boolean;
  displayNpcName?: boolean;
  currentTerrainTiles: Record<string, TerrainType>;
  currentMapProps: MapProp[];
  currentCustomPropAssets: CustomPropAsset[];
  onLoadEncounter: (encounter: SavedEncounter) => void;
}

const STORAGE_KEY = 'arcane_vtt_saved_encounters';

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  isOpen,
  onClose,
  currentMapSettings,
  currentTokens,
  currentFogShapes,
  currentFogEnabled,
  defaultVisionRadius,
  fogMode = 'individual',
  displayNpcHealth = true,
  displayNpcName = true,
  currentTerrainTiles,
  currentMapProps,
  currentCustomPropAssets,
  onLoadEncounter,
}) => {
  const [saveName, setSaveName] = useState('');
  const [savedList, setSavedList] = useState<SavedEncounter[]>([]);
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('load');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Load saved list from LocalStorage
  const refreshSavedList = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data) as SavedEncounter[];
        setSavedList(Array.isArray(parsed) ? parsed : []);
      } else {
        setSavedList([]);
      }
    } catch {
      setSavedList([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      refreshSavedList();
      setSaveName(currentMapSettings.name || 'D&D Encounter');
      setMessage(null);
    }
  }, [isOpen, currentMapSettings.name]);

  if (!isOpen) return null;

  // Save to LocalStorage
  const handleSaveToLocalStorage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saveName.trim()) return;

    const newEncounter: SavedEncounter = {
      id: `enc-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: saveName.trim(),
      savedAt: Date.now(),
      mapSettings: currentMapSettings,
      tokens: currentTokens,
      fogShapes: currentFogShapes,
      fogEnabled: currentFogEnabled,
      defaultVisionRadius,
      fogMode,
      displayNpcHealth,
      displayNpcName,
      terrainTiles: currentTerrainTiles,
      mapProps: currentMapProps,
      customPropAssets: currentCustomPropAssets,
    };

    try {
      const existing = savedList.filter((item) => item.name !== newEncounter.name);
      const updated = [newEncounter, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedList(updated);
      setMessage({ text: `Encounter "${newEncounter.name}" saved to browser local storage!`, type: 'success' });
      setTimeout(() => setActiveTab('load'), 1200);
    } catch (err) {
      setMessage({ text: 'Failed to save to local storage (storage limit exceeded)', type: 'error' });
    }
  };

  // Export JSON file download
  const handleExportJson = () => {
    const encounter: SavedEncounter = {
      id: `enc-${Date.now()}`,
      name: saveName.trim() || currentMapSettings.name,
      savedAt: Date.now(),
      mapSettings: currentMapSettings,
      tokens: currentTokens,
      fogShapes: currentFogShapes,
      fogEnabled: currentFogEnabled,
      defaultVisionRadius,
      fogMode,
      displayNpcHealth,
      displayNpcName,
      terrainTiles: currentTerrainTiles,
      mapProps: currentMapProps,
      customPropAssets: currentCustomPropAssets,
    };

    const jsonStr = JSON.stringify(encounter, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${encounter.name.toLowerCase().replace(/\s+/g, '_')}_encounter.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ text: 'Encounter JSON downloaded successfully!', type: 'success' });
  };

  // Import JSON file upload
  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.mapSettings && Array.isArray(parsed.tokens)) {
          const encounter: SavedEncounter = {
            id: parsed.id || `enc-${Date.now()}`,
            name: parsed.name || file.name.replace(/\.json$/, ''),
            savedAt: parsed.savedAt || Date.now(),
            mapSettings: parsed.mapSettings,
            tokens: parsed.tokens,
            fogShapes: Array.isArray(parsed.fogShapes) ? parsed.fogShapes : [],
            fogEnabled: parsed.fogEnabled !== undefined ? Boolean(parsed.fogEnabled) : true,
            defaultVisionRadius: Number(parsed.defaultVisionRadius) || 60,
            fogMode: parsed.fogMode === 'shared' ? 'shared' : 'individual',
            displayNpcHealth: parsed.displayNpcHealth !== undefined ? Boolean(parsed.displayNpcHealth) : true,
            displayNpcName: parsed.displayNpcName !== undefined ? Boolean(parsed.displayNpcName) : true,
            terrainTiles: parsed.terrainTiles && typeof parsed.terrainTiles === 'object' ? parsed.terrainTiles : {},
            mapProps: Array.isArray(parsed.mapProps) ? parsed.mapProps : [],
            customPropAssets: Array.isArray(parsed.customPropAssets) ? parsed.customPropAssets : [],
          };

          // Best-effort cache in LocalStorage; never block loading if quota is exceeded
          try {
            const existing = savedList.filter((item) => item.name !== encounter.name);
            const updated = [encounter, ...existing];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            setSavedList(updated);
          } catch {
            // Quota exceeded on large custom maps/props; still load directly onto the board
          }

          onLoadEncounter(encounter);
          onClose();
        } else {
          setMessage({ text: 'Invalid encounter file format.', type: 'error' });
        }
      } catch {
        setMessage({ text: 'Failed to read JSON file.', type: 'error' });
      }
    };
    reader.readAsText(file);
  };

  // Delete from LocalStorage
  const handleDeleteSaved = (id: string, name: string) => {
    const updated = savedList.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSavedList(updated);
    setMessage({ text: `Deleted "${name}"`, type: 'success' });
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[85vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold text-white font-serif">Save & Load Campaign Encounters</h2>
              <p className="text-xs text-slate-400">Preserve tokens, maps, grid, and fog of war across sessions</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 px-6 pt-2 bg-slate-950/40 gap-3">
          <button
            onClick={() => setActiveTab('load')}
            className={`pb-2.5 text-xs font-semibold transition-colors border-b-2 ${
              activeTab === 'load'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Saved Encounters ({savedList.length})
          </button>
          <button
            onClick={() => setActiveTab('save')}
            className={`pb-2.5 text-xs font-semibold transition-colors border-b-2 ${
              activeTab === 'save'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Save Current Board
          </button>
        </div>

        {/* Status Message */}
        {message && (
          <div
            className={`mx-6 mt-3 px-3 py-2 rounded-lg text-xs font-medium ${
              message.type === 'success'
                ? 'bg-emerald-950/60 border border-emerald-800/50 text-emerald-300'
                : 'bg-rose-950/60 border border-rose-800/50 text-rose-300'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeTab === 'save' ? (
            /* TAB: SAVE CURRENT */
            <form onSubmit={handleSaveToLocalStorage} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Encounter Name</label>
                <input
                  type="text"
                  required
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder="e.g. Dungeon Boss Fight, Whispering Ambush"
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800 space-y-1 text-xs text-slate-300">
                <div className="font-semibold text-slate-200 mb-1 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-400" /> Current Encounter Snapshot:
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Map:</span>
                  <span className="font-medium text-slate-200">{currentMapSettings.name}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Tokens on Board:</span>
                  <span className="font-medium text-slate-200">{currentTokens.length} tokens</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Fog of War:</span>
                  <span className="font-medium text-slate-200">
                    {currentFogEnabled
                      ? `${currentFogShapes.length} reveals (${fogMode === 'shared' ? 'Shared' : 'Individual'})`
                      : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>NPC Player Display:</span>
                  <span className="font-medium text-slate-200">
                    Health {displayNpcHealth ? 'On' : 'Off'} · Name {displayNpcName ? 'On' : 'Off'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Player Vision Radius:</span>
                  <span className="font-medium text-slate-200">{defaultVisionRadius} ft</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Built Terrain &amp; Props:</span>
                  <span className="font-medium text-slate-200">
                    {Object.keys(currentTerrainTiles).length} tiles · {currentMapProps.length} props
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow-lg"
                >
                  <Save className="w-4 h-4" /> Save to Browser
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="flex items-center justify-center gap-2 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition-colors border border-slate-700"
                >
                  <Download className="w-4 h-4" /> Export .JSON File
                </button>
              </div>
            </form>
          ) : (
            /* TAB: LOAD SAVED */
            <div className="space-y-4">
              {/* Import JSON button */}
              <label className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-dashed border-slate-700 hover:border-amber-500 bg-slate-800/40 text-xs text-slate-300 cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-amber-400" />
                <span>Upload Encounter from JSON File</span>
                <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
              </label>

              {/* Saved list */}
              <div className="space-y-2">
                {savedList.length === 0 ? (
                  <div className="text-center py-10 text-slate-500 text-xs">
                    No encounters saved yet in this browser. Create your map and click "Save Current Board" above!
                  </div>
                ) : (
                  savedList.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 transition-colors"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {new Date(item.savedAt).toLocaleDateString()} {new Date(item.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <span>·</span>
                          <span>{item.mapSettings?.name || 'Custom Map'}</span>
                          <span>·</span>
                          <span>{item.tokens?.length || 0} tokens</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onLoadEncounter(item);
                            onClose();
                          }}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition-colors shadow-sm"
                        >
                          Load
                        </button>
                        <button
                          onClick={() => handleDeleteSaved(item.id, item.name)}
                          className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors"
                          title="Delete saved encounter"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
