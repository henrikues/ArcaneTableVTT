/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BuiltInPropType,
  CustomPropAsset,
  MapBuilderMode,
  TerrainType,
} from '../types/vtt';
import { BUILTIN_PROPS, TERRAIN_OPTIONS } from '../data/mapBuilderAssets';
import {
  Eraser,
  Grid,
  Layers,
  PencilRuler,
  RotateCw,
  Trash2,
  Trees,
  Upload,
  X,
} from 'lucide-react';

export interface SelectedPropSpec {
  name: string;
  propType: BuiltInPropType | 'custom';
  imageUrl: string;
  widthSquares: number;
  heightSquares: number;
  assetId?: string;
}

interface MapBuilderPanelProps {
  isOpen: boolean;
  onClose: () => void;
  builderMode: MapBuilderMode;
  onBuilderModeChange: (mode: MapBuilderMode) => void;
  selectedTerrain: TerrainType;
  onSelectTerrain: (terrain: TerrainType) => void;
  selectedProp: SelectedPropSpec;
  onSelectProp: (prop: SelectedPropSpec) => void;
  propRotation: number;
  onPropRotationChange: (deg: number) => void;
  customPropAssets: CustomPropAsset[];
  onAddCustomPropAsset: (asset: CustomPropAsset) => void;
  onRemoveCustomPropAsset: (assetId: string) => void;
  terrainCount: number;
  propCount: number;
  onSwitchToBlankCanvas: () => void;
  onClearAllBuilderObjects: () => void;
}

export const MapBuilderPanel: React.FC<MapBuilderPanelProps> = ({
  isOpen,
  onClose,
  builderMode,
  onBuilderModeChange,
  selectedTerrain,
  onSelectTerrain,
  selectedProp,
  onSelectProp,
  propRotation,
  onPropRotationChange,
  customPropAssets,
  onAddCustomPropAsset,
  onRemoveCustomPropAsset,
  terrainCount,
  propCount,
  onSwitchToBlankCanvas,
  onClearAllBuilderObjects,
}) => {
  const [uploadSizeW, setUploadSizeW] = useState(1);
  const [uploadSizeH, setUploadSizeH] = useState(1);

  if (!isOpen) return null;

  const handleUploadCustomItem = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ') || 'Custom Item';
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        const asset: CustomPropAsset = {
          id: `cprop-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          name: cleanName,
          imageUrl: ev.target.result,
          defaultWidthSquares: uploadSizeW,
          defaultHeightSquares: uploadSizeH,
        };
        onAddCustomPropAsset(asset);
        onSelectProp({
          name: asset.name,
          propType: 'custom',
          imageUrl: asset.imageUrl,
          widthSquares: asset.defaultWidthSquares,
          heightSquares: asset.defaultHeightSquares,
          assetId: asset.id,
        });
        onBuilderModeChange('prop');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="fixed left-20 top-20 z-30 w-80 max-h-[calc(100vh-6.5rem)] bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/50">
        <div className="flex items-center gap-2">
          <PencilRuler className="w-4 h-4 text-amber-400" />
          <div>
            <h3 className="text-sm font-bold text-white font-serif leading-tight">Map Architect</h3>
            <p className="text-[10px] text-slate-400">Build terrain &amp; place props on grid</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="Close Map Architect (Select tool)"
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-3 gap-1 p-2 bg-slate-950/40 border-b border-slate-800">
        <button
          type="button"
          onClick={() => onBuilderModeChange('terrain')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            builderMode === 'terrain'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Terrain</span>
        </button>
        <button
          type="button"
          onClick={() => onBuilderModeChange('prop')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            builderMode === 'prop'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Trees className="w-3.5 h-3.5" />
          <span>Props</span>
        </button>
        <button
          type="button"
          onClick={() => onBuilderModeChange('erase')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            builderMode === 'erase'
              ? 'bg-rose-500 text-white font-bold shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Eraser className="w-3.5 h-3.5" />
          <span>Erase</span>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
        {/* TERRAIN BLOCK PALETTE */}
        {builderMode === 'terrain' && (
          <div className="space-y-3">
            <p className="text-[11px] text-slate-400 bg-slate-950/50 border border-slate-800 rounded-lg px-2.5 py-2">
              Click or drag on the map to fill individual 5ft grid blocks.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {TERRAIN_OPTIONS.map((t) => {
                const isSelected = selectedTerrain === t.type;
                return (
                  <button
                    type="button"
                    key={t.type}
                    onClick={() => onSelectTerrain(t.type)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500/40'
                        : 'bg-slate-800/60 border-slate-700/60 hover:border-slate-500 hover:bg-slate-800'
                    }`}
                  >
                    <img
                      src={t.tileUrl}
                      alt={t.label}
                      className="w-9 h-9 rounded-lg object-cover border border-slate-900 shrink-0 shadow-inner"
                    />
                    <span className="text-xs font-semibold text-white truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PROPS & CUSTOM ITEMS PALETTE */}
        {builderMode === 'prop' && (
          <div className="space-y-3">
            <p className="text-[11px] text-slate-400 bg-slate-950/50 border border-slate-800 rounded-lg px-2.5 py-2">
              Click an empty square to place. Drag placed props to move, or right-click a prop to rotate or delete.
            </p>

            {/* Built-in Props */}
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Standard Props
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {BUILTIN_PROPS.map((prop) => {
                  const isSelected =
                    selectedProp.propType === prop.propType && !selectedProp.assetId;
                  return (
                    <button
                      type="button"
                      key={prop.propType}
                      onClick={() =>
                        onSelectProp({
                          name: prop.name,
                          propType: prop.propType,
                          imageUrl: prop.imageUrl,
                          widthSquares: prop.defaultWidthSquares,
                          heightSquares: prop.defaultHeightSquares,
                        })
                      }
                      className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500/40'
                          : 'bg-slate-800/60 border-slate-700/60 hover:border-slate-500 hover:bg-slate-800'
                      }`}
                    >
                      <div className="w-11 h-11 flex items-center justify-center bg-slate-950/70 rounded-lg mb-1 p-1 border border-slate-800">
                        <img
                          src={prop.imageUrl}
                          alt={prop.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-white truncate max-w-full">
                        {prop.name}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">
                        {prop.defaultWidthSquares}x{prop.defaultHeightSquares}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Placement Size & Rotation Controls */}
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-medium">Placement Size (Squares)</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={selectedProp.widthSquares}
                    onChange={(e) =>
                      onSelectProp({
                        ...selectedProp,
                        widthSquares: Math.max(1, Math.min(8, Number(e.target.value) || 1)),
                      })
                    }
                    className="w-11 px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-xs text-white text-center font-mono focus:outline-none focus:border-amber-500"
                  />
                  <span className="text-slate-500">×</span>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={selectedProp.heightSquares}
                    onChange={(e) =>
                      onSelectProp({
                        ...selectedProp,
                        heightSquares: Math.max(1, Math.min(8, Number(e.target.value) || 1)),
                      })
                    }
                    className="w-11 px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-xs text-white text-center font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-medium">Rotation ({propRotation}°)</span>
                <div className="flex items-center gap-1">
                  {[0, 90, 180, 270].map((deg) => (
                    <button
                      type="button"
                      key={deg}
                      onClick={() => onPropRotationChange(deg)}
                      className={`px-1.5 py-0.5 rounded font-mono text-[10px] transition-colors ${
                        propRotation === deg
                          ? 'bg-amber-500 text-slate-950 font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onPropRotationChange((propRotation + 90) % 360)}
                    title="Rotate 90° (R)"
                    className="p-1 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded transition-colors"
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Uploaded Items */}
            <div className="space-y-2 pt-1 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Uploaded Custom Items
                </span>
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <span>Size:</span>
                  <select
                    value={`${uploadSizeW}x${uploadSizeH}`}
                    onChange={(e) => {
                      const [w, h] = e.target.value.split('x').map(Number);
                      setUploadSizeW(w);
                      setUploadSizeH(h);
                    }}
                    className="bg-slate-800 border border-slate-700 rounded px-1 py-0.5 text-[10px] text-white"
                  >
                    <option value="1x1">1x1</option>
                    <option value="2x1">2x1</option>
                    <option value="1x2">1x2</option>
                    <option value="2x2">2x2</option>
                    <option value="3x3">3x3</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center justify-center gap-2 py-2 px-3 border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-xl cursor-pointer bg-slate-800/40 transition-colors text-xs text-slate-300 font-medium">
                <Upload className="w-4 h-4 text-amber-400" />
                <span>Upload Item (PNG / JPG / SVG)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadCustomItem}
                  className="hidden"
                />
              </label>

              {customPropAssets.length > 0 && (
                <div className="grid grid-cols-3 gap-1.5 max-h-40 overflow-y-auto pt-1">
                  {customPropAssets.map((asset) => {
                    const isSelected = selectedProp.assetId === asset.id;
                    return (
                      <div
                        key={asset.id}
                        onClick={() =>
                          onSelectProp({
                            name: asset.name,
                            propType: 'custom',
                            imageUrl: asset.imageUrl,
                            widthSquares: asset.defaultWidthSquares,
                            heightSquares: asset.defaultHeightSquares,
                            assetId: asset.id,
                          })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProp({
                              name: asset.name,
                              propType: 'custom',
                              imageUrl: asset.imageUrl,
                              widthSquares: asset.defaultWidthSquares,
                              heightSquares: asset.defaultHeightSquares,
                              assetId: asset.id,
                            });
                          }
                        }}
                        className={`relative flex flex-col items-center p-1.5 rounded-xl border text-center cursor-pointer transition-all group ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500/40'
                            : 'bg-slate-800/60 border-slate-700/60 hover:border-slate-500 hover:bg-slate-800'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveCustomPropAsset(asset.id);
                          }}
                          title="Remove from palette"
                          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                        <div className="w-10 h-10 flex items-center justify-center bg-slate-950/70 rounded-lg mb-1 p-1 border border-slate-800">
                          <img
                            src={asset.imageUrl}
                            alt={asset.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-white truncate max-w-full">
                          {asset.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ERASE MODE */}
        {builderMode === 'erase' && (
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Eraser className="w-3.5 h-3.5 text-rose-400" />
                <span>Terrain &amp; Prop Eraser</span>
              </div>
              <p className="text-[11px] text-rose-200/80">
                Click or drag across grid squares to erase painted terrain blocks, or click any placed prop to remove it from the map.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Quick Map Controls */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/50 space-y-2">
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span>{terrainCount} terrain blocks</span>
          <span>{propCount} placed props</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onSwitchToBlankCanvas}
            className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[11px] font-semibold text-slate-200 transition-colors"
          >
            <Grid className="w-3.5 h-3.5 text-amber-400" />
            <span>Blank Canvas</span>
          </button>
          <button
            type="button"
            onClick={onClearAllBuilderObjects}
            disabled={terrainCount === 0 && propCount === 0}
            className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-rose-950/50 hover:bg-rose-900/70 disabled:opacity-40 disabled:pointer-events-none border border-rose-900/50 rounded-lg text-[11px] font-semibold text-rose-300 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Built</span>
          </button>
        </div>
      </div>
    </div>
  );
};
