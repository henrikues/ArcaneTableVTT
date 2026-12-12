/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as fabric from 'fabric';
import {
  ActiveTool,
  FogRevealShape,
  LaserData,
  MapBuilderMode,
  MapPingData,
  MapProp,
  MapSettings,
  TerrainType,
  UserRole,
  VttToken,
} from '../types/vtt';
import { TERRAIN_TILE_MAP } from '../data/mapBuilderAssets';
import { SelectedPropSpec } from './MapBuilderPanel';
import { playPingSound, playTokenPlaceSound } from '../utils/audio';
import { Check, Pencil, X } from 'lucide-react';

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
  terrainTiles?: Record<string, TerrainType>;
  mapProps?: MapProp[];
  builderMode?: MapBuilderMode;
  selectedTerrain?: TerrainType;
  selectedPropSpec?: SelectedPropSpec;
  propRotation?: number;
  dmViewMode?: 'master' | 'player-preview';
  displayNpcHealth?: boolean;
  displayNpcName?: boolean;
  onTokenUpdate: (token: VttToken) => void;
  onTokenDelete: (tokenId: string) => void;
  onFogShapeAdd: (shape: FogRevealShape) => void;
  onLaserMove: (laser: LaserData) => void;
  onMapPing: (ping: MapPingData) => void;
  onCanvasReady: (canvas: fabric.Canvas) => void;
  onPreviewPointChange: (pt: { x: number; y: number } | null) => void;
  onSelectToken?: (token: VttToken | null) => void;
  onTokenMoveWithVision?: (token: VttToken, x: number, y: number) => void;
  onPaintTerrainTile?: (col: number, row: number) => void;
  onEraseTerrainTile?: (col: number, row: number) => void;
  onPlaceProp?: (x: number, y: number) => void;
  onPropUpdate?: (prop: MapProp) => void;
  onPropDelete?: (propId: string) => void;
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
  terrainTiles = {},
  mapProps = [],
  builderMode = 'terrain',
  selectedTerrain = 'grass',
  selectedPropSpec,
  propRotation = 0,
  dmViewMode = 'master',
  displayNpcHealth = true,
  displayNpcName = true,
  onTokenUpdate,
  onTokenDelete,
  onFogShapeAdd,
  onLaserMove,
  onMapPing,
  onCanvasReady,
  onPreviewPointChange,
  onSelectToken,
  onTokenMoveWithVision,
  onPaintTerrainTile,
  onEraseTerrainTile,
  onPlaceProp,
  onPropUpdate,
  onPropDelete,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  // Sync object maps to avoid duplicate recreation
  const fabricTokenMap = useRef<Map<string, fabric.Group>>(new Map());
  const loadingTokenIdsRef = useRef<Set<string>>(new Set());
  const terrainObjectMapRef = useRef<Map<string, fabric.FabricImage>>(new Map());
  const terrainImgCacheRef = useRef<Map<TerrainType, HTMLImageElement>>(new Map());
  const propObjectMapRef = useRef<Map<string, fabric.FabricImage>>(new Map());
  const loadingPropIdsRef = useRef<Set<string>>(new Set());
  const builderHoverRectRef = useRef<fabric.Rect | null>(null);
  const mapImageRef = useRef<fabric.FabricImage | null>(null);

  // Pan / Zoom / Tool state
  const isPanningRef = useRef(false);
  const lastPanPosRef = useRef({ x: 0, y: 0 });
  const isMouseDownRef = useRef(false);
  const isSpacePressedRef = useRef(false);
  const lastFogBrushPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastPaintedCellRef = useRef<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isFormField =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (isFormField) return;
      if (e.key === 'Escape') {
        setContextMenu(null);
        setPropContextMenu(null);
      }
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

  // Context menu for tokens & props (DM)
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    tokenId: string;
  } | null>(null);

  const [renameDraft, setRenameDraft] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);

  const [propContextMenu, setPropContextMenu] = useState<{
    x: number;
    y: number;
    prop: MapProp;
  } | null>(null);

  const latestTokensMapRef = useRef<Map<string, VttToken>>(new Map());
  latestTokensMapRef.current = new Map(tokens.map((t) => [t.id, t]));

  const latestViewRef = useRef({ role, dmViewMode, displayNpcHealth, displayNpcName });
  latestViewRef.current = { role, dmViewMode, displayNpcHealth, displayNpcName };

  const activeContextToken = contextMenu ? tokens.find((t) => t.id === contextMenu.tokenId) ?? null : null;

  useEffect(() => {
    setIsEditingName(false);
    if (activeContextToken) {
      setRenameDraft(activeContextToken.name);
    }
  }, [contextMenu?.tokenId]);

  // Always-fresh builder state for Fabric listeners
  const builderLatestRef = useRef({
    builderMode,
    selectedTerrain,
    selectedPropSpec,
    propRotation,
    mapWidth: mapSettings.width,
    mapHeight: mapSettings.height,
    gridSize: mapSettings.gridSize,
    gridSnap,
    onPaintTerrainTile,
    onEraseTerrainTile,
    onPlaceProp,
    onPropUpdate,
    onPropDelete,
  });
  builderLatestRef.current = {
    builderMode,
    selectedTerrain,
    selectedPropSpec,
    propRotation,
    mapWidth: mapSettings.width,
    mapHeight: mapSettings.height,
    gridSize: mapSettings.gridSize,
    gridSnap,
    onPaintTerrainTile,
    onEraseTerrainTile,
    onPlaceProp,
    onPropUpdate,
    onPropDelete,
  };

  // Enforce strict layer order: Map Image < Terrain Tiles < Grid Lines < Placed Props < Hover Indicator < Tokens
  const enforceLayerOrder = useCallback((canvas: fabric.Canvas) => {
    const objs = canvas.getObjects();
    const bg: fabric.FabricObject[] = [];
    const terrain: fabric.FabricObject[] = [];
    const grid: fabric.FabricObject[] = [];
    const props: fabric.FabricObject[] = [];
    const hover: fabric.FabricObject[] = [];
    const tok: fabric.FabricObject[] = [];
    const other: fabric.FabricObject[] = [];

    for (const obj of objs) {
      const meta = obj as unknown as {
        isTerrainTile?: boolean;
        isGridLine?: boolean;
        isMapProp?: boolean;
        isBuilderHover?: boolean;
        tokenId?: string;
      };
      if (obj === mapImageRef.current) bg.push(obj);
      else if (meta.isTerrainTile) terrain.push(obj);
      else if (meta.isGridLine) grid.push(obj);
      else if (meta.isMapProp) props.push(obj);
      else if (meta.isBuilderHover) hover.push(obj);
      else if (meta.tokenId) tok.push(obj);
      else other.push(obj);
    }

    const ordered = [...bg, ...terrain, ...grid, ...props, ...hover, ...tok, ...other];
    ordered.forEach((obj, idx) => {
      const curIdx = canvas.getObjects().indexOf(obj);
      if (curIdx !== idx && curIdx !== -1) {
        canvas.moveObjectTo(obj, idx);
      }
    });
  }, []);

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
      enforceLayerOrder(canvas);
      canvas.requestRenderAll();
    });

    return () => {
      cancelled = true;
    };
  }, [mapSettings.imageUrl, mapSettings.width, mapSettings.height, enforceLayerOrder]);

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

    gridObjects.forEach((line) => {
      canvas.add(line);
    });

    enforceLayerOrder(canvas);
    canvas.requestRenderAll();
  }, [mapSettings, enforceLayerOrder]);

  // 3b. Terrain Blocks Layer Renderer
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const tileKeys = new Set(Object.keys(terrainTiles));
    const gridSize = mapSettings.gridSize;

    // Remove erased terrain tiles
    terrainObjectMapRef.current.forEach((obj, key) => {
      if (!tileKeys.has(key)) {
        canvas.remove(obj);
        terrainObjectMapRef.current.delete(key);
      }
    });

    // Helper to create or update a terrain tile FabricImage
    const placeTerrainTileObj = (key: string, terrainType: TerrainType, imgEl: HTMLImageElement) => {
      const [colStr, rowStr] = key.split(',');
      const col = Number(colStr);
      const row = Number(rowStr);
      if (Number.isNaN(col) || Number.isNaN(row)) return;

      const existing = terrainObjectMapRef.current.get(key);
      const sig = `${terrainType}|${gridSize}`;
      if (existing) {
        if ((existing as unknown as { terrainSig?: string }).terrainSig === sig) return;
        canvas.remove(existing);
        terrainObjectMapRef.current.delete(key);
      }

      const fImg = new fabric.FabricImage(imgEl, {
        left: col * gridSize,
        top: row * gridSize,
        originX: 'left',
        originY: 'top',
        scaleX: gridSize / (imgEl.width || 120),
        scaleY: gridSize / (imgEl.height || 120),
        selectable: false,
        evented: false,
        hasControls: false,
        hasBorders: false,
      });
      (fImg as unknown as { isTerrainTile: boolean; terrainSig: string }).isTerrainTile = true;
      (fImg as unknown as { terrainSig: string }).terrainSig = sig;
      terrainObjectMapRef.current.set(key, fImg);
      canvas.add(fImg);
    };

    let anyPending = false;
    Object.entries(terrainTiles).forEach(([key, terrainType]) => {
      const sig = `${terrainType}|${gridSize}`;
      const existing = terrainObjectMapRef.current.get(key);
      if (existing && (existing as unknown as { terrainSig?: string }).terrainSig === sig) {
        return;
      }

      const cachedImg = terrainImgCacheRef.current.get(terrainType);
      if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
        placeTerrainTileObj(key, terrainType, cachedImg);
      } else {
        anyPending = true;
        const option = TERRAIN_TILE_MAP[terrainType];
        if (!option) return;
        const imgEl = new Image();
        imgEl.onload = () => {
          terrainImgCacheRef.current.set(terrainType, imgEl);
          // Only apply if key still has this terrainType
          if (terrainTiles[key] === terrainType && fabricCanvasRef.current) {
            placeTerrainTileObj(key, terrainType, imgEl);
            enforceLayerOrder(fabricCanvasRef.current);
            fabricCanvasRef.current.requestRenderAll();
          }
        };
        imgEl.src = option.tileUrl;
        terrainImgCacheRef.current.set(terrainType, imgEl);
      }
    });

    if (!anyPending) {
      enforceLayerOrder(canvas);
      canvas.requestRenderAll();
    } else {
      enforceLayerOrder(canvas);
      canvas.requestRenderAll();
    }
  }, [terrainTiles, mapSettings.gridSize, enforceLayerOrder]);

  // 3c. Map Props Layer Renderer
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const currentPropIds = new Set(mapProps.map((p) => p.id));
    const gridSize = mapSettings.gridSize;
    const canEditProps = role === 'dm' && activeTool === 'map-builder' && builderMode === 'prop';
    const canEraseProps = role === 'dm' && activeTool === 'map-builder' && builderMode === 'erase';

    // Remove deleted props
    propObjectMapRef.current.forEach((obj, id) => {
      if (!currentPropIds.has(id)) {
        canvas.remove(obj);
        propObjectMapRef.current.delete(id);
      }
    });

    mapProps.forEach((prop) => {
      const existing = propObjectMapRef.current.get(prop.id);
      const wPx = prop.widthSquares * gridSize;
      const hPx = prop.heightSquares * gridSize;
      const propSig = `${prop.imageUrl}|${prop.widthSquares}|${prop.heightSquares}|${prop.rotation}|${gridSize}`;

      if (existing) {
        const prevSig = (existing as unknown as { propSig?: string }).propSig;
        if (prevSig !== propSig && !loadingPropIdsRef.current.has(prop.id)) {
          canvas.remove(existing);
          propObjectMapRef.current.delete(prop.id);
        } else {
          (existing as unknown as { propData?: MapProp }).propData = prop;
          if (!(existing as unknown as { isBeingDragged?: boolean }).isBeingDragged) {
            existing.set({
              left: prop.x,
              top: prop.y,
              angle: prop.rotation,
            });
            existing.setCoords();
          }
          existing.set({
            selectable: canEditProps,
            evented: canEditProps || canEraseProps,
            hasControls: false,
            hasBorders: canEditProps,
          });
          return;
        }
      }

      if (loadingPropIdsRef.current.has(prop.id)) return;
      loadingPropIdsRef.current.add(prop.id);

      const imgEl = new Image();
      imgEl.crossOrigin = 'anonymous';
      imgEl.onload = () => {
        loadingPropIdsRef.current.delete(prop.id);
        const curCanvas = fabricCanvasRef.current;
        if (!curCanvas || propObjectMapRef.current.has(prop.id)) return;

        const fImg = new fabric.FabricImage(imgEl, {
          left: prop.x,
          top: prop.y,
          originX: 'center',
          originY: 'center',
          angle: prop.rotation,
          scaleX: wPx / (imgEl.width || wPx),
          scaleY: hPx / (imgEl.height || hPx),
          selectable: canEditProps,
          evented: canEditProps || canEraseProps,
          hasControls: false,
          hasBorders: canEditProps,
          borderColor: '#F59E0B',
        });

        (fImg as unknown as { isMapProp: boolean; propId: string; propSig: string; propData: MapProp }).isMapProp = true;
        (fImg as unknown as { propId: string }).propId = prop.id;
        (fImg as unknown as { propSig: string }).propSig = propSig;
        (fImg as unknown as { propData: MapProp }).propData = prop;

        fImg.on('moving', () => {
          (fImg as unknown as { isBeingDragged: boolean }).isBeingDragged = true;
          const latest = builderLatestRef.current;
          const latestProp = (fImg as unknown as { propData?: MapProp }).propData || prop;
          if (latest.gridSnap) {
            const g = latest.gridSize;
            const curWPx = latestProp.widthSquares * g;
            const curHPx = latestProp.heightSquares * g;
            const leftEdge = Math.round(((fImg.left || 0) - curWPx / 2) / g) * g;
            const topEdge = Math.round(((fImg.top || 0) - curHPx / 2) / g) * g;
            fImg.set({
              left: leftEdge + curWPx / 2,
              top: topEdge + curHPx / 2,
            });
          }
        });

        fImg.on('modified', () => {
          (fImg as unknown as { isBeingDragged: boolean }).isBeingDragged = false;
          const latest = builderLatestRef.current;
          const latestProp = (fImg as unknown as { propData?: MapProp }).propData || prop;
          latest.onPropUpdate?.({
            ...latestProp,
            x: fImg.left ?? latestProp.x,
            y: fImg.top ?? latestProp.y,
          });
        });

        fImg.on('mousedown', (opt) => {
          const mouseEvent = opt.e as MouseEvent;
          if (mouseEvent && mouseEvent.button === 2 && role === 'dm') {
            mouseEvent.preventDefault();
            mouseEvent.stopPropagation();
            const latestProp = (fImg as unknown as { propData?: MapProp }).propData || prop;
            setContextMenu(null);
            setPropContextMenu({
              x: mouseEvent.clientX ?? 0,
              y: mouseEvent.clientY ?? 0,
              prop: latestProp,
            });
          }
        });

        propObjectMapRef.current.set(prop.id, fImg);
        curCanvas.add(fImg);
        enforceLayerOrder(curCanvas);
        curCanvas.requestRenderAll();
      };
      imgEl.onerror = () => {
        loadingPropIdsRef.current.delete(prop.id);
      };
      imgEl.src = prop.imageUrl;
    });

    enforceLayerOrder(canvas);
    canvas.requestRenderAll();
  }, [mapProps, mapSettings.gridSize, role, activeTool, builderMode, enforceLayerOrder]);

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
      // Hide invisible tokens in player mode or DM Player Preview mode
      const shouldHideToken =
        (role === 'player' || dmViewMode === 'player-preview') && !token.visibleToPlayers;
      if (shouldHideToken) {
        const existingGroup = fabricTokenMap.current.get(token.id);
        if (existingGroup) {
          canvas.remove(existingGroup);
          fabricTokenMap.current.delete(token.id);
        }
        return;
      }

      const existingGroup = fabricTokenMap.current.get(token.id);
      const tokenPixelSize = token.size * mapSettings.gridSize;
      const isPlayerPerspective = role === 'player' || dmViewMode === 'player-preview';
      const isNpcToken = token.isMonster || (!token.assignedPeerId && !token.assignedPlayerName);
      const effectiveShowHp = displayNpcHealth || !!token.overrideNpcHealth;
      const effectiveShowName = displayNpcName || !!token.overrideNpcName;
      const showHpBar = !(isPlayerPerspective && isNpcToken && !effectiveShowHp);
      const showNameLabel = !(isPlayerPerspective && isNpcToken && !effectiveShowName);
      const visualSig = `${token.name}|${token.assignedPlayerName || ''}|${token.color}|${token.hpCurrent}/${token.hpMax}|${token.size}|${tokenPixelSize}|${token.visibleToPlayers ? 'vis' : 'hid'}|${showHpBar ? 'hp1' : 'hp0'}|${showNameLabel ? 'nm1' : 'nm0'}|${token.overrideNpcHealth ? 'oh1' : 'oh0'}|${token.overrideNpcName ? 'on1' : 'on0'}`;

      if (existingGroup) {
        (existingGroup as unknown as { tokenData?: VttToken }).tokenData = token;
        const prevSig = (existingGroup as unknown as { visualSig?: string }).visualSig;
        if (prevSig !== visualSig && !loadingTokenIdsRef.current.has(token.id)) {
          canvas.remove(existingGroup);
          fabricTokenMap.current.delete(token.id);
          createFabricToken(token, tokenPixelSize, canvas, visualSig);
          return;
        }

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
          evented: role === 'dm' && activeTool === 'select',
          hasControls: role === 'dm',
        });
      } else if (!loadingTokenIdsRef.current.has(token.id)) {
        // Create new Token Group
        createFabricToken(token, tokenPixelSize, canvas, visualSig);
      }
    });

    canvas.requestRenderAll();
  }, [tokens, role, dmViewMode, displayNpcHealth, displayNpcName, activeTool, mapSettings.gridSize]);

  // Helper to create token group in Fabric
  const createFabricToken = (token: VttToken, pixelSize: number, canvas: fabric.Canvas, visualSig?: string) => {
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
      const latestTok = latestTokensMapRef.current.get(token.id) || token;
      const curView = latestViewRef.current;
      if ((curView.role === 'player' || curView.dmViewMode === 'player-preview') && !latestTok.visibleToPlayers) {
        return;
      }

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
        stroke: latestTok.assignedPlayerName
          ? latestTok.color || '#38BDF8'
          : latestTok.color || (latestTok.isMonster ? '#EF4444' : '#38BDF8'),
        strokeWidth: latestTok.assignedPlayerName ? 6 : latestTok.isMonster ? 5 : 4,
        strokeDashArray: !latestTok.visibleToPlayers ? [6, 4] : undefined,
      });

      // Name banner background
      const baseName = latestTok.assignedPlayerName
        ? `${latestTok.name} [${latestTok.assignedPlayerName}]`
        : latestTok.name;
      const displayName = !latestTok.visibleToPlayers ? `${baseName} (Hidden)` : baseName;
      const textBg = new fabric.Rect({
        originX: 'center',
        originY: 'center',
        top: radius + 12,
        width: Math.max(pixelSize, displayName.length * 7 + 16),
        height: 18,
        fill: !latestTok.visibleToPlayers
          ? 'rgba(71, 85, 105, 0.9)'
          : latestTok.assignedPlayerName
          ? 'rgba(30, 58, 138, 0.9)'
          : 'rgba(15, 23, 42, 0.85)',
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
        fill: !latestTok.visibleToPlayers ? '#E2E8F0' : '#FFFFFF',
      });

      // Health bar (if has HP; supports over-max HP cleanly)
      const hpRatio = latestTok.hpMax > 0 ? Math.max(0, Math.min(1, latestTok.hpCurrent / latestTok.hpMax)) : 0;
      const isOverMaxHp = latestTok.hpCurrent > latestTok.hpMax;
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
        fill: isOverMaxHp ? '#38BDF8' : hpRatio > 0.5 ? '#22C55E' : hpRatio > 0.25 ? '#F59E0B' : '#EF4444',
        rx: 3,
        ry: 3,
      });

      const isPlayerPerspective = curView.role === 'player' || curView.dmViewMode === 'player-preview';
      const isNpcToken = latestTok.isMonster || (!latestTok.assignedPeerId && !latestTok.assignedPlayerName);
      const effectiveShowHp = curView.displayNpcHealth || !!latestTok.overrideNpcHealth;
      const effectiveShowName = curView.displayNpcName || !!latestTok.overrideNpcName;
      const showHpBar = !(isPlayerPerspective && isNpcToken && !effectiveShowHp);
      const showNameLabel = !(isPlayerPerspective && isNpcToken && !effectiveShowName);

      const groupElements: fabric.FabricObject[] = [fImg, ring];
      if (showNameLabel) {
        groupElements.push(textBg, nameText);
      }
      if (showHpBar) {
        groupElements.push(hpBg, hpFill);
      }

      const group = new fabric.Group(groupElements, {
        left: latestTok.x,
        top: latestTok.y,
        originX: 'center',
        originY: 'center',
        opacity: !latestTok.visibleToPlayers ? 0.45 : 1,
        selectable: role === 'dm' && activeTool === 'select',
        evented: role === 'dm' && activeTool === 'select',
        hasControls: role === 'dm',
        hasBorders: role === 'dm',
        cornerColor: '#F59E0B',
        cornerStrokeColor: '#1F2937',
        cornerSize: 8,
        transparentCorners: false,
      });

      (group as unknown as { tokenId: string }).tokenId = latestTok.id;
      (group as unknown as { visualSig?: string }).visualSig = visualSig;
      (group as unknown as { tokenData?: VttToken }).tokenData = latestTok;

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

        const currentTok = (group as unknown as { tokenData?: VttToken }).tokenData || latestTok;
        const updatedToken = {
          ...currentTok,
          x: group.left || currentTok.x,
          y: group.top || currentTok.y,
          rotation: group.angle || 0,
        };

        onTokenUpdate(updatedToken);
        if (onTokenMoveWithVision) {
          onTokenMoveWithVision(updatedToken, group.left || currentTok.x, group.top || currentTok.y);
        }
      });

      group.on('mousedown', (opt: any) => {
        const mouseEvent = opt.e as MouseEvent;
        // In Fabric v6, opt.button is 3 for right click or mouseEvent.button === 2
        if (opt.button === 3 || mouseEvent.button === 2) {
          mouseEvent.preventDefault?.();
          mouseEvent.stopPropagation?.();
          setPropContextMenu(null);
          setContextMenu({
            x: mouseEvent.clientX ?? 0,
            y: mouseEvent.clientY ?? 0,
            tokenId: latestTok.id,
          });
        }
      });

      fabricTokenMap.current.set(latestTok.id, group);
      canvas.add(group);
      enforceLayerOrder(canvas);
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
    } else if (activeTool === 'map-builder') {
      canvas.defaultCursor = builderMode === 'erase' ? 'not-allowed' : 'crosshair';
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

    // Update prop selectability
    const canEditProps = role === 'dm' && activeTool === 'map-builder' && builderMode === 'prop';
    const canEraseProps = role === 'dm' && activeTool === 'map-builder' && builderMode === 'erase';
    propObjectMapRef.current.forEach((propObj) => {
      propObj.set({
        selectable: canEditProps,
        evented: canEditProps || canEraseProps,
        hasBorders: canEditProps,
      });
    });

    // Hide builder hover box when leaving map-builder
    if (activeTool !== 'map-builder' && builderHoverRectRef.current) {
      builderHoverRectRef.current.set({ visible: false });
    }

    canvas.requestRenderAll();
  }, [activeTool, builderMode, role]);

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
      setPropContextMenu(null);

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

      // DM Map Architect Tool (Terrain blocks, Props placement, Erase)
      if (role === 'dm' && activeTool === 'map-builder' && button === 0) {
        const latest = builderLatestRef.current;
        const g = latest.gridSize;
        const col = Math.floor(scenePoint.x / g);
        const row = Math.floor(scenePoint.y / g);
        const inBounds = col >= 0 && row >= 0 && col * g < latest.mapWidth && row * g < latest.mapHeight;

        if (latest.builderMode === 'terrain' && inBounds) {
          lastPaintedCellRef.current = `${col},${row}`;
          latest.onPaintTerrainTile?.(col, row);
        } else if (latest.builderMode === 'erase') {
          const targetProp = opt.target as unknown as { isMapProp?: boolean; propId?: string } | undefined;
          if (targetProp?.isMapProp && targetProp.propId) {
            latest.onPropDelete?.(targetProp.propId);
          } else if (inBounds) {
            lastPaintedCellRef.current = `${col},${row}`;
            latest.onEraseTerrainTile?.(col, row);
          }
        } else if (latest.builderMode === 'prop') {
          const targetProp = opt.target as unknown as { isMapProp?: boolean } | undefined;
          // If clicking an existing prop, let Fabric select/drag it; otherwise place new prop snapped to grid
          if (!targetProp?.isMapProp && inBounds && latest.selectedPropSpec) {
            const wSq = latest.selectedPropSpec.widthSquares;
            const hSq = latest.selectedPropSpec.heightSquares;
            const snappedX = col * g + (wSq * g) / 2;
            const snappedY = row * g + (hSq * g) / 2;
            latest.onPlaceProp?.(snappedX, snappedY);
          }
        }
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

      // DM Map Architect hover highlight & continuous terrain painting/erasing
      if (role === 'dm' && activeTool === 'map-builder') {
        const latest = builderLatestRef.current;
        const g = latest.gridSize;
        const col = Math.floor(scenePoint.x / g);
        const row = Math.floor(scenePoint.y / g);
        const inBounds = col >= 0 && row >= 0 && col * g < latest.mapWidth && row * g < latest.mapHeight;

        if (!builderHoverRectRef.current) {
          const rect = new fabric.Rect({
            originX: 'left',
            originY: 'top',
            selectable: false,
            evented: false,
            fill: 'rgba(245, 158, 11, 0.15)',
            stroke: '#F59E0B',
            strokeWidth: 2,
          });
          (rect as unknown as { isBuilderHover: boolean }).isBuilderHover = true;
          builderHoverRectRef.current = rect;
          canvas.add(rect);
          enforceLayerOrder(canvas);
        }

        const hoverRect = builderHoverRectRef.current;
        if (inBounds) {
          const wSq = latest.builderMode === 'prop' && latest.selectedPropSpec ? latest.selectedPropSpec.widthSquares : 1;
          const hSq = latest.builderMode === 'prop' && latest.selectedPropSpec ? latest.selectedPropSpec.heightSquares : 1;
          const isErase = latest.builderMode === 'erase';
          hoverRect.set({
            visible: true,
            left: col * g,
            top: row * g,
            width: wSq * g,
            height: hSq * g,
            fill: isErase ? 'rgba(244, 63, 94, 0.18)' : 'rgba(245, 158, 11, 0.16)',
            stroke: isErase ? '#F43F5E' : '#F59E0B',
          });
        } else {
          hoverRect.set({ visible: false });
        }
        canvas.requestRenderAll();

        if (isMouseDownRef.current && inBounds) {
          const cellKey = `${col},${row}`;
          if (lastPaintedCellRef.current !== cellKey) {
            if (latest.builderMode === 'terrain') {
              lastPaintedCellRef.current = cellKey;
              latest.onPaintTerrainTile?.(col, row);
            } else if (latest.builderMode === 'erase') {
              lastPaintedCellRef.current = cellKey;
              latest.onEraseTerrainTile?.(col, row);
            }
          }
        }
      }
    };

    // Mouse Up handler
    const handleMouseUp = (opt: any) => {
      const e = opt.e as MouseEvent;
      isMouseDownRef.current = false;
      lastFogBrushPosRef.current = null;
      lastPaintedCellRef.current = null;

      if (isPanningRef.current) {
        isPanningRef.current = false;
        if (activeTool === 'laser' || activeTool === 'measure') {
          canvas.defaultCursor = 'crosshair';
        } else if (activeTool === 'ping') {
          canvas.defaultCursor = 'cell';
        } else if (activeTool === 'fog-reveal' || activeTool === 'fog-hide') {
          canvas.defaultCursor = 'none';
        } else if (activeTool === 'map-builder') {
          canvas.defaultCursor = builderLatestRef.current.builderMode === 'erase' ? 'not-allowed' : 'crosshair';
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

  // Context Menu Actions for DM (keep menu open while editing options)
  const handleModifyHp = (delta: number) => {
    if (!activeContextToken) return;
    const updated = {
      ...activeContextToken,
      hpCurrent: Math.max(0, activeContextToken.hpCurrent + delta),
    };
    onTokenUpdate(updated);
  };

  const handleSetHp = (rawValue: string) => {
    if (!activeContextToken) return;
    const parsed = parseInt(rawValue, 10);
    const nextHp = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
    onTokenUpdate({
      ...activeContextToken,
      hpCurrent: nextHp,
    });
  };

  const handleStartRename = () => {
    if (!activeContextToken) return;
    setRenameDraft(activeContextToken.name);
    setIsEditingName(true);
  };

  const handleCommitRename = () => {
    if (!activeContextToken) return;
    const trimmed = renameDraft.trim();
    if (trimmed && trimmed !== activeContextToken.name) {
      onTokenUpdate({
        ...activeContextToken,
        name: trimmed,
      });
    }
    setIsEditingName(false);
  };

  const handleCancelRename = () => {
    if (activeContextToken) {
      setRenameDraft(activeContextToken.name);
    }
    setIsEditingName(false);
  };

  const handleToggleVisibility = () => {
    if (!activeContextToken) return;
    const updated = {
      ...activeContextToken,
      visibleToPlayers: !activeContextToken.visibleToPlayers,
    };
    onTokenUpdate(updated);
  };

  const handleChangeSize = (newSize: number) => {
    if (!activeContextToken) return;
    const updated = {
      ...activeContextToken,
      size: newSize,
    };
    onTokenUpdate(updated);
  };

  const handleDeleteToken = () => {
    if (!activeContextToken) return;
    onTokenDelete(activeContextToken.id);
    setContextMenu(null);
  };

  const handleToggleNpcHealthOverride = () => {
    if (!activeContextToken) return;
    onTokenUpdate({
      ...activeContextToken,
      overrideNpcHealth: !activeContextToken.overrideNpcHealth,
    });
  };

  const handleToggleNpcNameOverride = () => {
    if (!activeContextToken) return;
    onTokenUpdate({
      ...activeContextToken,
      overrideNpcName: !activeContextToken.overrideNpcName,
    });
  };

  const isContextNpc = activeContextToken
    ? activeContextToken.isMonster || (!activeContextToken.assignedPeerId && !activeContextToken.assignedPlayerName)
    : false;

  const menuLeft = contextMenu ? Math.min(contextMenu.x, Math.max(8, window.innerWidth - 268)) : 0;
  const menuTop = contextMenu ? Math.min(contextMenu.y, Math.max(8, window.innerHeight - 380)) : 0;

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
      {contextMenu && activeContextToken && role === 'dm' && (
        <div
          style={{ top: menuTop, left: menuLeft }}
          onMouseDown={(e) => e.stopPropagation()}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed z-50 w-64 bg-slate-900 border border-slate-700/80 rounded-lg shadow-2xl p-2.5 text-xs text-slate-200 space-y-2.5 backdrop-blur-md"
        >
          {/* Header (Inline Rename + Size + Close) */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 gap-2">
            {isEditingName ? (
              <div className="flex items-center gap-1 flex-1 min-w-0">
                <input
                  type="text"
                  autoFocus
                  value={renameDraft}
                  onChange={(e) => setRenameDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleCommitRename();
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      handleCancelRename();
                    }
                  }}
                  className="w-full min-w-0 px-2 py-0.5 bg-slate-950 border border-amber-500 rounded text-xs font-bold text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCommitRename}
                  title="Save name"
                  className="p-1 text-emerald-400 hover:bg-emerald-950/50 rounded transition-colors shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCancelRename}
                  title="Cancel rename"
                  className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <span
                  onDoubleClick={handleStartRename}
                  title="Double-click or click pencil to rename"
                  className="font-bold text-amber-400 truncate cursor-pointer hover:text-amber-300 transition-colors"
                >
                  {activeContextToken.name}
                </span>
                <button
                  type="button"
                  onClick={handleStartRename}
                  title="Rename token"
                  className="p-0.5 text-slate-400 hover:text-amber-400 rounded transition-colors shrink-0"
                >
                  <Pencil className="w-3 h-3" />
                </button>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  ({activeContextToken.size}x{activeContextToken.size})
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setContextMenu(null)}
              title="Close Menu"
              className="p-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick HP Adjustment (min 0, can exceed max) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Hit Points</span>
              <div className="flex items-center gap-1 font-mono font-semibold">
                <input
                  type="number"
                  min={0}
                  value={activeContextToken.hpCurrent}
                  onChange={(e) => handleSetHp(e.target.value)}
                  className={`w-12 px-1 py-0.5 bg-slate-800 border border-slate-700 rounded text-right text-[11px] focus:outline-none focus:border-amber-500 ${
                    activeContextToken.hpCurrent > activeContextToken.hpMax ? 'text-cyan-400' : 'text-white'
                  }`}
                />
                <span className="text-slate-500">/ {activeContextToken.hpMax}</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1">
              <button
                type="button"
                onClick={() => handleModifyHp(-5)}
                className="py-1 bg-red-950/60 hover:bg-red-900/80 text-red-300 rounded border border-red-800/40 font-mono"
              >
                -5
              </button>
              <button
                type="button"
                onClick={() => handleModifyHp(-1)}
                className="py-1 bg-red-950/40 hover:bg-red-900/60 text-red-300 rounded border border-red-800/30 font-mono"
              >
                -1
              </button>
              <button
                type="button"
                onClick={() => handleModifyHp(1)}
                className="py-1 bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 rounded border border-emerald-800/30 font-mono"
              >
                +1
              </button>
              <button
                type="button"
                onClick={() => handleModifyHp(5)}
                className="py-1 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 rounded border border-emerald-800/40 font-mono"
              >
                +5
              </button>
            </div>
          </div>

          {/* Size change */}
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="text-[11px] text-slate-400">Token Size (Grid Cells)</div>
            <div className="grid grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((sz) => (
                <button
                  type="button"
                  key={sz}
                  onClick={() => handleChangeSize(sz)}
                  className={`py-1 rounded text-center font-mono ${
                    activeContextToken.size === sz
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
            type="button"
            onClick={handleToggleVisibility}
            className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 rounded text-left flex items-center justify-between transition-colors"
          >
            <span>Visible to Players</span>
            <span className={activeContextToken.visibleToPlayers ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
              {activeContextToken.visibleToPlayers ? 'Yes' : 'Hidden'}
            </span>
          </button>

          {/* Per-NPC Display Overrides (shown when global NPC Name or Health display is disabled) */}
          {isContextNpc && (!displayNpcHealth || !displayNpcName) && (
            <div className="space-y-1.5 pt-1 border-t border-slate-800">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Per-NPC Player Display
              </div>
              {!displayNpcHealth && (
                <button
                  type="button"
                  onClick={handleToggleNpcHealthOverride}
                  className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 rounded text-left flex items-center justify-between transition-colors"
                >
                  <span>Show Health to Players</span>
                  <span
                    className={
                      activeContextToken.overrideNpcHealth
                        ? 'text-emerald-400 font-semibold'
                        : 'text-rose-400 font-semibold'
                    }
                  >
                    {activeContextToken.overrideNpcHealth ? 'On' : 'Off'}
                  </span>
                </button>
              )}
              {!displayNpcName && (
                <button
                  type="button"
                  onClick={handleToggleNpcNameOverride}
                  className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 rounded text-left flex items-center justify-between transition-colors"
                >
                  <span>Show Name to Players</span>
                  <span
                    className={
                      activeContextToken.overrideNpcName
                        ? 'text-emerald-400 font-semibold'
                        : 'text-rose-400 font-semibold'
                    }
                  >
                    {activeContextToken.overrideNpcName ? 'On' : 'Off'}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Delete Token */}
          <button
            type="button"
            onClick={handleDeleteToken}
            className="w-full py-1.5 px-2 bg-red-950/50 hover:bg-red-900/80 text-red-300 rounded text-left transition-colors border border-red-900/40"
          >
            Delete Token
          </button>
        </div>
      )}

      {/* DM Prop Context Menu */}
      {propContextMenu && role === 'dm' && (
        <div
          style={{ top: propContextMenu.y, left: propContextMenu.x }}
          className="fixed z-50 w-52 bg-slate-900 border border-slate-700/80 rounded-lg shadow-2xl p-2 text-xs text-slate-200 space-y-2 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 px-1">
            <span className="font-bold text-amber-400 truncate">{propContextMenu.prop.name}</span>
            <span className="text-[10px] text-slate-400 font-mono">
              {propContextMenu.prop.widthSquares}x{propContextMenu.prop.heightSquares} · {propContextMenu.prop.rotation}°
            </span>
          </div>

          <button
            onClick={() => {
              onPropUpdate?.({
                ...propContextMenu.prop,
                rotation: (propContextMenu.prop.rotation + 90) % 360,
              });
              setPropContextMenu(null);
            }}
            className="w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 rounded text-left flex items-center justify-between transition-colors"
          >
            <span>Rotate +90°</span>
            <span className="font-mono text-amber-400">{(propContextMenu.prop.rotation + 90) % 360}°</span>
          </button>

          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="text-[11px] text-slate-400">Prop Size (Squares)</div>
            <div className="grid grid-cols-5 gap-1">
              {[
                { w: 1, h: 1, label: '1x1' },
                { w: 2, h: 1, label: '2x1' },
                { w: 1, h: 2, label: '1x2' },
                { w: 2, h: 2, label: '2x2' },
                { w: 3, h: 3, label: '3x3' },
              ].map((sz) => {
                const isCur =
                  propContextMenu.prop.widthSquares === sz.w &&
                  propContextMenu.prop.heightSquares === sz.h;
                return (
                  <button
                    key={sz.label}
                    onClick={() => {
                      onPropUpdate?.({
                        ...propContextMenu.prop,
                        widthSquares: sz.w,
                        heightSquares: sz.h,
                      });
                      setPropContextMenu(null);
                    }}
                    className={`py-1 rounded text-center font-mono text-[10px] ${
                      isCur
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {sz.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => {
              onPropDelete?.(propContextMenu.prop.id);
              setPropContextMenu(null);
            }}
            className="w-full py-1.5 px-2 bg-red-950/50 hover:bg-red-900/80 text-red-300 rounded text-left transition-colors border border-red-900/40"
          >
            Delete Prop
          </button>
        </div>
      )}
    </div>
  );
};
