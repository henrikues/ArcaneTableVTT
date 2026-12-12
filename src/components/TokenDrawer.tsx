/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { STARTER_TOKENS } from '../data/defaultAssets';
import { MONSTER_CATALOG, MonsterCatalogEntry, getMonsterTokenUrl } from '../data/monsterCatalog';
import { ConnectedPeer, VttToken } from '../types/vtt';
import { X, Plus, Upload, Trash2, Eye, EyeOff, UserCheck, UserX, Search, ChevronLeft, ChevronRight } from 'lucide-react';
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
  onKickPeer?: (peerId: string) => void;
}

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
  onKickPeer,
}) => {
  const [tab, setTab] = useState<'roster' | 'players' | 'monsters' | 'heroes' | 'custom'>('players');

  // Custom token form state
  const [customName, setCustomName] = useState('');
  const [customHp, setCustomHp] = useState(30);
  const [customAc, setCustomAc] = useState(14);
  const [customSize, setCustomSize] = useState(1);
  const [customColor, setCustomColor] = useState('#EF4444');
  const [customIsMonster, setCustomIsMonster] = useState(true);
  const [customImageUri, setCustomImageUri] = useState<string | null>(null);
  const [customAssignedPeerId, setCustomAssignedPeerId] = useState<string>('');
  const [customVision, setCustomVision] = useState<number>(defaultVisionRadius);

  // Monster catalog search & variant picker state
  const [monsterSearch, setMonsterSearch] = useState('');
  const [variantIndices, setVariantIndices] = useState<Record<string, number>>({});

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

  if (!isOpen) return null;

  const playerPeers = connectedPeers.filter((p) => !p.isHost);

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setCustomImageUri(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const assignedPeer = playerPeers.find((p) => p.peerId === customAssignedPeerId);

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
    setCustomImageUri(null);
    setCustomAssignedPeerId('');
    setTab('roster');
  };

  const handleSpawnStarter = (starter: (typeof STARTER_TOKENS)[0]) => {
    playTokenPlaceSound();
    onSpawnToken({
      ...starter,
      visionRadius: defaultVisionRadius,
      x: 900 + (Math.random() * 120 - 60),
      y: 600 + (Math.random() * 120 - 60),
    });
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
    if (monster.variants.length <= 1) return;
    setVariantIndices((prev) => {
      const current = prev[monster.name] || 0;
      const next = (current + delta + monster.variants.length) % monster.variants.length;
      return { ...prev, [monster.name]: next };
    });
  };

  // Quick Spawn a token for a connected player
  const handleQuickSpawnForPlayer = (peer: ConnectedPeer) => {
    playTokenPlaceSound();
    onSpawnToken({
      name: peer.playerName,
      avatarUrl: `data:image/svg+xml;utf8,<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="%230F172A" stroke="${encodeURIComponent(
        peer.color
      )}" stroke-width="6" /><circle cx="60" cy="60" r="48" fill="none" stroke="${encodeURIComponent(
        peer.color
      )}" stroke-width="2" /><text x="60" y="68" font-family="Cinzel, serif" font-size="36" font-weight="bold" fill="%23FFFFFF" text-anchor="middle" dominant-baseline="middle">🛡️</text></svg>`,
      size: 1,
      rotation: 0,
      hpCurrent: 45,
      hpMax: 45,
      ac: 15,
      isMonster: false,
      color: peer.color,
      visibleToPlayers: true,
      assignedPeerId: peer.peerId,
      assignedPlayerName: peer.playerName,
      visionRadius: defaultVisionRadius,
      x: 900 + (Math.random() * 80 - 40),
      y: 600 + (Math.random() * 80 - 40),
    });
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
          Players ({playerPeers.length})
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
          Monsters
        </button>
        <button
          onClick={() => setTab('heroes')}
          className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
            tab === 'heroes'
              ? 'border-amber-500 text-amber-400 bg-slate-900/80'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Heroes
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
            <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800 text-xs text-slate-300">
              <span className="font-semibold text-amber-400 block mb-0.5">Player Token Assignment:</span>
              <span>Assign existing board tokens to connected players or click below to spawn a new character token with personalized fog of war vision.</span>
            </div>

            {playerPeers.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No players connected yet. Send your invite link using the top bar!
              </div>
            ) : (
              playerPeers.map((peer) => {
                const assignedToken = tokens.find((t) => t.assignedPeerId === peer.peerId);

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
                            onClick={() => handleQuickSpawnForPlayer(peer)}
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

                    {/* Token selector for this player */}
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
                        {tokens
                          .filter((t) => !t.isMonster)
                          .map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name} {t.assignedPlayerName ? `(assigned to ${t.assignedPlayerName})` : ''}
                            </option>
                          ))}
                      </select>
                    </div>

                    {assignedToken && (
                      <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900/60 p-2 rounded-lg">
                        <span>Personal Vision Radius:</span>
                        <span className="font-mono text-cyan-400 font-bold">{assignedToken.visionRadius || defaultVisionRadius} ft</span>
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
          <div className="space-y-2">
            {tokens.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                No tokens on canvas. Click Monsters or Heroes above to summon!
              </div>
            ) : (
              tokens.map((token) => (
                <div
                  key={token.id}
                  className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={token.avatarUrl}
                        alt={token.name}
                        className="w-10 h-10 rounded-full border-2 object-cover shrink-0"
                        style={{ borderColor: token.color }}
                      />
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span>{token.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">({token.size}x{token.size})</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          HP: {token.hpCurrent}/{token.hpMax} · AC: {token.ac ?? 10}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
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
                        const peer = playerPeers.find((p) => p.peerId === targetId);
                        onAssignToken(token.id, targetId || undefined, peer?.playerName, peer?.color);
                      }}
                      className="px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-xs text-white"
                    >
                      <option value="">Unassigned (DM)</option>
                      {playerPeers.map((p) => (
                        <option key={p.peerId} value={p.peerId}>
                          {p.playerName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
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

        {/* TAB 4: STARTER HEROES */}
        {tab === 'heroes' && (
          <div className="grid grid-cols-2 gap-3">
            {STARTER_TOKENS.filter((t) => !t.isMonster).map((starter, idx) => (
              <button
                key={idx}
                onClick={() => handleSpawnStarter(starter)}
                className="flex flex-col items-center p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-cyan-500/60 hover:bg-slate-800 transition-all text-center group"
              >
                <img
                  src={starter.avatarUrl}
                  alt={starter.name}
                  className="w-14 h-14 rounded-full border-2 mb-2 group-hover:scale-105 transition-transform"
                  style={{ borderColor: starter.color }}
                />
                <span className="text-xs font-bold text-white truncate max-w-full">{starter.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  HP {starter.hpMax} · AC {starter.ac}
                </span>
                <span className="mt-2 text-[11px] text-cyan-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Plus className="w-3.5 h-3.5" /> Place Hero
                </span>
              </button>
            ))}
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
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Goblin King, Owlbear, Rogue"
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Assign to Player directly */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Assign to Player (Optional)</label>
              <select
                value={customAssignedPeerId}
                onChange={(e) => setCustomAssignedPeerId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Unassigned (DM Controlled) --</option>
                {playerPeers.map((p) => (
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

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Custom Portrait Image</label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-xl p-3 cursor-pointer bg-slate-800/40 transition-colors">
                {customImageUri ? (
                  <img src={customImageUri} alt="Preview" className="w-16 h-16 rounded-full object-cover border-2 border-amber-500" />
                ) : (
                  <div className="flex flex-col items-center text-slate-400">
                    <Upload className="w-6 h-6 mb-1 text-slate-500" />
                    <span className="text-[11px]">Upload PNG / JPG token</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleCustomUpload} className="hidden" />
              </label>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="isMonsterCheck"
                checked={customIsMonster}
                onChange={(e) => setCustomIsMonster(e.target.checked)}
                className="accent-amber-500 rounded"
              />
              <label htmlFor="isMonsterCheck" className="text-xs text-slate-300">
                Mark as Monster / NPC
              </label>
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
