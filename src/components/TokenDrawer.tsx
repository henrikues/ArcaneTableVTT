/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { STARTER_TOKENS } from '../data/defaultAssets';
import { MONSTER_CATALOG, MonsterCatalogEntry, getMonsterTokenUrl } from '../data/monsterCatalog';
import { ConnectedPeer, VttToken } from '../types/vtt';
import { X, Plus, Upload, Trash2, Eye, EyeOff, UserCheck, UserX, Search, ChevronLeft, ChevronRight, Pencil, Check } from 'lucide-react';
import { playTokenPlaceSound } from '../utils/audio';

interface TokenDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: VttToken[];
  connectedPeers?: ConnectedPeer[];
  defaultVisionRadius?: number;
  onSpawnToken: (token: Omit<VttToken, 'id'>) => void;
  onDeleteToken: (tokenId: string) => void;
  onToggleVisibility: (tokenId: string) => void;
  onAssignToken: (tokenId: string, peerId?: string, playerName?: string, color?: string) => void;
  onChangeTokenVision?: (tokenId: string, visionRadius: number) => void;
  onRenameToken?: (tokenId: string, newName: string) => void;
  onKickPeer?: (peerId: string) => void;
}

type ExistingTokenOption =
  | {
      kind: 'starter';
      key: string;
      name: string;
      subtitle: string;
      searchText: string;
      avatarUrl: string;
      color: string;
      hp: number;
      ac: number;
      size: number;
      isMonster: boolean;
    }
  | {
      kind: 'monster';
      key: string;
      name: string;
      subtitle: string;
      searchText: string;
      monster: MonsterCatalogEntry;
      color: string;
      hp: number;
      ac: number;
      size: number;
      isMonster: true;
    };

export const TokenDrawer: React.FC<TokenDrawerProps> = ({
  isOpen,
  onClose,
  tokens,
  connectedPeers = [],
  defaultVisionRadius = 60,
  onSpawnToken,
  onDeleteToken,
  onToggleVisibility,
  onAssignToken,
  onChangeTokenVision,
  onRenameToken,
  onKickPeer,
}) => {
  const [tab, setTab] = useState<'roster' | 'players' | 'monsters' | 'custom'>('players');

  // Custom token form state
  const [customName, setCustomName] = useState('');
  const [nameEditedManually, setNameEditedManually] = useState(false);
  const [customHp, setCustomHp] = useState(30);
  const [customAc, setCustomAc] = useState(14);
  const [customSize, setCustomSize] = useState(1);
  const [customColor, setCustomColor] = useState('#EF4444');
  const [customIsMonster, setCustomIsMonster] = useState(false);
  const [customImageUri, setCustomImageUri] = useState<string | null>(null);
  const [customAssignedPeerId, setCustomAssignedPeerId] = useState<string>('');
  const [customVision, setCustomVision] = useState<number>(defaultVisionRadius);
  const [pickedExistingKey, setPickedExistingKey] = useState<string | null>(null);

  // Active Board inline rename state
  const [editingTokenId, setEditingTokenId] = useState<string | null>(null);
  const [editingTokenName, setEditingTokenName] = useState('');

  // Search queries across all sub-tabs
  const [playerSearch, setPlayerSearch] = useState('');
  const [rosterSearch, setRosterSearch] = useState('');
  const [monsterSearch, setMonsterSearch] = useState('');
  const [customPickerSearch, setCustomPickerSearch] = useState('');

  // Variant picker state for multi-variant monster artwork
  const [variantIndices, setVariantIndices] = useState<Record<string, number>>({});

  // Sorted player peers (A-Z)
  const sortedPlayerPeers = useMemo(
    () =>
      connectedPeers
        .filter((p) => !p.isHost)
        .sort((a, b) => a.playerName.localeCompare(b.playerName)),
    [connectedPeers]
  );

  // Filtered players (A-Z)
  const filteredPlayers = useMemo(() => {
    const q = playerSearch.trim().toLowerCase();
    if (!q) return sortedPlayerPeers;
    return sortedPlayerPeers.filter(
      (p) =>
        p.playerName.toLowerCase().includes(q) ||
        p.peerId.toLowerCase().includes(q)
    );
  }, [sortedPlayerPeers, playerSearch]);

  // All board tokens sorted alphabetically (A-Z) — includes custom, hero, and monster tokens
  const sortedBoardTokens = useMemo(
    () => [...tokens].sort((a, b) => a.name.localeCompare(b.name)),
    [tokens]
  );

  // Filtered active board tokens (A-Z)
  const filteredRosterTokens = useMemo(() => {
    const q = rosterSearch.trim().toLowerCase();
    if (!q) return sortedBoardTokens;
    return sortedBoardTokens.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.assignedPlayerName && t.assignedPlayerName.toLowerCase().includes(q)) ||
        (t.isMonster ? 'monster npc' : 'hero player').includes(q)
    );
  }, [sortedBoardTokens, rosterSearch]);

  // Filtered monsters (A-Z)
  const filteredMonsters = useMemo(() => {
    const q = monsterSearch.trim().toLowerCase();
    const list = q
      ? MONSTER_CATALOG.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.creatureType.toLowerCase().includes(q) ||
            m.sizeLabel.toLowerCase().includes(q) ||
            `cr ${m.cr}`.toLowerCase() === q ||
            m.cr.toLowerCase() === q
        )
      : MONSTER_CATALOG;
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [monsterSearch]);

  // Combined library of all starter tokens (heroes + starter monsters) and monster catalog (A-Z)
  const allExistingTokens = useMemo<ExistingTokenOption[]>(() => {
    const starters: ExistingTokenOption[] = STARTER_TOKENS.map((s) => ({
      kind: 'starter',
      key: `starter:${s.name}`,
      name: s.name,
      subtitle: s.isMonster ? 'Starter Monster' : 'Starter Hero',
      searchText: `${s.name} ${s.isMonster ? 'starter monster' : 'starter hero'}`.toLowerCase(),
      avatarUrl: s.avatarUrl,
      color: s.color,
      hp: s.hpMax,
      ac: s.ac ?? 10,
      size: s.size,
      isMonster: s.isMonster,
    }));

    const monsters: ExistingTokenOption[] = MONSTER_CATALOG.map((m) => ({
      kind: 'monster',
      key: `monster:${m.name}`,
      name: m.name,
      subtitle: `${m.creatureType} · CR ${m.cr}`,
      searchText: `${m.name} ${m.creatureType} ${m.sizeLabel} cr ${m.cr} monster`.toLowerCase(),
      monster: m,
      color: m.color,
      hp: m.hp,
      ac: m.ac,
      size: m.size,
      isMonster: true,
    }));

    return [...starters, ...monsters].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  // Filtered existing tokens for the + Custom picker (A-Z)
  const filteredExistingTokens = useMemo(() => {
    const q = customPickerSearch.trim().toLowerCase();
    if (!q) return allExistingTokens;
    return allExistingTokens.filter((item) => item.searchText.includes(q));
  }, [allExistingTokens, customPickerSearch]);

  if (!isOpen) return null;

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setCustomImageUri(ev.target.result);
        setPickedExistingKey(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const assignedPeer = sortedPlayerPeers.find((p) => p.peerId === customAssignedPeerId);

    playTokenPlaceSound();
    onSpawnToken({
      name: customName.trim(),
      avatarUrl:
        customImageUri ||
        `data:image/svg+xml;utf8,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="45" fill="${encodeURIComponent(
          assignedPeer ? assignedPeer.color : customColor
        )}" /><text x="50" y="55" font-size="28" fill="white" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${encodeURIComponent(
          customName.substring(0, 2).toUpperCase()
        )}</text></svg>`,
      size: customSize,
      rotation: 0,
      hpCurrent: customHp,
      hpMax: customHp,
      ac: customAc,
      isMonster: customIsMonster,
      color: assignedPeer ? assignedPeer.color : customColor,
      visibleToPlayers: true,
      assignedPeerId: assignedPeer ? assignedPeer.peerId : undefined,
      assignedPlayerName: assignedPeer ? assignedPeer.playerName : undefined,
      visionRadius: customVision,
      x: 900,
      y: 600,
    });

    setCustomName('');
    setNameEditedManually(false);
    setCustomImageUri(null);
    setPickedExistingKey(null);
    setCustomAssignedPeerId('');
    setCustomPickerSearch('');
    setCustomIsMonster(false);
    setTab('roster');
  };

  const handleStartRenameToken = (token: VttToken) => {
    setEditingTokenId(token.id);
    setEditingTokenName(token.name);
  };

  const handleCommitRenameToken = (tokenId: string) => {
    const trimmed = editingTokenName.trim();
    if (trimmed && onRenameToken) {
      onRenameToken(tokenId, trimmed);
    }
    setEditingTokenId(null);
    setEditingTokenName('');
  };

  const handleCancelRenameToken = () => {
    setEditingTokenId(null);
    setEditingTokenName('');
  };

  const handleSpawnCatalogMonster = (monster: MonsterCatalogEntry) => {
    const idx = variantIndices[monster.name] || 0;
    const path = monster.variants[idx] || monster.variants[0];
    playTokenPlaceSound();
    onSpawnToken({
      name: monster.name,
      avatarUrl: getMonsterTokenUrl(path),
      size: monster.size,
      rotation: 0,
      hpCurrent: monster.hp,
      hpMax: monster.hp,
      ac: monster.ac,
      isMonster: true,
      color: monster.color,
      visibleToPlayers: true,
      visionRadius: defaultVisionRadius,
      x: 900 + (Math.random() * 120 - 60),
      y: 600 + (Math.random() * 120 - 60),
    });
  };

  const cycleMonsterVariant = (monster: MonsterCatalogEntry, delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (monster.variants.length <= 1) return;
    const current = variantIndices[monster.name] || 0;
    const next = (current + delta + monster.variants.length) % monster.variants.length;
    setVariantIndices((prev) => ({ ...prev, [monster.name]: next }));

    if (pickedExistingKey === `monster:${monster.name}`) {
      setCustomImageUri(getMonsterTokenUrl(monster.variants[next] || monster.variants[0]));
    }
  };

  // Redirect DM to "+ Custom" tab pre-filled for this connected player
  const handleStartSpawnForPlayer = (peer: ConnectedPeer) => {
    setCustomName(peer.playerName);
    setNameEditedManually(true);
    setCustomAssignedPeerId(peer.peerId);
    setCustomColor(peer.color);
    setCustomIsMonster(false);
    setCustomImageUri(null);
    setPickedExistingKey(null);
    setCustomVision(defaultVisionRadius);
    setCustomHp(45);
    setCustomAc(15);
    setCustomSize(1);
    setTab('custom');
  };

  const handleSelectExistingInCustom = (item: ExistingTokenOption) => {
    const imgUrl =
      item.kind === 'starter'
        ? item.avatarUrl
        : getMonsterTokenUrl(
            item.monster.variants[variantIndices[item.monster.name] || 0] ||
              item.monster.variants[0]
          );

    setCustomImageUri(imgUrl);
    setPickedExistingKey(item.key);

    // If not currently configuring a player-assigned token, also pre-fill template stats/name
    if (!customAssignedPeerId) {
      if (!nameEditedManually || !customName.trim()) {
        setCustomName(item.name);
        setNameEditedManually(false);
      }
      setCustomHp(item.hp);
      setCustomAc(item.ac);
      setCustomSize(item.size);
      setCustomColor(item.color);
      setCustomIsMonster(item.isMonster);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-96 bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/80 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <div>
          <h2 className="text-base font-bold text-white font-serif tracking-wide">Tactical Tokens & Players</h2>
          <p className="text-xs text-slate-400">Spawn tokens, assign players & manage visibility</p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 px-3 pt-2 gap-1 bg-slate-950/40 overflow-x-auto">
        <button
          onClick={() => setTab('players')}
          className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
            tab === 'players'
              ? 'border-amber-500 text-amber-400 bg-slate-900/80'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Players ({sortedPlayerPeers.length})
        </button>
        <button
          onClick={() => setTab('roster')}
          className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
            tab === 'roster'
              ? 'border-amber-500 text-amber-400 bg-slate-900/80'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Active Board ({tokens.length})
        </button>
        <button
          onClick={() => setTab('monsters')}
          className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
            tab === 'monsters'
              ? 'border-amber-500 text-amber-400 bg-slate-900/80'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          + Monsters
        </button>
        <button
          onClick={() => setTab('custom')}
          className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
            tab === 'custom'
              ? 'border-amber-500 text-amber-400 bg-slate-900/80'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          + Custom
        </button>
      </div>

      {/* Content Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* TAB 1: CONNECTED PLAYERS & TOKEN ASSIGNMENT */}
        {tab === 'players' && (
          <div className="space-y-3">
            {/* Sticky Search Bar */}
            <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-md pb-2 -mx-1 px-1 pt-0.5 space-y-1.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={playerSearch}
                  onChange={(e) => setPlayerSearch(e.target.value)}
                  placeholder="Search connected players..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
                {playerSearch && (
                  <button
                    type="button"
                    onClick={() => setPlayerSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                <span>
                  {filteredPlayers.length} of {sortedPlayerPeers.length} players (A–Z)
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800 text-xs text-slate-300">
              <span className="font-semibold text-amber-400 block mb-0.5">Player Token Assignment:</span>
              <span>Assign any board token to connected players or click Spawn Token to create one in + Custom.</span>
            </div>

            {sortedPlayerPeers.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No players connected yet. Send your invite link using the top bar!
              </div>
            ) : filteredPlayers.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No players matched &ldquo;{playerSearch}&rdquo;.
              </div>
            ) : (
              filteredPlayers.map((peer) => {
                const assignedToken = sortedBoardTokens.find((t) => t.assignedPeerId === peer.peerId);

                return (
                  <div
                    key={peer.peerId}
                    className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full shadow-md shrink-0"
                          style={{ backgroundColor: peer.color }}
                        />
                        <div>
                          <div className="text-xs font-bold text-white">{peer.playerName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">ID: {peer.peerId.substring(0, 10)}...</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {assignedToken ? (
                          <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50">
                            <UserCheck className="w-3 h-3" /> Assigned
                          </span>
                        ) : (
                          <button
                            onClick={() => handleStartSpawnForPlayer(peer)}
                            className="text-[11px] font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 px-2.5 py-1 rounded-lg transition-colors shadow-sm flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" /> Spawn Token
                          </button>
                        )}
                        {onKickPeer && (
                          <button
                            onClick={() => onKickPeer(peer.peerId)}
                            title="Remove player from session"
                            className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded transition-colors"
                          >
                            <UserX className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Token selector for this player (includes ALL board tokens, custom + starter + monster, A-Z) */}
                    <div className="pt-2 border-t border-slate-800/80">
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Assigned Miniature</div>
                      <select
                        value={assignedToken ? assignedToken.id : ''}
                        onChange={(e) => {
                          const tokId = e.target.value;
                          if (!tokId) {
                            if (assignedToken) {
                              onAssignToken(assignedToken.id, undefined, undefined);
                            }
                          } else {
                            onAssignToken(tokId, peer.peerId, peer.playerName, peer.color);
                          }
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                      >
                        <option value="">-- No Token Assigned --</option>
                        {sortedBoardTokens.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                            {t.isMonster ? ' [NPC]' : ''}
                            {t.assignedPlayerName ? ` (assigned to ${t.assignedPlayerName})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    {assignedToken && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                        <div className="flex justify-between text-[11px] text-slate-400">
                          <span>Vision Range (Fog)</span>
                          <span className="font-mono text-cyan-400 font-bold">
                            {assignedToken.visionRadius || defaultVisionRadius} ft
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {[30, 60, 90, 120].map((radius) => (
                            <button
                              type="button"
                              key={radius}
                              onClick={() => onChangeTokenVision?.(assignedToken.id, radius)}
                              className={`py-1 rounded text-center text-[11px] font-mono transition-colors ${
                                (assignedToken.visionRadius || defaultVisionRadius) === radius
                                  ? 'bg-cyan-500 text-slate-950 font-bold'
                                  : 'bg-slate-900 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
                              }`}
                            >
                              {radius}ft
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: ACTIVE TOKENS ON BOARD */}
        {tab === 'roster' && (
          <div className="space-y-3">
            {/* Sticky Search Bar */}
            <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-md pb-2 -mx-1 px-1 pt-0.5 space-y-1.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={rosterSearch}
                  onChange={(e) => setRosterSearch(e.target.value)}
                  placeholder="Search active board tokens or owners..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
                {rosterSearch && (
                  <button
                    type="button"
                    onClick={() => setRosterSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                <span>
                  {filteredRosterTokens.length} of {sortedBoardTokens.length} tokens (A–Z)
                </span>
              </div>
            </div>

            {sortedBoardTokens.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                No tokens on canvas. Click + Monsters or + Custom above to summon!
              </div>
            ) : filteredRosterTokens.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No active tokens matched &ldquo;{rosterSearch}&rdquo;.
              </div>
            ) : (
              <div className="space-y-2">
                {filteredRosterTokens.map((token) => {
                  const isEditing = editingTokenId === token.id;

                  return (
                  <div
                    key={token.id}
                    className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <img
                          src={token.avatarUrl}
                          alt={token.name}
                          className="w-10 h-10 rounded-full border-2 object-cover shrink-0"
                          style={{ borderColor: token.color }}
                        />
                        <div className="min-w-0 flex-1">
                          {isEditing ? (
                            <div className="flex items-center gap-1 mb-0.5">
                              <input
                                type="text"
                                autoFocus
                                value={editingTokenName}
                                onChange={(e) => setEditingTokenName(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleCommitRenameToken(token.id);
                                  } else if (e.key === 'Escape') {
                                    e.preventDefault();
                                    handleCancelRenameToken();
                                  }
                                }}
                                className="w-full min-w-0 px-2 py-0.5 bg-slate-900 border border-amber-500 rounded text-xs font-bold text-white focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => handleCommitRenameToken(token.id)}
                                title="Save name"
                                className="p-1 text-emerald-400 hover:bg-emerald-950/50 rounded transition-colors shrink-0"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={handleCancelRenameToken}
                                title="Cancel rename"
                                className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors shrink-0"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="text-xs font-bold text-white flex items-center gap-1.5 min-w-0">
                              <span
                                className="truncate cursor-pointer hover:text-amber-300 transition-colors"
                                onDoubleClick={() => handleStartRenameToken(token)}
                                title="Double-click or click pencil to rename"
                              >
                                {token.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleStartRenameToken(token)}
                                title="Rename token"
                                className="p-0.5 text-slate-400 hover:text-amber-400 rounded transition-colors shrink-0"
                              >
                                <Pencil className="w-3 h-3" />
                              </button>
                              <span className="text-[10px] text-slate-400 font-mono shrink-0">({token.size}x{token.size})</span>
                            </div>
                          )}
                          <div className="text-[11px] text-slate-400 font-mono">
                            HP: {token.hpCurrent}/{token.hpMax} · AC: {token.ac ?? 10}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => onToggleVisibility(token.id)}
                          title={token.visibleToPlayers ? 'Visible to players' : 'Hidden from players'}
                          className={`p-1.5 rounded-lg transition-colors ${
                            token.visibleToPlayers
                              ? 'text-emerald-400 hover:bg-emerald-950/40'
                              : 'text-slate-500 hover:bg-slate-700'
                          }`}
                        >
                          {token.visibleToPlayers ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => onDeleteToken(token.id)}
                          title="Remove Token"
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Token Assignment & Vision */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px]">
                      <span className="text-slate-400">Owner:</span>
                      <select
                        value={token.assignedPeerId || ''}
                        onChange={(e) => {
                          const targetId = e.target.value;
                          const peer = sortedPlayerPeers.find((p) => p.peerId === targetId);
                          onAssignToken(token.id, targetId || undefined, peer?.playerName, peer?.color);
                        }}
                        className="px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-xs text-white"
                      >
                        <option value="">Unassigned (DM)</option>
                        {sortedPlayerPeers.map((p) => (
                          <option key={p.peerId} value={p.peerId}>
                            {p.playerName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ALPHABETICAL MONSTER CATALOG (TooManyTokens + 5e SRD Stats) */}
        {tab === 'monsters' && (
          <div className="space-y-3">
            {/* Sticky Search Bar */}
            <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-md pb-2 -mx-1 px-1 pt-0.5 space-y-1.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={monsterSearch}
                  onChange={(e) => setMonsterSearch(e.target.value)}
                  placeholder="Search monsters (e.g. Goblin, Dragon, Undead)..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
                {monsterSearch && (
                  <button
                    type="button"
                    onClick={() => setMonsterSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                <span>
                  {filteredMonsters.length} of {MONSTER_CATALOG.length} monsters (A–Z)
                </span>
                <span>5e SRD Stats · TooManyTokens</span>
              </div>
            </div>

            {filteredMonsters.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No monsters matched &ldquo;{monsterSearch}&rdquo;. Try another name or creature type.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {filteredMonsters.map((monster) => {
                  const vIdx = variantIndices[monster.name] || 0;
                  const imgUrl = getMonsterTokenUrl(monster.variants[vIdx] || monster.variants[0]);

                  return (
                    <div
                      key={monster.name}
                      onClick={() => handleSpawnCatalogMonster(monster)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSpawnCatalogMonster(monster);
                        }
                      }}
                      className="flex flex-col items-center p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-amber-500/70 hover:bg-slate-800 transition-all text-center group cursor-pointer relative"
                    >
                      {/* Token Thumbnail + Variant Switcher */}
                      <div className="relative flex items-center justify-center mb-2">
                        {monster.variants.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => cycleMonsterVariant(monster, -1, e)}
                            title="Previous token variant"
                            className="p-0.5 text-slate-400 hover:text-white hover:bg-slate-700/80 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <img
                          src={imgUrl}
                          alt={monster.name}
                          loading="lazy"
                          className="w-14 h-14 rounded-full border-2 object-cover bg-slate-950 group-hover:scale-105 transition-transform mx-1"
                          style={{ borderColor: monster.color }}
                        />
                        {monster.variants.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => cycleMonsterVariant(monster, 1, e)}
                            title="Next token variant"
                            className="p-0.5 text-slate-400 hover:text-white hover:bg-slate-700/80 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <span className="text-xs font-bold text-white truncate max-w-full leading-tight">
                        {monster.name}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate max-w-full">
                        {monster.sizeLabel} {monster.creatureType} · CR {monster.cr}
                      </span>
                      <span className="text-[10px] text-slate-300 font-mono mt-0.5">
                        HP {monster.hp} · AC {monster.ac}
                      </span>

                      <div className="mt-1.5 flex items-center justify-center gap-2 text-[10px]">
                        <span className="text-amber-400 flex items-center gap-0.5 font-semibold opacity-80 group-hover:opacity-100">
                          <Plus className="w-3 h-3" /> Summon
                        </span>
                        {monster.variants.length > 1 && (
                          <span className="text-slate-500 font-mono">
                            {vIdx + 1}/{monster.variants.length}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: CUSTOM TOKEN CREATOR */}
        {tab === 'custom' && (
          <form onSubmit={handleCreateCustom} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Character / Monster Name</label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => {
                  setCustomName(e.target.value);
                  setNameEditedManually(true);
                }}
                placeholder="e.g. Bugbear, Owlbear, Rogue"
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Assign to Player directly */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Assign to Player (Optional)</label>
              <select
                value={customAssignedPeerId}
                onChange={(e) => {
                  const nextPeerId = e.target.value;
                  setCustomAssignedPeerId(nextPeerId);
                  const selectedPeer = sortedPlayerPeers.find((p) => p.peerId === nextPeerId);
                  if (selectedPeer) {
                    setCustomIsMonster(false);
                    setCustomColor(selectedPeer.color);
                    if (!customName.trim() || !nameEditedManually) {
                      setCustomName(selectedPeer.playerName);
                    }
                  }
                }}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Unassigned (DM Controlled) --</option>
                {sortedPlayerPeers.map((p) => (
                  <option key={p.peerId} value={p.peerId}>
                    {p.playerName}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Max HP</label>
                <input
                  type="number"
                  min={1}
                  value={customHp}
                  onChange={(e) => setCustomHp(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Armor Class (AC)</label>
                <input
                  type="number"
                  min={1}
                  value={customAc}
                  onChange={(e) => setCustomAc(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Size (Squares)</label>
                <select
                  value={customSize}
                  onChange={(e) => setCustomSize(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value={1}>1x1 (Medium)</option>
                  <option value={2}>2x2 (Large)</option>
                  <option value={3}>3x3 (Huge)</option>
                  <option value={4}>4x4 (Gargantuan)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Fog Vision (Feet)</label>
                <input
                  type="number"
                  min={10}
                  max={240}
                  step={10}
                  value={customVision}
                  onChange={(e) => setCustomVision(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Ring Color</label>
              <input
                type="color"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="w-full h-8 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Custom Portrait Upload */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-300">Portrait Artwork</label>
                {customImageUri && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomImageUri(null);
                      setPickedExistingKey(null);
                    }}
                    className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    Clear portrait
                  </button>
                )}
              </div>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-xl p-3 cursor-pointer bg-slate-800/40 transition-colors">
                {customImageUri ? (
                  <div className="flex flex-col items-center gap-1.5">
                    <img
                      src={customImageUri}
                      alt="Preview"
                      className="w-16 h-16 rounded-full object-cover border-2 bg-slate-950"
                      style={{ borderColor: customColor }}
                    />
                    <span className="text-[10px] text-slate-400">Click to upload another image</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-slate-400">
                    <Upload className="w-5 h-5 mb-1 text-slate-500" />
                    <span className="text-[11px]">Upload PNG / JPG / WEBP or pick below</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleCustomUpload} className="hidden" />
              </label>
            </div>

            {/* Pick from Existing Monster & Starter Tokens */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-300">
                  Pick from Existing Tokens
                </label>
                <span className="text-[10px] text-slate-400">
                  {filteredExistingTokens.length} of {allExistingTokens.length} (A–Z)
                </span>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={customPickerSearch}
                  onChange={(e) => setCustomPickerSearch(e.target.value)}
                  placeholder="Search starter heroes & monster tokens..."
                  className="w-full pl-8 pr-7 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
                {customPickerSearch && (
                  <button
                    type="button"
                    onClick={() => setCustomPickerSearch('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
                    title="Clear search"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/60 p-2">
                {filteredExistingTokens.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-[11px]">
                    No existing tokens matched &ldquo;{customPickerSearch}&rdquo;.
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-1.5">
                    {filteredExistingTokens.map((item) => {
                      const isSelected = pickedExistingKey === item.key;
                      const vIdx =
                        item.kind === 'monster' ? variantIndices[item.monster.name] || 0 : 0;
                      const thumbUrl =
                        item.kind === 'starter'
                          ? item.avatarUrl
                          : getMonsterTokenUrl(
                              item.monster.variants[vIdx] || item.monster.variants[0]
                            );

                      return (
                        <div
                          key={item.key}
                          onClick={() => handleSelectExistingInCustom(item)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectExistingInCustom(item);
                            }
                          }}
                          className={`flex flex-col items-center p-1.5 rounded-lg border transition-all text-center cursor-pointer group ${
                            isSelected
                              ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500/40'
                              : 'bg-slate-800/60 border-slate-700/60 hover:border-amber-500/60 hover:bg-slate-800'
                          }`}
                        >
                          <div className="relative flex items-center justify-center mb-1">
                            {item.kind === 'monster' && item.monster.variants.length > 1 && (
                              <button
                                type="button"
                                onClick={(e) => cycleMonsterVariant(item.monster, -1, e)}
                                title="Previous variant"
                                className="p-0.5 text-slate-400 hover:text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <ChevronLeft className="w-3 h-3" />
                              </button>
                            )}
                            <img
                              src={thumbUrl}
                              alt={item.name}
                              loading="lazy"
                              className="w-10 h-10 rounded-full border object-cover bg-slate-950"
                              style={{ borderColor: item.color }}
                            />
                            {item.kind === 'monster' && item.monster.variants.length > 1 && (
                              <button
                                type="button"
                                onClick={(e) => cycleMonsterVariant(item.monster, 1, e)}
                                title="Next variant"
                                className="p-0.5 text-slate-400 hover:text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <span className="text-[10px] font-semibold text-white truncate max-w-full leading-tight">
                            {item.name}
                          </span>
                          <span className="text-[9px] text-slate-400 truncate max-w-full">
                            {item.kind === 'monster' && item.monster.variants.length > 1
                              ? `${vIdx + 1}/${item.monster.variants.length} · ${item.subtitle}`
                              : item.subtitle}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition-colors shadow-lg"
            >
              Summon Custom Token
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
