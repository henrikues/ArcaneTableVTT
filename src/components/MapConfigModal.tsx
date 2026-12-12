/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DEFAULT_MAPS } from '../data/defaultAssets';
import { MapSettings } from '../types/vtt';
import { X, Upload, Check, Grid } from 'lucide-react';

interface MapConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: MapSettings;
  gridSnap: boolean;
  onToggleGridSnap: () => void;
  onSaveSettings: (settings: MapSettings) => void;
}

export const MapConfigModal: React.FC<MapConfigModalProps> = ({
  isOpen,
  onClose,
  currentSettings,
  gridSnap,
  onToggleGridSnap,
  onSaveSettings,
}) => {
  const [name, setName] = useState(currentSettings.name);
  const [imageUrl, setImageUrl] = useState(currentSettings.imageUrl);
  const [width, setWidth] = useState(currentSettings.width);
  const [height, setHeight] = useState(currentSettings.height);
  const [gridSize, setGridSize] = useState(currentSettings.gridSize);
  const [gridType, setGridType] = useState(currentSettings.gridType);
  const [gridColor, setGridColor] = useState(currentSettings.gridColor);
  const [gridOpacity, setGridOpacity] = useState(currentSettings.gridOpacity);

  useEffect(() => {
    if (isOpen) {
      setName(currentSettings.name);
      setImageUrl(currentSettings.imageUrl);
      setWidth(currentSettings.width);
      setHeight(currentSettings.height);
      setGridSize(currentSettings.gridSize);
      setGridType(currentSettings.gridType);
      setGridColor(currentSettings.gridColor);
      setGridOpacity(currentSettings.gridOpacity);
    }
  }, [isOpen, currentSettings]);

  if (!isOpen) return null;

  const handleCustomMapUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        const customUrl = ev.target.result;
        setImageUrl(customUrl);
        setName(file.name.replace(/\.[^/.]+$/, ''));

        // Read natural image dimensions
        const img = new Image();
        img.onload = () => {
          setWidth(img.width || 1800);
          setHeight(img.height || 1200);
        };
        img.src = customUrl;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (preset: (typeof DEFAULT_MAPS)[0]) => {
    setName(preset.name);
    setImageUrl(preset.imageUrl);
    setWidth(preset.width);
    setHeight(preset.height);
    setGridSize(preset.gridSize);
    setGridType(preset.gridType);
    setGridColor(preset.gridColor);
    setGridOpacity(preset.gridOpacity);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      name,
      imageUrl,
      width,
      height,
      gridSize,
      gridType,
      gridColor,
      gridOpacity,
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white font-serif">Battlemap & Grid Setup</h2>
            <p className="text-xs text-slate-400">Select map backdrop, scale dimensions & configure grid</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Preset Maps */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Preset Fantasy Battlemaps
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {DEFAULT_MAPS.map((mapPreset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleSelectPreset(mapPreset)}
                  className={`flex flex-col p-2.5 rounded-xl border text-left transition-all ${
                    name === mapPreset.name
                      ? 'border-amber-500 bg-amber-950/20 shadow-md'
                      : 'border-slate-800 bg-slate-800/40 hover:border-slate-600'
                  }`}
                >
                  <div className="w-full h-20 rounded-lg overflow-hidden bg-slate-950 mb-2 border border-slate-800">
                    <img src={mapPreset.imageUrl} alt={mapPreset.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white truncate">{mapPreset.name}</span>
                    {name === mapPreset.name && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {mapPreset.width}x{mapPreset.height}px
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Or Upload Custom Battlemap
            </label>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-xl p-4 cursor-pointer bg-slate-800/30 transition-colors">
              <Upload className="w-6 h-6 text-slate-400 mb-1" />
              <span className="text-xs text-slate-300 font-medium">Click to upload custom map (JPG, PNG, WebP, SVG)</span>
              <span className="text-[11px] text-slate-500">Supports high-res digital battlemaps</span>
              <input type="file" accept="image/*" onChange={handleCustomMapUpload} className="hidden" />
            </label>
          </div>

          {/* Grid Settings */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Tactical Grid Overlay</span>
              <button
                type="button"
                onClick={onToggleGridSnap}
                className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-colors ${
                  gridSnap
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                Snap to Grid: {gridSnap ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Grid Display</label>
                <select
                  value={gridType}
                  onChange={(e) => setGridType(e.target.value as 'square' | 'none')}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="square">Square 5ft Grid</option>
                  <option value="none">Disabled (No Grid)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Cell Size (px / 5ft)</label>
                <input
                  type="number"
                  min={30}
                  max={150}
                  step={5}
                  value={gridSize}
                  onChange={(e) => setGridSize(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Grid Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={gridColor}
                    onChange={(e) => setGridColor(e.target.value)}
                    className="w-10 h-8 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer"
                  />
                  <span className="text-xs font-mono text-slate-300">{gridColor}</span>
                </div>
              </div>
            </div>

            {/* Grid Opacity Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Grid Line Opacity</span>
                <span className="font-mono text-amber-400">{Math.round(gridOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.8}
                step={0.05}
                value={gridOpacity}
                onChange={(e) => setGridOpacity(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition-colors shadow-lg"
            >
              Apply Map & Grid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
