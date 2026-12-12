/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as fabric from 'fabric';
import {
  ActiveTool,
  ConnectedPeer,
  CustomPropAsset,
  FogMode,
  FogRevealShape,
  LaserData,
  MapBuilderMode,
  MapPingData,
  MapProp,
  MapSettings,
  SavedEncounter,
  TerrainType,
  UserRole,
  VttToken,
} from './types/vtt';
import { DEFAULT_MAPS, STARTER_TOKENS } from './data/defaultAssets';
import { BUILTIN_PROPS } from './data/mapBuilderAssets';
import { PeerManager } from './services/peerManager';
import { VttCanvas } from './components/VttCanvas';
import { LaserOverlay } from './components/LaserOverlay';
import { FogOfWarLayer } from './components/FogOfWarLayer';
import { Toolbar } from './components/Toolbar';
import { HeaderBar } from './components/HeaderBar';
import { TokenDrawer } from './components/TokenDrawer';
import { MapConfigModal } from './components/MapConfigModal';
import { SaveLoadModal } from './components/SaveLoadModal';
import { DiceRoller } from './components/DiceRoller';
import { MapBuilderPanel, SelectedPropSpec } from './components/MapBuilderPanel';
import { Shield, Sparkles, User, Palette, RefreshCw, WifiOff, CheckCircle2, UserX } from 'lucide-react';
import { playPingSound, playTokenPlaceSound } from './utils/audio';

const PLAYER_COLORS = [
  { name: 'Cyan Glow', hex: '#38BDF8' },
  { name: 'Violet Ray', hex: '#C084FC' },
  { name: 'Emerald Beam', hex: '#34D399' },
  { name: 'Crimson Flame', hex: '#F87171' },
  { name: 'Solar Amber', hex: '#FBBF24' },
  { name: 'Hot Magenta', hex: '#F472B6' },
];

export default function App() {
  // Determine role from URL query param (?room=...)
  const searchParams = new URLSearchParams(window.location.search);
  const roomParam = searchParams.get('room') || '';
  const initialRole: UserRole = roomParam ? 'player' : 'dm';

  const [role, setRole] = useState<UserRole>(initialRole);
  const [hasJoined, setHasJoined] = useState<boolean>(initialRole === 'dm');

  // Player Join Setup
  const [playerName, setPlayerName] = useState<string>(
    initialRole === 'dm' ? 'Dungeon Master' : 'Player ' + Math.floor(Math.random() * 900 + 100)
  );
  const [playerColor, setPlayerColor] = useState<string>(
    initialRole === 'dm' ? '#F59E0B' : PLAYER_COLORS[Math.floor(Math.random() * PLAYER_COLORS.length)].hex
  );

  // Encounter & Canvas State
  const [mapSettings, setMapSettings] = useState<MapSettings>(DEFAULT_MAPS[0]);
  const [tokens, setTokens] = useState<VttToken[]>([
    {
      id: 'token-1',
      name: 'Generic Paladin',
      avatarUrl: STARTER_TOKENS[6].avatarUrl,
      size: 1,
      rotation: 0,
      hpCurrent: 52,
      hpMax: 52,
      ac: 18,
      isMonster: false,
      color: '#38BDF8',
      visibleToPlayers: true,
      visionRadius: 60,
      x: 800,
      y: 600,
    },
    {
      id: 'token-2',
      name: 'Generic Wizard',
      avatarUrl: STARTER_TOKENS[7].avatarUrl,
      size: 1,
      rotation: 0,
      hpCurrent: 34,
      hpMax: 34,
      ac: 12,
      isMonster: false,
      color: '#818CF8',
      visibleToPlayers: true,
      visionRadius: 60,
      x: 720,
      y: 600,
    },
    {
      id: 'token-3',
      name: 'Goblin',
      avatarUrl: STARTER_TOKENS[1].avatarUrl,
      size: 1,
      rotation: 0,
      hpCurrent: 7,
      hpMax: 7,
      ac: 15,
      isMonster: true,
      color: '#22C55E',
      visibleToPlayers: true,
      x: 1050,
      y: 600,
    },
  ]);

  // Fog of War & DM Display Settings State
  const [fogEnabled, setFogEnabled] = useState<boolean>(true);
  const [fogMode, setFogMode] = useState<FogMode>('individual');
  const [displayNpcHealth, setDisplayNpcHealth] = useState<boolean>(true);
  const [displayNpcName, setDisplayNpcName] = useState<boolean>(true);
  const [dmFogOpacity, setDmFogOpacity] = useState<number>(0.45);
  const [defaultVisionRadius, setDefaultVisionRadius] = useState<number>(60); // In feet
  const [brushRadius, setBrushRadius] = useState<number>(90);
  const [dmViewMode, setDmViewMode] = useState<'master' | 'player-preview'>('master');
  const [viewingPlayerId, setViewingPlayerId] = useState<string>('all');
  const [fogTargetPlayerId, setFogTargetPlayerId] = useState<string>('all');

  const [fogShapes, setFogShapes] = useState<FogRevealShape[]>([]);

  // Real-time Lasers & Tactical Pings
  const [lasers, setLasers] = useState<Map<string, LaserData>>(new Map());
  const [pings, setPings] = useState<MapPingData[]>([]);

  // Interaction Tools
  const [activeTool, setActiveTool] = useState<ActiveTool>(initialRole === 'dm' ? 'select' : 'laser');
  const [gridSnap, setGridSnap] = useState<boolean>(true);
  const [previewPoint, setPreviewPoint] = useState<{ x: number; y: number } | null>(null);

  // Modals & Panels
  const [isTokenDrawerOpen, setIsTokenDrawerOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [isDiceRollerOpen, setIsDiceRollerOpen] = useState(false);
  const [isSaveLoadOpen, setIsSaveLoadOpen] = useState(false);

  // Map Architect (DM Terrain & Prop Builder)
  const [terrainTiles, setTerrainTiles] = useState<Record<string, TerrainType>>({});
  const [mapProps, setMapProps] = useState<MapProp[]>([]);
  const [customPropAssets, setCustomPropAssets] = useState<CustomPropAsset[]>([]);
  const [builderMode, setBuilderMode] = useState<MapBuilderMode>('terrain');
  const [selectedTerrain, setSelectedTerrain] = useState<TerrainType>('grass');
  const [selectedPropSpec, setSelectedPropSpec] = useState<SelectedPropSpec>({
    name: BUILTIN_PROPS[0].name,
    propType: BUILTIN_PROPS[0].propType,
    imageUrl: BUILTIN_PROPS[0].imageUrl,
    widthSquares: BUILTIN_PROPS[0].defaultWidthSquares,
    heightSquares: BUILTIN_PROPS[0].defaultHeightSquares,
  });
  const [propRotation, setPropRotation] = useState<number>(0);

  // PeerJS Connection State
  const [myPeerId, setMyPeerId] = useState<string>('');
  const [roomCode, setRoomCode] = useState<string>('');
  const [shareUrl, setShareUrl] = useState<string>('');
  const [connectedPeers, setConnectedPeers] = useState<ConnectedPeer[]>([]);
  const [isDisconnected, setIsDisconnected] = useState<boolean>(false);
  const [reconnectAttempt, setReconnectAttempt] = useState<number>(0);
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: 'info' | 'join' | 'leave' | 'error' }>>([]);

  const addToast = useCallback((message: string, type: 'info' | 'join' | 'leave' | 'error' = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const peerManagerRef = useRef<PeerManager | null>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);

  // Viewport Sizing
  const [viewportSize, setViewportSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Global Keyboard Shortcuts (matching Toolbar tooltips & Escape to close panels)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        if (e.key === 'Escape') target.blur();
        return;
      }

      if (e.key === 'Escape') {
        setIsDiceRollerOpen(false);
        setIsTokenDrawerOpen(false);
        setIsMapModalOpen(false);
        setIsSaveLoadOpen(false);
        setActiveTool((prev) => (prev === 'map-builder' ? 'select' : prev));
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'v' && role === 'dm') setActiveTool('select');
      else if (key === 'l') setActiveTool('laser');
      else if (key === 'p') setActiveTool('ping');
      else if (key === 'm') setActiveTool('measure');
      else if (key === 'f' && role === 'dm') setActiveTool('fog-reveal');
      else if (key === 'b' && role === 'dm') setActiveTool((prev) => (prev === 'map-builder' ? 'select' : 'map-builder'));
      else if (key === 'r' && role === 'dm' && activeTool === 'map-builder' && builderMode === 'prop') {
        setPropRotation((prev) => (prev + 90) % 360);
      }
      else if (key === 't' && role === 'dm') setIsTokenDrawerOpen((prev) => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [role, activeTool, builderMode]);

  // State refs to avoid stale closures in PeerJS callbacks
  const tokensRef = useRef(tokens);
  tokensRef.current = tokens;
  const fogShapesRef = useRef(fogShapes);
  fogShapesRef.current = fogShapes;
  const mapSettingsRef = useRef(mapSettings);
  mapSettingsRef.current = mapSettings;
  const fogEnabledRef = useRef(fogEnabled);
  fogEnabledRef.current = fogEnabled;
  const fogModeRef = useRef(fogMode);
  fogModeRef.current = fogMode;
  const displayNpcHealthRef = useRef(displayNpcHealth);
  displayNpcHealthRef.current = displayNpcHealth;
  const displayNpcNameRef = useRef(displayNpcName);
  displayNpcNameRef.current = displayNpcName;
  const fogTargetPlayerIdRef = useRef(fogTargetPlayerId);
  fogTargetPlayerIdRef.current = fogTargetPlayerId;
  const defaultVisionRadiusRef = useRef(defaultVisionRadius);
  defaultVisionRadiusRef.current = defaultVisionRadius;
  const terrainTilesRef = useRef(terrainTiles);
  terrainTilesRef.current = terrainTiles;
  const mapPropsRef = useRef(mapProps);
  mapPropsRef.current = mapProps;
  const selectedTerrainRef = useRef(selectedTerrain);
  selectedTerrainRef.current = selectedTerrain;
  const selectedPropSpecRef = useRef(selectedPropSpec);
  selectedPropSpecRef.current = selectedPropSpec;
  const propRotationRef = useRef(propRotation);
  propRotationRef.current = propRotation;

  // 1. Initialize PeerJS Connection Manager
  const startSession = useCallback(
    (currentRole: UserRole, targetHostId: string) => {
      const pm = new PeerManager(currentRole, targetHostId, playerName, playerColor);
      peerManagerRef.current = pm;

      pm.init({
        onOpen: (id) => {
          setMyPeerId(id);
          setRoomCode(id);
          setShareUrl(pm.getShareableUrl());
        },
        onConnected: () => {
          setIsDisconnected(false);
          setReconnectAttempt(0);
          addToast(currentRole === 'dm' ? 'Hosting campaign session' : 'Connected to DM encounter!', 'join');
        },
        onDisconnected: () => {
          if (currentRole === 'player') {
            setIsDisconnected(true);
            addToast('Connection to DM lost.', 'error');
          }
        },
        onReconnecting: (attempt) => {
          setIsDisconnected(true);
          setReconnectAttempt(attempt);
        },
        onPeerRoster: (roster) => {
          setConnectedPeers(roster);
        },
        onPeerJoin: (peer) => {
          addToast(`⚔️ ${peer.playerName} entered the session`, 'join');

          // If DM, prepare tailored initial state for newcomer and auto-rebind token if rejoining
          if (currentRole === 'dm') {
            let currentTokens = tokensRef.current;
            const currentMap = mapSettingsRef.current;
            let currentShapes = fogShapesRef.current;

            // Reconnection check: match existing token by player name or peer ID
            const existingTokenIndex = currentTokens.findIndex(
              (t) => t.assignedPlayerName === peer.playerName || t.assignedPeerId === peer.peerId
            );

            let assignedToken = currentTokens.find((t) => t.assignedPeerId === peer.peerId);

            if (existingTokenIndex >= 0) {
              const matched = currentTokens[existingTokenIndex];
              const updatedToken: VttToken = {
                ...matched,
                assignedPeerId: peer.peerId,
                assignedPlayerName: peer.playerName,
                color: peer.color || matched.color,
              };
              currentTokens = [...currentTokens];
              currentTokens[existingTokenIndex] = updatedToken;
              assignedToken = updatedToken;
              setTokens(currentTokens);
              pm.broadcast({
                type: 'TOKENS_SYNC',
                tokens: currentTokens,
              });
            }

            // Create initial vision circle if assigned
            if (assignedToken) {
              const radiusPx =
                ((assignedToken.visionRadius || defaultVisionRadiusRef.current) / 5) * currentMap.gridSize;
              const visionShape: FogRevealShape = {
                id: `vision-${peer.peerId}-${Date.now()}`,
                type: 'circle',
                x: assignedToken.x,
                y: assignedToken.y,
                radius: radiusPx,
                mode: 'reveal',
                targetPeerId: peer.peerId,
              };
              currentShapes = [...currentShapes, visionShape];
              setFogShapes(currentShapes);
            }

            // Send all fog shapes if Shared Fog is active, otherwise strictly personal + global reveals
            const isSharedFog = fogEnabledRef.current && fogModeRef.current === 'shared';
            const playerFogShapes = isSharedFog
              ? currentShapes
              : currentShapes.filter((s) => s.targetPeerId === peer.peerId || s.targetPeerId === 'all');

            pm.sendToPeer(peer.peerId, {
              type: 'INIT_STATE',
              mapSettings: currentMap,
              tokens: currentTokens,
              fogShapes: playerFogShapes,
              fogEnabled: fogEnabledRef.current,
              fogMode: fogModeRef.current,
              displayNpcHealth: displayNpcHealthRef.current,
              displayNpcName: displayNpcNameRef.current,
              terrainTiles: terrainTilesRef.current,
              mapProps: mapPropsRef.current,
            });
          }
        },
        onPeerLeave: (peerId, leavingPlayerName) => {
          addToast(`🚪 ${leavingPlayerName || 'Player'} disconnected`, 'leave');
          if (currentRole === 'dm') {
            // Keep the miniature on board so they don't lose their place,
            // but unbind peerId so it shows offline / can be reclaimed upon reconnect
            const currentTokens = tokensRef.current;
            const hasAssigned = currentTokens.some((t) => t.assignedPeerId === peerId);
            if (hasAssigned) {
              const updated = currentTokens.map((t) =>
                t.assignedPeerId === peerId ? { ...t, assignedPeerId: undefined } : t
              );
              setTokens(updated);
              pm.broadcast({
                type: 'TOKENS_SYNC',
                tokens: updated,
              });
            }
          }
        },
        onInitState: (data) => {
          setMapSettings(data.mapSettings);
          setTokens(data.tokens);
          setFogShapes(data.fogShapes);
          setFogEnabled(data.fogEnabled);
          setFogMode(data.fogMode || 'individual');
          setDisplayNpcHealth(data.displayNpcHealth !== undefined ? data.displayNpcHealth : true);
          setDisplayNpcName(data.displayNpcName !== undefined ? data.displayNpcName : true);
          setTerrainTiles(data.terrainTiles || {});
          setMapProps(data.mapProps || []);
        },
        onSettingsUpdate: (settings) => {
          setFogMode(settings.fogMode);
          setDisplayNpcHealth(settings.displayNpcHealth);
          setDisplayNpcName(settings.displayNpcName);
        },
        onMapUpdate: (newMapSettings) => {
          setMapSettings(newMapSettings);
        },
        onTerrainUpdate: (newTerrainTiles) => {
          setTerrainTiles(newTerrainTiles);
        },
        onPropsUpdate: (newMapProps) => {
          setMapProps(newMapProps);
        },
        onTokensSync: (newTokens) => {
          setTokens(newTokens);
        },
        onTokenUpsert: (updatedToken) => {
          setTokens((prev) => {
            const index = prev.findIndex((t) => t.id === updatedToken.id);
            if (index >= 0) {
              const next = [...prev];
              next[index] = updatedToken;
              return next;
            }
            return [...prev, updatedToken];
          });
        },
        onTokenDelete: (tokenId) => {
          setTokens((prev) => prev.filter((t) => t.id !== tokenId));
        },
        onFogUpdate: (newFogShapes, newFogEnabled) => {
          setFogShapes(newFogShapes);
          setFogEnabled(newFogEnabled);
        },
        onLaserMove: (laserData) => {
          setLasers((prev) => {
            const next = new Map(prev);
            next.set(laserData.peerId, laserData);
            return next;
          });
        },
        onMapPing: (pingData) => {
          playPingSound();
          setPings((prev) => [pingData, ...prev.slice(0, 8)]);
        },
      });
    },
    [playerName, playerColor, addToast]
  );

  // Auto-start for DM on mount
  useEffect(() => {
    if (role === 'dm' && !peerManagerRef.current) {
      startSession('dm', '');
    }

    return () => {
      peerManagerRef.current?.destroy();
      peerManagerRef.current = null;
    };
  }, []);

  // Handle Player Join Confirmation
  const handleJoinParty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    setHasJoined(true);
    startSession('player', roomParam);
  };

  // Kick / Disconnect a peer (DM action)
  const handleKickPeer = (peerId: string) => {
    peerManagerRef.current?.disconnectPeer(peerId);
    addToast('Player removed from session', 'info');
  };

  // Broadcast Token Updates
  const handleTokenUpdate = (updatedToken: VttToken) => {
    setTokens((prev) => prev.map((t) => (t.id === updatedToken.id ? updatedToken : t)));
    peerManagerRef.current?.broadcast({
      type: 'TOKEN_UPSERT',
      token: updatedToken,
    });
  };

  const handleTokenDelete = (tokenId: string) => {
    setTokens((prev) => prev.filter((t) => t.id !== tokenId));
    peerManagerRef.current?.broadcast({
      type: 'TOKEN_DELETE',
      tokenId,
    });
  };

  // Assign player to token & auto-reveal initial personal fog
  const handleAssignToken = (tokenId: string, peerId?: string, targetPlayerName?: string, color?: string) => {
    const updatedTokens = tokens.map((t) => {
      if (t.id === tokenId) {
        return {
          ...t,
          assignedPeerId: peerId,
          assignedPlayerName: targetPlayerName,
          color: color || t.color,
          visionRadius: t.visionRadius || defaultVisionRadius,
        };
      }
      // If assigning to peerId, remove peerId from any previous token
      if (peerId && t.assignedPeerId === peerId) {
        return {
          ...t,
          assignedPeerId: undefined,
          assignedPlayerName: undefined,
        };
      }
      return t;
    });

    setTokens(updatedTokens);
    peerManagerRef.current?.broadcast({
      type: 'TOKENS_SYNC',
      tokens: updatedTokens,
    });

    // If assigned to a player, uncover their personal fog around the token
    if (peerId) {
      const assigned = updatedTokens.find((t) => t.id === tokenId);
      if (assigned) {
        const radiusPx = ((assigned.visionRadius || defaultVisionRadius) / 5) * mapSettings.gridSize;
        const visionShape: FogRevealShape = {
          id: `vision-${peerId}-${Date.now()}`,
          type: 'circle',
          x: assigned.x,
          y: assigned.y,
          radius: radiusPx,
          mode: 'reveal',
          targetPeerId: peerId,
        };
        handleFogShapeAdd(visionShape);
      }
    }
  };

  // When DM drags a token, dynamically uncover personal vision for assigned player
  const handleTokenMoveWithVision = (token: VttToken, newX: number, newY: number) => {
    if (!token.assignedPeerId) return;

    const radiusPx = ((token.visionRadius || defaultVisionRadius) / 5) * mapSettings.gridSize;
    const visionShape: FogRevealShape = {
      id: `vision-${token.assignedPeerId}-${Date.now()}`,
      type: 'circle',
      x: newX,
      y: newY,
      radius: radiusPx,
      mode: 'reveal',
      targetPeerId: token.assignedPeerId,
    };
    handleFogShapeAdd(visionShape);
  };

  // Update a player's token vision radius from the Players tab and reveal immediately if assigned
  const handleChangeTokenVision = (tokenId: string, visionRadius: number) => {
    const tok = tokensRef.current.find((t) => t.id === tokenId);
    if (!tok) return;
    const updatedToken: VttToken = { ...tok, visionRadius };
    handleTokenUpdate(updatedToken);

    if (updatedToken.assignedPeerId) {
      const radiusPx = (visionRadius / 5) * mapSettingsRef.current.gridSize;
      const visionShape: FogRevealShape = {
        id: `vision-${updatedToken.assignedPeerId}-${Date.now()}`,
        type: 'circle',
        x: updatedToken.x,
        y: updatedToken.y,
        radius: radiusPx,
        mode: 'reveal',
        targetPeerId: updatedToken.assignedPeerId,
      };
      handleFogShapeAdd(visionShape);
    }
  };

  const handleSpawnToken = (tokenData: Omit<VttToken, 'id'>) => {
    const newToken: VttToken = {
      ...tokenData,
      id: `token-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      visionRadius: tokenData.visionRadius || defaultVisionRadius,
    };

    setTokens((prev) => [...prev, newToken]);
    peerManagerRef.current?.broadcast({
      type: 'TOKEN_UPSERT',
      token: newToken,
    });

    // If token is assigned to a player, reveal personal vision around it
    if (newToken.assignedPeerId) {
      const radiusPx = ((newToken.visionRadius || defaultVisionRadius) / 5) * mapSettings.gridSize;
      const visionShape: FogRevealShape = {
        id: `vision-${newToken.assignedPeerId}-${Date.now()}`,
        type: 'circle',
        x: newToken.x,
        y: newToken.y,
        radius: radiusPx,
        mode: 'reveal',
        targetPeerId: newToken.assignedPeerId,
      };
      handleFogShapeAdd(visionShape);
    }
  };

  // Fog of War Handlers
  const handleFogShapeAdd = useCallback((shape: FogRevealShape) => {
    // If DM is targeting a specific player, attach targetPeerId
    const finalShape: FogRevealShape = {
      ...shape,
      targetPeerId: shape.targetPeerId || fogTargetPlayerIdRef.current,
    };

    setFogShapes((prev) => {
      const next = [...prev, finalShape];
      peerManagerRef.current?.broadcast({
        type: 'FOG_UPDATE',
        fogShapes: next,
        fogEnabled: fogEnabledRef.current,
      });
      return next;
    });
  }, []);

  const handleToggleFog = () => {
    const nextState = !fogEnabled;
    setFogEnabled(nextState);
    peerManagerRef.current?.broadcast({
      type: 'FOG_UPDATE',
      fogShapes,
      fogEnabled: nextState,
    });
  };

  const handleFogModeChange = (nextMode: FogMode) => {
    setFogMode(nextMode);
    fogModeRef.current = nextMode;
    peerManagerRef.current?.broadcast({
      type: 'SETTINGS_UPDATE',
      fogMode: nextMode,
      displayNpcHealth: displayNpcHealthRef.current,
      displayNpcName: displayNpcNameRef.current,
    });
    if (nextMode === 'shared') {
      peerManagerRef.current?.broadcast({
        type: 'FOG_UPDATE',
        fogShapes: fogShapesRef.current,
        fogEnabled: fogEnabledRef.current,
      });
    }
  };

  const handleDisplayNpcHealthChange = (show: boolean) => {
    setDisplayNpcHealth(show);
    displayNpcHealthRef.current = show;
    peerManagerRef.current?.broadcast({
      type: 'SETTINGS_UPDATE',
      fogMode: fogModeRef.current,
      displayNpcHealth: show,
      displayNpcName: displayNpcNameRef.current,
    });
  };

  const handleDisplayNpcNameChange = (show: boolean) => {
    setDisplayNpcName(show);
    displayNpcNameRef.current = show;
    peerManagerRef.current?.broadcast({
      type: 'SETTINGS_UPDATE',
      fogMode: fogModeRef.current,
      displayNpcHealth: displayNpcHealthRef.current,
      displayNpcName: show,
    });
  };

  const handleRevealAllFog = () => {
    const allReveal: FogRevealShape = {
      id: `reveal-all-${Date.now()}`,
      type: 'rect',
      x: 0,
      y: 0,
      width: mapSettings.width,
      height: mapSettings.height,
      mode: 'reveal',
      targetPeerId: fogTargetPlayerId,
    };
    const next = [...fogShapes, allReveal];
    setFogShapes(next);
    peerManagerRef.current?.broadcast({
      type: 'FOG_UPDATE',
      fogShapes: next,
      fogEnabled,
    });
  };

  const handleResetAllFog = () => {
    setFogShapes([]);
    peerManagerRef.current?.broadcast({
      type: 'FOG_UPDATE',
      fogShapes: [],
      fogEnabled,
    });
  };

  // Laser Pointer Emitter
  const handleLaserMove = useCallback((laser: LaserData) => {
    setLasers((prev) => {
      const next = new Map(prev);
      next.set(peerManagerRef.current?.myPeerId || 'local', laser);
      return next;
    });

    peerManagerRef.current?.broadcast({
      type: 'LASER_MOVE',
      laser: {
        ...laser,
        peerId: peerManagerRef.current?.myPeerId || 'local',
      },
    });
  }, []);

  // Map Ping Emitter
  const handleMapPing = useCallback((ping: MapPingData) => {
    setPings((prev) => [ping, ...prev.slice(0, 8)]);
    peerManagerRef.current?.broadcast({
      type: 'MAP_PING',
      ping,
    });
  }, []);

  // Map & Grid Settings Update
  const handleSaveMapSettings = (newSettings: MapSettings) => {
    setMapSettings(newSettings);
    peerManagerRef.current?.broadcast({
      type: 'MAP_UPDATE',
      mapSettings: newSettings,
    });
  };

  // Map Architect Handlers (DM Terrain & Prop Building)
  const handlePaintTerrainTile = useCallback((col: number, row: number) => {
    const key = `${col},${row}`;
    const terrain = selectedTerrainRef.current;
    const prev = terrainTilesRef.current;
    if (prev[key] === terrain) return;
    const next = { ...prev, [key]: terrain };
    terrainTilesRef.current = next;
    setTerrainTiles(next);
    peerManagerRef.current?.broadcast({
      type: 'TERRAIN_UPDATE',
      terrainTiles: next,
    });
  }, []);

  const handleEraseTerrainTile = useCallback((col: number, row: number) => {
    const key = `${col},${row}`;
    const prev = terrainTilesRef.current;
    if (!(key in prev)) return;
    const next = { ...prev };
    delete next[key];
    terrainTilesRef.current = next;
    setTerrainTiles(next);
    peerManagerRef.current?.broadcast({
      type: 'TERRAIN_UPDATE',
      terrainTiles: next,
    });
  }, []);

  const handlePlaceProp = useCallback((x: number, y: number) => {
    const spec = selectedPropSpecRef.current;
    const newProp: MapProp = {
      id: `prop-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: spec.name,
      propType: spec.propType,
      imageUrl: spec.imageUrl,
      x,
      y,
      widthSquares: spec.widthSquares,
      heightSquares: spec.heightSquares,
      rotation: propRotationRef.current,
    };
    playTokenPlaceSound();
    const next = [...mapPropsRef.current, newProp];
    mapPropsRef.current = next;
    setMapProps(next);
    peerManagerRef.current?.broadcast({
      type: 'PROPS_UPDATE',
      mapProps: next,
    });
  }, []);

  const handlePropUpdate = useCallback((updatedProp: MapProp) => {
    const next = mapPropsRef.current.map((p) => (p.id === updatedProp.id ? updatedProp : p));
    mapPropsRef.current = next;
    setMapProps(next);
    peerManagerRef.current?.broadcast({
      type: 'PROPS_UPDATE',
      mapProps: next,
    });
  }, []);

  const handlePropDelete = useCallback((propId: string) => {
    const next = mapPropsRef.current.filter((p) => p.id !== propId);
    mapPropsRef.current = next;
    setMapProps(next);
    peerManagerRef.current?.broadcast({
      type: 'PROPS_UPDATE',
      mapProps: next,
    });
  }, []);

  const handleAddCustomPropAsset = useCallback((asset: CustomPropAsset) => {
    setCustomPropAssets((prev) => [asset, ...prev]);
  }, []);

  const handleRemoveCustomPropAsset = useCallback((assetId: string) => {
    setCustomPropAssets((prev) => prev.filter((a) => a.id !== assetId));
  }, []);

  const handleSwitchToBlankCanvas = () => {
    const blankMap = DEFAULT_MAPS.find((m) => m.name === 'Blank Canvas');
    if (blankMap) {
      handleSaveMapSettings(blankMap);
      addToast('Switched map to Blank Canvas', 'info');
    }
  };

  const handleClearAllBuilderObjects = () => {
    terrainTilesRef.current = {};
    mapPropsRef.current = [];
    setTerrainTiles({});
    setMapProps([]);
    peerManagerRef.current?.broadcast({
      type: 'TERRAIN_UPDATE',
      terrainTiles: {},
    });
    peerManagerRef.current?.broadcast({
      type: 'PROPS_UPDATE',
      mapProps: [],
    });
    addToast('Cleared all built terrain & props', 'info');
  };

  // Save / Load Encounters
  const handleLoadEncounter = (saved: SavedEncounter) => {
    const loadedTerrain = saved.terrainTiles || {};
    const loadedProps = saved.mapProps || [];
    const loadedFogMode: FogMode = saved.fogMode || 'individual';
    const loadedNpcHealth = saved.displayNpcHealth !== undefined ? saved.displayNpcHealth : true;
    const loadedNpcName = saved.displayNpcName !== undefined ? saved.displayNpcName : true;
    const loadedVisionRadius = saved.defaultVisionRadius || 60;

    // Re-match saved player token assignments & personal fog shapes to currently connected peers
    const peerIdRemap = new Map<string, string>();
    const activePlayers = connectedPeers.filter((p) => !p.isHost);
    const loadedTokens = saved.tokens.map((tok) => {
      if (!tok.assignedPlayerName) return tok;
      const matchedPeer = activePlayers.find(
        (p) => p.peerId === tok.assignedPeerId || p.playerName === tok.assignedPlayerName
      );
      if (matchedPeer) {
        if (tok.assignedPeerId && tok.assignedPeerId !== matchedPeer.peerId) {
          peerIdRemap.set(tok.assignedPeerId, matchedPeer.peerId);
        }
        return {
          ...tok,
          assignedPeerId: matchedPeer.peerId,
          color: matchedPeer.color || tok.color,
        };
      }
      return { ...tok, assignedPeerId: undefined };
    });

    const loadedFogShapes = (saved.fogShapes || []).map((shape) => {
      if (shape.targetPeerId && peerIdRemap.has(shape.targetPeerId)) {
        return { ...shape, targetPeerId: peerIdRemap.get(shape.targetPeerId) };
      }
      return shape;
    });

    mapSettingsRef.current = saved.mapSettings;
    tokensRef.current = loadedTokens;
    fogShapesRef.current = loadedFogShapes;
    fogEnabledRef.current = saved.fogEnabled;
    defaultVisionRadiusRef.current = loadedVisionRadius;
    terrainTilesRef.current = loadedTerrain;
    mapPropsRef.current = loadedProps;
    fogModeRef.current = loadedFogMode;
    displayNpcHealthRef.current = loadedNpcHealth;
    displayNpcNameRef.current = loadedNpcName;

    setMapSettings(saved.mapSettings);
    setTokens(loadedTokens);
    setFogShapes(loadedFogShapes);
    setFogEnabled(saved.fogEnabled);
    setFogMode(loadedFogMode);
    setDisplayNpcHealth(loadedNpcHealth);
    setDisplayNpcName(loadedNpcName);
    setTerrainTiles(loadedTerrain);
    setMapProps(loadedProps);
    setCustomPropAssets(saved.customPropAssets || []);
    setDefaultVisionRadius(loadedVisionRadius);

    // Broadcast full reload to all connected players
    peerManagerRef.current?.broadcast({
      type: 'INIT_STATE',
      mapSettings: saved.mapSettings,
      tokens: loadedTokens,
      fogShapes: loadedFogShapes,
      fogEnabled: saved.fogEnabled,
      fogMode: loadedFogMode,
      displayNpcHealth: loadedNpcHealth,
      displayNpcName: loadedNpcName,
      terrainTiles: loadedTerrain,
      mapProps: loadedProps,
    });

    playTokenPlaceSound();
    addToast(`Loaded encounter "${saved.name}"`, 'info');
  };

  // Zoom Helpers
  const handleZoomIn = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    const center = canvas.getCenterPoint();
    canvas.zoomToPoint(new fabric.Point(center.x, center.y), canvas.getZoom() * 1.25);
    canvas.requestRenderAll();
  };

  const handleZoomOut = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    const center = canvas.getCenterPoint();
    canvas.zoomToPoint(new fabric.Point(center.x, center.y), canvas.getZoom() * 0.8);
    canvas.requestRenderAll();
  };

  const handleResetZoom = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const initialZoom =
      Math.min(viewportSize.width / mapSettings.width, viewportSize.height / mapSettings.height) * 0.95;
    canvas.setZoom(Math.max(0.2, initialZoom));

    const vpt = canvas.viewportTransform;
    if (vpt) {
      vpt[4] = (viewportSize.width - mapSettings.width * initialZoom) / 2;
      vpt[5] = (viewportSize.height - mapSettings.height * initialZoom) / 2;
      canvas.requestRenderAll();
    }
  };

  // RENDER: PLAYER JOIN LANDING MODAL (If joined via link and hasn't confirmed yet)
  if (!hasJoined && role === 'player') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
        <div className="absolute inset-0 bg-radial from-amber-950/20 via-slate-950 to-slate-950" />

        <div className="relative z-10 w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-white font-serif tracking-wide">Join Campaign Board</h1>
            <p className="text-xs text-slate-400">
              Connecting directly to your Dungeon Master over WebRTC. You will explore through your personal Fog of War and point at tactical targets with your laser pointer.
            </p>
          </div>

          <form onSubmit={handleJoinParty} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" /> Your Character / Player Name
              </label>
              <input
                type="text"
                required
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g. Thorin, Vesper, Lyra"
                className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-cyan-400" /> Laser Pointer Color
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PLAYER_COLORS.map((col) => (
                  <button
                    type="button"
                    key={col.hex}
                    onClick={() => setPlayerColor(col.hex)}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-semibold transition-all ${
                      playerColor === col.hex
                        ? 'border-white bg-slate-800 text-white shadow-md'
                        : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: col.hex }} />
                    <span className="truncate">{col.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Enter Tactical Encounter
              </button>
            </div>
          </form>

          <div className="text-center text-[11px] text-slate-500 font-mono">
            Room Code: <span className="text-slate-400">{roomParam}</span>
          </div>
        </div>
      </div>
    );
  }

  // RENDER: MAIN VTT CANVAS INTERFACE
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans">
      {/* 1. Top Navigation Bar */}
      <HeaderBar
        role={role}
        roomCode={roomCode}
        shareUrl={shareUrl}
        connectedPeers={connectedPeers}
        fogEnabled={fogEnabled}
        onToggleFog={handleToggleFog}
        fogMode={fogMode}
        onFogModeChange={handleFogModeChange}
        displayNpcHealth={displayNpcHealth}
        onDisplayNpcHealthChange={handleDisplayNpcHealthChange}
        displayNpcName={displayNpcName}
        onDisplayNpcNameChange={handleDisplayNpcNameChange}
        onRevealAllFog={handleRevealAllFog}
        onResetAllFog={handleResetAllFog}
        dmFogOpacity={dmFogOpacity}
        onDmFogOpacityChange={setDmFogOpacity}
        defaultVisionRadius={defaultVisionRadius}
        onDefaultVisionRadiusChange={setDefaultVisionRadius}
        dmViewMode={dmViewMode}
        onDmViewModeChange={setDmViewMode}
        viewingPlayerId={viewingPlayerId}
        onViewingPlayerIdChange={setViewingPlayerId}
      />

      {/* Player Reconnection Banner */}
      {role === 'player' && isDisconnected && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2.5 bg-amber-950/95 border border-amber-600/70 text-amber-200 rounded-xl shadow-2xl backdrop-blur-md text-xs font-semibold animate-pulse">
          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            {reconnectAttempt > 0
              ? `Reconnecting to host... (Attempt ${reconnectAttempt}/5)`
              : 'Connection lost to Dungeon Master.'}
          </span>
          <button
            onClick={() => peerManagerRef.current?.manualReconnect()}
            className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3 h-3" /> Retry Now
          </button>
        </div>
      )}

      {/* 2. Floating Tactical Toolbar */}
      <Toolbar
        role={role}
        activeTool={activeTool}
        onSelectTool={setActiveTool}
        fogEnabled={fogEnabled}
        onToggleFog={handleToggleFog}
        onOpenTokenDrawer={() => setIsTokenDrawerOpen((prev) => !prev)}
        onOpenMapSettings={() => setIsMapModalOpen((prev) => !prev)}
        onOpenDiceRoller={() => setIsDiceRollerOpen((prev) => !prev)}
        onOpenSaveLoad={() => setIsSaveLoadOpen((prev) => !prev)}
        isTokenDrawerOpen={isTokenDrawerOpen}
        isMapModalOpen={isMapModalOpen}
        isDiceRollerOpen={isDiceRollerOpen}
        isSaveLoadOpen={isSaveLoadOpen}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetZoom={handleResetZoom}
        brushRadius={brushRadius}
        onBrushRadiusChange={setBrushRadius}
        connectedPeers={connectedPeers}
        fogTargetPlayerId={fogTargetPlayerId}
        onFogTargetPlayerChange={setFogTargetPlayerId}
      />

      {/* 3. Core Fabric.js Canvas Viewport */}
      <VttCanvas
        role={role}
        mapSettings={mapSettings}
        tokens={tokens}
        fogShapes={fogShapes}
        fogEnabled={fogEnabled}
        activeTool={activeTool}
        gridSnap={gridSnap}
        brushRadius={brushRadius}
        myPlayerName={playerName}
        myPlayerColor={playerColor}
        terrainTiles={terrainTiles}
        mapProps={mapProps}
        builderMode={builderMode}
        selectedTerrain={selectedTerrain}
        selectedPropSpec={selectedPropSpec}
        propRotation={propRotation}
        dmViewMode={dmViewMode}
        displayNpcHealth={displayNpcHealth}
        displayNpcName={displayNpcName}
        onTokenUpdate={handleTokenUpdate}
        onTokenDelete={handleTokenDelete}
        onFogShapeAdd={handleFogShapeAdd}
        onLaserMove={handleLaserMove}
        onMapPing={handleMapPing}
        onTokenMoveWithVision={handleTokenMoveWithVision}
        onPaintTerrainTile={handlePaintTerrainTile}
        onEraseTerrainTile={handleEraseTerrainTile}
        onPlaceProp={handlePlaceProp}
        onPropUpdate={handlePropUpdate}
        onPropDelete={handlePropDelete}
        onCanvasReady={(c) => {
          fabricCanvasRef.current = c;
          setFabricCanvas(c);
        }}
        onPreviewPointChange={setPreviewPoint}
      />

      {/* DM Map Architect Floating Palette */}
      {role === 'dm' && (
        <MapBuilderPanel
          isOpen={activeTool === 'map-builder'}
          onClose={() => setActiveTool('select')}
          builderMode={builderMode}
          onBuilderModeChange={setBuilderMode}
          selectedTerrain={selectedTerrain}
          onSelectTerrain={setSelectedTerrain}
          selectedProp={selectedPropSpec}
          onSelectProp={setSelectedPropSpec}
          propRotation={propRotation}
          onPropRotationChange={setPropRotation}
          customPropAssets={customPropAssets}
          onAddCustomPropAsset={handleAddCustomPropAsset}
          onRemoveCustomPropAsset={handleRemoveCustomPropAsset}
          terrainCount={Object.keys(terrainTiles).length}
          propCount={mapProps.length}
          onSwitchToBlankCanvas={handleSwitchToBlankCanvas}
          onClearAllBuilderObjects={handleClearAllBuilderObjects}
        />
      )}

      {/* 4. Fog of War Shroud Layer (Per-player filtering, DM see-all translucent overlay) */}
      <FogOfWarLayer
        canvas={fabricCanvas}
        fogShapes={fogShapes}
        enabled={fogEnabled}
        fogMode={fogMode}
        role={role}
        myPeerId={myPeerId}
        dmFogOpacity={dmFogOpacity}
        width={viewportSize.width}
        height={viewportSize.height}
        mapWidth={mapSettings.width}
        mapHeight={mapSettings.height}
        gridSize={mapSettings.gridSize}
        activeFogTool={activeTool === 'fog-reveal' || activeTool === 'fog-hide' ? activeTool : null}
        brushRadius={brushRadius}
        previewPoint={previewPoint}
        viewingPlayerId={viewingPlayerId}
        dmViewMode={dmViewMode}
        assignedTokens={tokens.filter((t) => !!t.assignedPeerId)}
      />

      {/* 5. Real-Time Laser Pointer Trails & Tactical Radar Pings */}
      <LaserOverlay
        canvas={fabricCanvas}
        lasers={lasers}
        pings={pings}
        width={viewportSize.width}
        height={viewportSize.height}
      />

      {/* 6. DM Token & Creature Summoner Drawer (with Player Assignment Tab) */}
      <TokenDrawer
        isOpen={isTokenDrawerOpen}
        onClose={() => setIsTokenDrawerOpen(false)}
        tokens={tokens}
        connectedPeers={connectedPeers}
        defaultVisionRadius={defaultVisionRadius}
        onSpawnToken={handleSpawnToken}
        onDeleteToken={handleTokenDelete}
        onToggleVisibility={(tokenId) => {
          const tok = tokens.find((t) => t.id === tokenId);
          if (tok) {
            handleTokenUpdate({ ...tok, visibleToPlayers: !tok.visibleToPlayers });
          }
        }}
        onAssignToken={handleAssignToken}
        onChangeTokenVision={handleChangeTokenVision}
        onRenameToken={(tokenId, newName) => {
          const tok = tokens.find((t) => t.id === tokenId);
          if (tok) {
            handleTokenUpdate({ ...tok, name: newName });
          }
        }}
        onKickPeer={handleKickPeer}
      />

      {/* 7. Battlemap & Grid Customizer Modal */}
      <MapConfigModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        currentSettings={mapSettings}
        gridSnap={gridSnap}
        onToggleGridSnap={() => setGridSnap(!gridSnap)}
        onSaveSettings={handleSaveMapSettings}
      />

      {/* 8. Save & Load Encounter Modal (LocalStorage + JSON Download/Upload) */}
      <SaveLoadModal
        isOpen={isSaveLoadOpen}
        onClose={() => setIsSaveLoadOpen(false)}
        currentMapSettings={mapSettings}
        currentTokens={tokens}
        currentFogShapes={fogShapes}
        currentFogEnabled={fogEnabled}
        defaultVisionRadius={defaultVisionRadius}
        fogMode={fogMode}
        displayNpcHealth={displayNpcHealth}
        displayNpcName={displayNpcName}
        currentTerrainTiles={terrainTiles}
        currentMapProps={mapProps}
        currentCustomPropAssets={customPropAssets}
        onLoadEncounter={handleLoadEncounter}
      />

      {/* 9. Tactical D&D Dice Roller Tray */}
      <DiceRoller isOpen={isDiceRollerOpen} onClose={() => setIsDiceRollerOpen(false)} playerName={playerName} />

      {/* 10. Real-time Toast Notifications (Joins, Leaves, Reconnects) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold shadow-2xl backdrop-blur-md border pointer-events-auto transition-all flex items-center gap-2 ${
              toast.type === 'join'
                ? 'bg-emerald-950/90 border-emerald-600/50 text-emerald-200'
                : toast.type === 'leave'
                ? 'bg-rose-950/90 border-rose-600/50 text-rose-200'
                : toast.type === 'error'
                ? 'bg-amber-950/90 border-amber-600/50 text-amber-200'
                : 'bg-slate-900/90 border-slate-700/60 text-slate-200'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
