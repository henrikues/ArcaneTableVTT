/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as fabric from 'fabric';
import { ActiveTool, ConnectedPeer, FogRevealShape, LaserData, MapPingData, MapSettings, UserRole, VttToken } from '../types/vtt';
import { playPingSound, playTokenPlaceSound } from '../utils/audio';

interface VttCanvasProps {
  role: UserRole;
  mapSettings: MapSettings;
  tokens: VttToken[];
  fogShapes: FogRevealShape[];
  fogEnabled: boolean;
  activeTool: ActiveTool;
  gridSnap: boolean;
  brushRadius: number;
  myPlayerName: string;
  myPlayerColor: string;
  connectedPeers?: ConnectedPeer[];
  onTokenUpdate: (token: VttToken) => void;
  onTokenDelete: (tokenId: string) => void;
  onFogShapeAdd: (shape: FogRevealShape) => void;
  onLaserMove: (laser: LaserData) => void;
  onMapPing: (ping: MapPingData) => void;
  onCanvasReady: (canvas: fabric.Canvas) => void;
  onPreviewPointChange: (pt: { x: number; y: number } | null) => void;
  onSelectToken?: (token: VttToken | null) => void;
  onTokenMoveWithVision?: (token: VttToken, x: number, y: number) => void;
}

export const VttCanvas: React.FC<VttCanvasProps> = ({
  role,
  mapSettings,
  tokens,
  fogShapes,
  fogEnabled,
  activeTool,
  gridSnap,
  brushRadius,
  myPlayerName,
  myPlayerColor,
  connectedPeers = [],
  onTokenUpdate,
  onTokenDelete,
  onFogShapeAdd,
  onLaserMove,
  onMapPing,
  onCanvasReady,
  onPreviewPointChange,
  onSelectToken,
  onTokenMoveWithVision,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  // Sync token map to avoid duplicate recreation
  const fabricTokenMap = useRef<Map<string, fabric.Group>>(new Map());
  const loadingTokenIdsRef = useRef<Set<string>>(new Set());
  const mapImageRef = useRef<fabric.FabricImage | null>(null);

  // Pan / Zoom / Tool state
  const isPanningRef = useRef(false);
  const lastPanPosRef = useRef({ x: 0, y: 0 });
  const isMouseDownRef = useRef(false);
  const isSpacePressedRef = useRef(false);
  const lastFogBrushPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') isSpacePressedRef.current = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') isSpacePressedRef.current = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Measurement ruler
  const measureStartRef = useRef<{ x: number; y: number } | null>(null);
  const [measureInfo, setMeasureInfo] = useState<{
    start: { x: number; y: number };
    current: { x: number; y: number };
    feet: number;
  } | null>(null);

  // Context menu for tokens (DM)
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    token: VttToken;
  } | null>(null);

  // 1. Initialize Fabric Canvas
  useEffect(() => {
    if (!canvasElementRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const canvas = new fabric.Canvas(canvasElementRef.current, {
      width,
      height,
      selection: role === 'dm' && activeTool === 'select',
      preserveObjectStacking: true,
      stopContextMenu: true,
      fireRightClick: true,
      backgroundColor: '#090D16',
    });

    fabricCanvasRef.current = canvas;
    onCanvasReady(canvas);

    // Initial center viewport
    const initialZoom = Math.min(width / (mapSettings.width || 1800), height / (mapSettings.height || 1200)) * 0.95;
    const clampedZoom = Math.max(0.2, initialZoom);
    canvas.setZoom(clampedZoom);

    const vpt = canvas.viewportTransform;
    if (vpt) {
      vpt[4] = (width - mapSettings.width * clampedZoom) / 2;
      vpt[5] = (height - mapSettings.height * clampedZoom) / 2;
      canvas.requestRenderAll();
    }

    // Resize observer
    const handleResize = () => {
      if (!containerRef.current || !fabricCanvasRef.current) return;
      fabricCanvasRef.current.setDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });
      fabricCanvasRef.current.requestRenderAll();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.dispose();
      fabricCanvasRef.current = null;
    };
  }, []); // Run once on mount

  // 2. Load and Render Map Background
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    fabric.FabricImage.fromURL(mapSettings.imageUrl, {
      crossOrigin: 'anonymous',
    }).then((img) => {
      if (cancelled) return;
      if (mapImageRef.current) {
        canvas.remove(mapImageRef.current);
      }

      img.set({
        left: 0,
        top: 0,
        originX: 'left',
        originY: 'top',
        scaleX: (mapSettings.width || 1800) / (img.width || mapSettings.width || 1800),
        scaleY: (mapSettings.height || 1200) / (img.height || mapSettings.height || 1200),
        selectable: false,
        evented: false,
        lockMovementX: true,
        lockMovementY: true,
      });

      mapImageRef.current = img;
      canvas.insertAt(0, img); // Background layer
      canvas.requestRenderAll();
    });

    return () => {
      cancelled = true;
    };
  }, [mapSettings.imageUrl, mapSettings.width, mapSettings.height]);

  // 3. Grid Renderer
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // Remove existing grid lines
    const existingGrids = canvas.getObjects().filter((obj) => (obj as unknown as { isGridLine?: boolean }).isGridLine);
    existingGrids.forEach((g) => canvas.remove(g));

    if (mapSettings.gridType === 'none') {
      canvas.requestRenderAll();
      return;
    }

    const { width, height, gridSize, gridColor, gridOpacity } = mapSettings;
    const gridObjects: fabric.FabricObject[] = [];

    // Vertical lines
    for (let x = gridSize; x < width; x += gridSize) {
      const line = new fabric.Line([x, 0, x, height], {
        stroke: gridColor,
        strokeWidth: 1,
        opacity: gridOpacity,
        selectable: false,
        evented: false,
      });
      (line as unknown as { isGridLine: boolean }).isGridLine = true;
      gridObjects.push(line);
    }

    // Horizontal lines
    for (let y = gridSize; y < height; y += gridSize) {
      const line = new fabric.Line([0, y, width, y], {
        stroke: gridColor,
        strokeWidth: 1,
        opacity: gridOpacity,
        selectable: false,
        evented: false,
      });
      (line as unknown as { isGridLine: boolean }).isGridLine = true;
      gridObjects.push(line);
    }

    // Add grid lines right above the map image
    gridObjects.forEach((line) => {
      canvas.insertAt(1, line);
    });

    canvas.requestRenderAll();
  }, [mapSettings]);

  // 4. Synchronize Tokens with Fabric Objects
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const currentTokenIds = new Set(tokens.map((t) => t.id));

    // Remove deleted tokens
    fabricTokenMap.current.forEach((group, tokenId) => {
      if (!currentTokenIds.has(tokenId)) {
        canvas.remove(group);
        fabricTokenMap.current.delete(tokenId);
      }
    });

    // Add or update tokens
    tokens.forEach((token) => {
      // In player mode, hide tokens marked invisible to players
      if (role === 'player' && !token.visibleToPlayers) {
        const existingGroup = fabricTokenMap.current.get(token.id);
        if (existingGroup) {
          canvas.remove(existingGroup);
          fabricTokenMap.current.delete(token.id);
        }
        return;
      }

      const existingGroup = fabricTokenMap.current.get(token.id);
      const tokenPixelSize = token.size * mapSettings.gridSize;

      if (existingGroup) {
        // Token exists: update position & stats if not being dragged locally
        if (!(existingGroup as unknown as { isBeingDragged?: boolean }).isBeingDragged) {
          (existingGroup as unknown as { isRemoteSync?: boolean }).isRemoteSync = true;
          existingGroup.set({
            left: token.x,
            top: token.y,
            angle: token.rotation,
          });
          existingGroup.setCoords();
          (existingGroup as unknown as { isRemoteSync?: boolean }).isRemoteSync = false;
        }

        // Update token lock status based on role
        existingGroup.set({
          selectable: role === 'dm' && activeTool === 'select',
          evented: role === 'dm',
          hasControls: role === 'dm',
        });
      } else if (!loadingTokenIdsRef.current.has(token.id)) {
        // Create new Token Group
        createFabricToken(token, tokenPixelSize, canvas);
      }
    });

    canvas.requestRenderAll();
  }, [tokens, role, activeTool, mapSettings.gridSize]);

  // Helper to create token group in Fabric
  const createFabricToken = (token: VttToken, pixelSize: number, canvas: fabric.Canvas) => {
    const radius = pixelSize / 2;
    loadingTokenIdsRef.current.add(token.id);

    // Load Token Avatar
    const imgEl = new Image();
    imgEl.crossOrigin = 'anonymous';
    imgEl.src = token.avatarUrl;

    imgEl.onerror = () => {
      // Fallback monogram SVG if remote token URL fails to load
      const initials = encodeURIComponent(token.name.substring(0, 2).toUpperCase());
      const bg = encodeURIComponent('#0F172A');
      const stroke = encodeURIComponent(token.color || '#EF4444');
      imgEl.onerror = null;
      imgEl.src = `data:image/svg+xml;utf8,<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="${bg}" stroke="${stroke}" stroke-width="6"/><text x="60" y="64" font-size="36" fill="white" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${initials}</text></svg>`;
    };

    imgEl.onload = () => {
      loadingTokenIdsRef.current.delete(token.id);
      if (fabricTokenMap.current.has(token.id)) return;

      const fImg = new fabric.FabricImage(imgEl, {
        originX: 'center',
        originY: 'center',
        scaleX: pixelSize / (imgEl.width || pixelSize),
        scaleY: pixelSize / (imgEl.height || pixelSize),
      });

      // Bezel ring
      const ring = new fabric.Circle({
        radius: radius - 2,
        originX: 'center',
        originY: 'center',
        fill: 'transparent',
        stroke: token.assignedPlayerName ? (token.color || '#38BDF8') : (token.color || (token.isMonster ? '#EF4444' : '#38BDF8')),
        strokeWidth: token.assignedPlayerName ? 6 : (token.isMonster ? 5 : 4),
      });

      // Name banner background
      const displayName = token.assignedPlayerName ? `${token.name} [${token.assignedPlayerName}]` : token.name;
      const textBg = new fabric.Rect({
        originX: 'center',
        originY: 'center',
        top: radius + 12,
        width: Math.max(pixelSize, displayName.length * 7 + 16),
        height: 18,
        fill: token.assignedPlayerName ? 'rgba(30, 58, 138, 0.9)' : 'rgba(15, 23, 42, 0.85)',
        rx: 4,
        ry: 4,
      });

      // Name Text
      const nameText = new fabric.FabricText(displayName, {
        originX: 'center',
        originY: 'center',
        top: radius + 12,
        fontSize: 10,
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontWeight: 'bold',
        fill: '#FFFFFF',
      });

      // Health bar (if has HP)
      const hpRatio = Math.max(0, Math.min(1, token.hpCurrent / token.hpMax));
      const hpWidth = Math.max(pixelSize - 10, 50);
      const hpBg = new fabric.Rect({
        originX: 'center',
        originY: 'center',
        top: -radius - 8,
        width: hpWidth,
        height: 6,
        fill: 'rgba(15, 23, 42, 0.8)',
        rx: 3,
        ry: 3,
      });

      const hpFill = new fabric.Rect({
        originX: 'left',
        originY: 'center',
        left: -hpWidth / 2,
        top: -radius - 8,
        width: hpWidth * hpRatio,
        height: 6,
        fill: hpRatio > 0.5 ? '#22C55E' : hpRatio > 0.25 ? '#F59E0B' : '#EF4444',
        rx: 3,
        ry: 3,
      });

      const group = new fabric.Group([fImg, ring, textBg, nameText, hpBg, hpFill], {
        left: token.x,
        top: token.y,
        originX: 'center',
        originY: 'center',
        selectable: role === 'dm' && activeTool === 'select',
        evented: role === 'dm',
        hasControls: role === 'dm',
        hasBorders: role === 'dm',
        cornerColor: '#F59E0B',
        cornerStrokeColor: '#1F2937',
        cornerSize: 8,
        transparentCorners: false,
      });

      (group as unknown as { tokenId: string }).tokenId = token.id;

      // Event handlers for DM moving tokens
      group.on('moving', () => {
        (group as unknown as { isBeingDragged: boolean }).isBeingDragged = true;

        if (gridSnap) {
          const gs = mapSettings.gridSize;
          const snappedX = Math.round((group.left || 0) / gs) * gs;
          const snappedY = Math.round((group.top || 0) / gs) * gs;
          group.set({ left: snappedX, top: snappedY });
        }
      });

      group.on('modified', () => {
        (group as unknown as { isBeingDragged: boolean }).isBeingDragged = false;
        playTokenPlaceSound();

        const updatedToken = {
          ...token,
          x: group.left || token.x,
          y: group.top || token.y,
          rotation: group.angle || 0,
        };

        onTokenUpdate(updatedToken);
        if (onTokenMoveWithVision) {
          onTokenMoveWithVision(updatedToken, group.left || token.x, group.top || token.y);
        }
      });

      group.on('mousedown', (opt: any) => {
        const mouseEvent = opt.e as MouseEvent;
        // In Fabric v6, opt.button is 3 for right click or mouseEvent.button === 2
        if (opt.button === 3 || mouseEvent.button === 2) {
          // Right click context menu
          setContextMenu({
            x: mouseEvent.clientX ?? 0,
            y: mouseEvent.clientY ?? 0,
            token,
          });
        }
      });

      fabricTokenMap.current.set(token.id, group);
      canvas.add(group);
      canvas.requestRenderAll();
    };
  };

  // 5. Update Selection Mode based on Active Tool
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    canvas.selection = role === 'dm' && activeTool === 'select';

    // Update cursor
    if (activeTool === 'laser') {
      canvas.defaultCursor = 'crosshair';
    } else if (activeTool === 'ping') {
      canvas.defaultCursor = 'cell';
    } else if (activeTool === 'measure') {
      canvas.defaultCursor = 'crosshair';
    } else if (activeTool === 'fog-reveal' || activeTool === 'fog-hide') {
      canvas.defaultCursor = 'none';
    } else {
      canvas.defaultCursor = 'default';
    }

    // Update token selectability
    fabricTokenMap.current.forEach((group) => {
      group.set({
        selectable: role === 'dm' && activeTool === 'select',
        evented: role === 'dm' && activeTool === 'select',
      });
    });

    canvas.requestRenderAll();
  }, [activeTool, role]);

  // 6. Handle Mouse and Wheel Gestures on Canvas
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // Zoom handler
    const handleMouseWheel = (opt: fabric.TEvent<WheelEvent>) => {
      const e = opt.e;
      e.preventDefault();
      e.stopPropagation();

      const delta = e.deltaY;
      let zoom = canvas.getZoom();
      zoom *= 0.999 ** delta;
      zoom = Math.min(Math.max(0.15, zoom), 4);

      const point = new fabric.Point(e.offsetX, e.offsetY);
      canvas.zoomToPoint(point, zoom);
      canvas.requestRenderAll();
    };

    // Mouse Down handler
    const handleMouseDown = (opt: any) => {
      const e = opt.e as MouseEvent;
      isMouseDownRef.current = true;
      setContextMenu(null);

      const clientX = 'clientX' in e ? e.clientX : 0;
      const clientY = 'clientY' in e ? e.clientY : 0;
      const button = 'button' in e ? e.button : 0;

      // Pan with Middle Mouse Button OR Spacebar + Left Click
      if (button === 1 || (button === 0 && isSpacePressedRef.current)) {
        isPanningRef.current = true;
        lastPanPosRef.current = { x: clientX, y: clientY };
        canvas.defaultCursor = 'grabbing';
        return;
      }

      // Convert to Scene Point
      const scenePoint = canvas.getScenePoint(e);

      // Laser Tool: emit laser start
      if (activeTool === 'laser' && button === 0) {
        onLaserMove({
          peerId: 'local',
          playerName: myPlayerName,
          color: myPlayerColor,
          x: scenePoint.x,
          y: scenePoint.y,
          isDown: true,
          timestamp: Date.now(),
        });
      }

      // Ping Tool: emit tactical ping
      if (activeTool === 'ping' && button === 0) {
        playPingSound();
        onMapPing({
          id: Math.random().toString(36).substring(2, 9),
          peerId: 'local',
          playerName: myPlayerName,
          color: myPlayerColor,
          x: scenePoint.x,
          y: scenePoint.y,
          timestamp: Date.now(),
        });
      }

      // Measurement Ruler
      if (activeTool === 'measure' && button === 0) {
        measureStartRef.current = { x: scenePoint.x, y: scenePoint.y };
        setMeasureInfo({
          start: { x: scenePoint.x, y: scenePoint.y },
          current: { x: scenePoint.x, y: scenePoint.y },
          feet: 0,
        });
      }

      // DM Fog Reveal / Hide Brush
      if (role === 'dm' && (activeTool === 'fog-reveal' || activeTool === 'fog-hide') && button === 0) {
        lastFogBrushPosRef.current = { x: scenePoint.x, y: scenePoint.y };
        onFogShapeAdd({
          id: Math.random().toString(36).substring(2, 9),
          type: 'circle',
          x: scenePoint.x,
          y: scenePoint.y,
          radius: brushRadius,
          mode: activeTool === 'fog-reveal' ? 'reveal' : 'hide',
        });
      }
    };

    // Mouse Move handler
    const handleMouseMove = (opt: any) => {
      const e = opt.e as MouseEvent;
      const clientX = 'clientX' in e ? e.clientX : 0;
      const clientY = 'clientY' in e ? e.clientY : 0;
      const scenePoint = canvas.getScenePoint(e);

      onPreviewPointChange(scenePoint);

      // Panning active
      if (isPanningRef.current) {
        const vpt = canvas.viewportTransform;
        if (vpt) {
          vpt[4] += clientX - lastPanPosRef.current.x;
          vpt[5] += clientY - lastPanPosRef.current.y;
          canvas.requestRenderAll();
        }
        lastPanPosRef.current = { x: clientX, y: clientY };
        return;
      }

      // Laser stream
      if (activeTool === 'laser' && isMouseDownRef.current) {
        onLaserMove({
          peerId: 'local',
          playerName: myPlayerName,
          color: myPlayerColor,
          x: scenePoint.x,
          y: scenePoint.y,
          isDown: true,
          timestamp: Date.now(),
        });
      }

      // Measurement preview
      if (activeTool === 'measure' && measureStartRef.current) {
        const dx = scenePoint.x - measureStartRef.current.x;
        const dy = scenePoint.y - measureStartRef.current.y;
        const pixelDist = Math.sqrt(dx * dx + dy * dy);
        const feet = Math.round((pixelDist / mapSettings.gridSize) * 5);

        setMeasureInfo({
          start: measureStartRef.current,
          current: { x: scenePoint.x, y: scenePoint.y },
          feet,
        });
      }

      // Fog brush continuous draw when holding mouse
      if (role === 'dm' && isMouseDownRef.current && (activeTool === 'fog-reveal' || activeTool === 'fog-hide')) {
        const lastPt = lastFogBrushPosRef.current;
        const minStep = Math.max(8, brushRadius * 0.15);
        const dist = lastPt ? Math.hypot(scenePoint.x - lastPt.x, scenePoint.y - lastPt.y) : Infinity;

        if (dist >= minStep) {
          lastFogBrushPosRef.current = { x: scenePoint.x, y: scenePoint.y };
          onFogShapeAdd({
            id: Math.random().toString(36).substring(2, 9),
            type: 'circle',
            x: scenePoint.x,
            y: scenePoint.y,
            radius: brushRadius,
            mode: activeTool === 'fog-reveal' ? 'reveal' : 'hide',
          });
        }
      }
    };

    // Mouse Up handler
    const handleMouseUp = (opt: any) => {
      const e = opt.e as MouseEvent;
      isMouseDownRef.current = false;
      lastFogBrushPosRef.current = null;

      if (isPanningRef.current) {
        isPanningRef.current = false;
        if (activeTool === 'laser' || activeTool === 'measure') {
          canvas.defaultCursor = 'crosshair';
        } else if (activeTool === 'ping') {
          canvas.defaultCursor = 'cell';
        } else if (activeTool === 'fog-reveal' || activeTool === 'fog-hide') {
          canvas.defaultCursor = 'none';
        } else {
          canvas.defaultCursor = 'default';
        }
      }

      if (activeTool === 'laser') {
        const scenePoint = canvas.getScenePoint(e);
        onLaserMove({
          peerId: 'local',
          playerName: myPlayerName,
          color: myPlayerColor,
          x: scenePoint.x,
          y: scenePoint.y,
          isDown: false,
          timestamp: Date.now(),
        });
      }

      if (activeTool === 'measure') {
        // Keep measure info visible until clicked again or tool changed
      }
    };

    // Double-click to Ping shortcut
    const handleDoubleClick = (opt: any) => {
      const e = opt.e as MouseEvent;
      const scenePoint = canvas.getScenePoint(e);
      playPingSound();
      onMapPing({
        id: Math.random().toString(36).substring(2, 9),
        peerId: 'local',
        playerName: myPlayerName,
        color: myPlayerColor,
        x: scenePoint.x,
        y: scenePoint.y,
        timestamp: Date.now(),
      });
    };

    canvas.on('mouse:wheel', handleMouseWheel);
    canvas.on('mouse:down', handleMouseDown);
    canvas.on('mouse:move', handleMouseMove);
    canvas.on('mouse:up', handleMouseUp);
    canvas.on('mouse:dblclick', handleDoubleClick);

    return () => {
      canvas.off('mouse:wheel', handleMouseWheel);
      canvas.off('mouse:down', handleMouseDown);
      canvas.off('mouse:move', handleMouseMove);
      canvas.off('mouse:up', handleMouseUp);
      canvas.off('mouse:dblclick', handleDoubleClick);
    };
  }, [
    activeTool,
    role,
    brushRadius,
    mapSettings.gridSize,
    myPlayerName,
    myPlayerColor,
    onLaserMove,
    onMapPing,
    onFogShapeAdd,
    onPreviewPointChange,
  ]);

  // Context Menu Actions for DM
  const handleModifyHp = (delta: number) => {
    if (!contextMenu) return;
    const updated = {
      ...contextMenu.token,
      hpCurrent: Math.max(0, Math.min(contextMenu.token.hpMax, contextMenu.token.hpCurrent + delta)),
    };
    onTokenUpdate(updated);
    setContextMenu(null);
  };

  const handleToggleVisibility = () => {
    if (!contextMenu) return;
    const updated = {
      ...contextMenu.token,
      visibleToPlayers: !contextMenu.token.visibleToPlayers,
    };
    onTokenUpdate(updated);
    setContextMenu(null);
  };

  const handleChangeSize = (newSize: number) => {
    if (!contextMenu) return;
    const updated = {
      ...contextMenu.token,
      size: newSize,
    };
    onTokenUpdate(updated);
    setContextMenu(null);
  };

  const handleDeleteToken = () => {
    if (!contextMenu) return;
    onTokenDelete(contextMenu.token.id);
    setContextMenu(null);
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden bg-slate-950">
      <canvas ref={canvasElementRef} />

      {/* Measurement Ruler HUD */}
      {measureInfo && activeTool === 'measure' && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 bg-slate-900/90 border border-amber-500/30 rounded-lg shadow-xl backdrop-blur text-sm text-slate-200">
          <span className="font-semibold text-amber-400">📏 Tactical Ruler:</span>
          <span className="font-mono tabular-nums text-white font-bold">{measureInfo.feet} ft</span>
          <span className="text-xs text-slate-400">({Math.round(measureInfo.feet / 5)} squares)</span>
          <button
            onClick={() => {
              setMeasureInfo(null);
              measureStartRef.current = null;
            }}
            className="text-xs text-slate-400 hover:text-white ml-2 transition-colors"
          >
            Clear
          </button>
        </div>
      )}

      {/* DM Token Context Menu */}
      {contextMenu && role === 'dm' && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="fixed z-50 w-56 bg-slate-900 border border-slate-700/80 rounded-lg shadow-2xl p-2 text-xs text-slate-200 space-y-2 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 px-1">
            <span className="font-bold text-amber-400 truncate">{contextMenu.token.name}</span>
            <span className="text-[10px] text-slate-400">{contextMenu.token.size}x{contextMenu.token.size}</span>
          </div>

          {/* Quick HP Adjustment */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Hit Points</span>
              <span className="font-mono text-white font-semibold">
                {contextMenu.token.hpCurrent} / {contextMenu.token.hpMax}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              <button
                onClick={() => handleModifyHp(-5)}
                className="py-1 bg-red-950/60 hover:bg-red-900/80 text-red-300 rounded border border-red-800/40 font-mono"
              >
                -5
              </button>
              <button
                onClick={() => handleModifyHp(-1)}
                className="py-1 bg-red-950/40 hover:bg-red-900/60 text-red-300 rounded border border-red-800/30 font-mono"
              >
                -1
              </button>
              <button
                onClick={() => handleModifyHp(1)}
                className="py-1 bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 rounded border border-emerald-800/30 font-mono"
              >
                +1
              </button>
              <button
                onClick={() => handleModifyHp(5)}
                className="py-1 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 rounded border border-emerald-800/40 font-mono"
              >
                +5
              </button>
            </div>
          </div>

          {/* Assign to Connected Player */}
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
              <span>Assign to Player</span>
              {contextMenu.token.assignedPlayerName && (
                <span className="text-[10px] text-cyan-400 font-bold truncate max-w-[100px]">
                  {contextMenu.token.assignedPlayerName}
                </span>
              )}
            </div>
            <select
              value={contextMenu.token.assignedPeerId || ''}
              onChange={(e) => {
                const targetId = e.target.value;
                const peer = connectedPeers.find((p) => p.peerId === targetId);
                const updated = {
                  ...contextMenu.token,
                  assignedPeerId: targetId || undefined,
                  assignedPlayerName: peer ? peer.playerName : undefined,
                  color: peer ? peer.color : contextMenu.token.color,
                };
                onTokenUpdate(updated);
                setContextMenu(null);
              }}
              className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-[11px] text-white focus:outline-none focus:border-amber-500"
            >
              <option value="">Unassigned (DM Only)</option>
              {connectedPeers
                .filter((p) => !p.isHost)
                .map((peer) => (
                  <option key={peer.peerId} value={peer.peerId}>
                    {peer.playerName} ({peer.peerId.substring(0, 6)})
                  </option>
                ))}
            </select>
          </div>

          {/* Vision Radius (Fog of War) */}
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Vision Range (Fog)</span>
              <span className="font-mono text-amber-400 font-bold">{contextMenu.token.visionRadius || 60} ft</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[30, 60, 90, 120].map((radius) => (
                <button
                  key={radius}
                  onClick={() => {
                    const updated = {
                      ...contextMenu.token,
                      visionRadius: radius,
                    };
                    onTokenUpdate(updated);
                    setContextMenu(null);
                  }}
                  className={`py-1 rounded text-center font-mono ${
                    (contextMenu.token.visionRadius || 60) === radius
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  {radius}ft
                </button>
              ))}
            </div>
          </div>

          {/* Size change */}
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="text-[11px] text-slate-400">Token Size (Grid Cells)</div>
            <div className="grid grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((sz) => (
                <button
                  key={sz}
                  onClick={() => handleChangeSize(sz)}
                  className={`py-1 rounded text-center font-mono ${
                    contextMenu.token.size === sz
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  {sz}x{sz}
                </button>
              ))}
            </div>
          </div>

          {/* Player Visibility Toggle */}
          <button
            onClick={handleToggleVisibility}
            className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 rounded text-left flex items-center justify-between transition-colors"
          >
            <span>Visible to Players</span>
            <span className={contextMenu.token.visibleToPlayers ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
              {contextMenu.token.visibleToPlayers ? 'Yes' : 'Hidden'}
            </span>
          </button>

          {/* Delete Token */}
          <button
            onClick={handleDeleteToken}
            className="w-full py-1.5 px-2 bg-red-950/50 hover:bg-red-900/80 text-red-300 rounded text-left transition-colors border border-red-900/40"
          >
            Delete Token
          </button>
        </div>
      )}
    </div>
  );
};
