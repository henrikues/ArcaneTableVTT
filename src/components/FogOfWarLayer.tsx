/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import { FogMode, FogRevealShape, UserRole, VttToken } from '../types/vtt';

interface FogOfWarLayerProps {
  canvas: fabric.Canvas | null;
  fogShapes: FogRevealShape[];
  enabled: boolean;
  fogMode?: FogMode;
  role: UserRole;
  myPeerId?: string;
  dmFogOpacity: number; // 0.1 to 0.8
  width: number;
  height: number;
  mapWidth: number;
  mapHeight: number;
  gridSize?: number;
  activeFogTool?: 'fog-reveal' | 'fog-hide' | null;
  brushRadius?: number;
  previewPoint?: { x: number; y: number } | null;
  viewingPlayerId?: string; // 'all' or specific peerId
  dmViewMode?: 'master' | 'player-preview';
  assignedTokens?: VttToken[];
}

export const FogOfWarLayer: React.FC<FogOfWarLayerProps> = ({
  canvas,
  fogShapes,
  enabled,
  fogMode = 'individual',
  role,
  myPeerId,
  dmFogOpacity,
  width,
  height,
  mapWidth,
  mapHeight,
  gridSize = 60,
  previewPoint,
  brushRadius = 80,
  activeFogTool,
  viewingPlayerId = 'all',
  dmViewMode = 'master',
  assignedTokens = [],
}) => {
  const fogCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep a ref of all incoming props for the 60fps render loop
  const propsRef = useRef({
    canvas,
    fogShapes,
    enabled,
    fogMode,
    role,
    myPeerId,
    dmFogOpacity,
    width,
    height,
    mapWidth,
    mapHeight,
    gridSize,
    previewPoint,
    brushRadius,
    activeFogTool,
    viewingPlayerId,
    dmViewMode,
    assignedTokens,
  });

  propsRef.current = {
    canvas,
    fogShapes,
    enabled,
    fogMode,
    role,
    myPeerId,
    dmFogOpacity,
    width,
    height,
    mapWidth,
    mapHeight,
    gridSize,
    previewPoint,
    brushRadius,
    activeFogTool,
    viewingPlayerId,
    dmViewMode,
    assignedTokens,
  };

  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      const p = propsRef.current;
      const fogCanvas = fogCanvasRef.current;

      if (!fogCanvas || !p.enabled || p.width <= 0 || p.height <= 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const ctx = fogCanvas.getContext('2d');
      if (!ctx) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement('canvas');
      }
      const maskCanvas = maskCanvasRef.current;
      if (maskCanvas.width !== p.width || maskCanvas.height !== p.height) {
        maskCanvas.width = p.width;
        maskCanvas.height = p.height;
      }
      const maskCtx = maskCanvas.getContext('2d');
      if (!maskCtx) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, p.width, p.height);
      maskCtx.clearRect(0, 0, p.width, p.height);

      // Read current canvas viewport transform on every frame (handles zoom & pan with 0 lag)
      const vpt = p.canvas?.viewportTransform || [1, 0, 0, 1, 0, 0];
      const [scaleX, , , scaleY, transX, transY] = vpt;

      const toViewport = (sx: number, sy: number) => ({
        vx: sx * scaleX + transX,
        vy: sy * scaleY + transY,
      });

      const isPlayerPerspective = p.role === 'player' || p.dmViewMode === 'player-preview';

      // Strictly filter shapes belonging to the current perspective
      const visibleShapes = p.fogShapes.filter((shape) => {
        if (p.role === 'player') {
          // Shared fog lets all players see everything revealed across the party
          if (p.fogMode === 'shared') {
            return true;
          }
          // Individual fog: player ONLY sees shapes specifically tagged for them (or explicitly 'all')
          if (p.myPeerId) {
            return shape.targetPeerId === p.myPeerId || shape.targetPeerId === 'all';
          }
          return shape.targetPeerId === 'all';
        }

        // DM View
        if (p.dmViewMode === 'player-preview') {
          if (p.fogMode === 'shared') {
            return true;
          }
          if (p.viewingPlayerId && p.viewingPlayerId !== 'all') {
            return shape.targetPeerId === p.viewingPlayerId || shape.targetPeerId === 'all';
          }
        }
        return true;
      });

      maskCtx.save();

      // 1. Fill entire viewport with fog shroud on offscreen mask at full opacity so hide/reveal never stack alpha
      // Composited at 1.0 for players (pitch black) and dmFogOpacity for DM (semi-transparent)
      maskCtx.fillStyle = '#070a11';
      maskCtx.fillRect(0, 0, p.width, p.height);

      // 2. Apply reveal ('destination-out') and hide ('source-over') shapes in chronological order
      visibleShapes.forEach((shape) => {
        const pos = toViewport(shape.x, shape.y);

        if (shape.mode === 'reveal') {
          maskCtx.save();
          maskCtx.globalCompositeOperation = 'destination-out';
          if (shape.type === 'circle' && shape.radius) {
            const vRadius = Math.max(1, shape.radius * scaleX);
            const grad = maskCtx.createRadialGradient(pos.vx, pos.vy, Math.max(0, vRadius * 0.75), pos.vx, pos.vy, vRadius);
            grad.addColorStop(0, 'rgba(0,0,0,1)');
            grad.addColorStop(0.85, 'rgba(0,0,0,1)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');

            maskCtx.fillStyle = grad;
            maskCtx.beginPath();
            maskCtx.arc(pos.vx, pos.vy, vRadius, 0, Math.PI * 2);
            maskCtx.fill();
          } else if (shape.type === 'rect' && shape.width && shape.height) {
            const vW = shape.width * scaleX;
            const vH = shape.height * scaleY;
            maskCtx.fillStyle = 'rgba(0,0,0,1)';
            maskCtx.fillRect(pos.vx, pos.vy, vW, vH);
          }
          maskCtx.restore();
        } else if (shape.mode === 'hide') {
          maskCtx.save();
          maskCtx.globalCompositeOperation = 'source-over';
          if (shape.type === 'circle' && shape.radius) {
            const vRadius = Math.max(1, shape.radius * scaleX);
            const grad = maskCtx.createRadialGradient(pos.vx, pos.vy, Math.max(0, vRadius * 0.75), pos.vx, pos.vy, vRadius);
            grad.addColorStop(0, 'rgba(7, 10, 17, 1)');
            grad.addColorStop(0.85, 'rgba(7, 10, 17, 1)');
            grad.addColorStop(1, 'rgba(7, 10, 17, 0)');

            maskCtx.fillStyle = grad;
            maskCtx.beginPath();
            maskCtx.arc(pos.vx, pos.vy, vRadius, 0, Math.PI * 2);
            maskCtx.fill();
          } else if (shape.type === 'rect' && shape.width && shape.height) {
            const vW = shape.width * scaleX;
            const vH = shape.height * scaleY;
            maskCtx.fillStyle = '#070a11';
            maskCtx.fillRect(pos.vx, pos.vy, vW, vH);
          }
          maskCtx.restore();
        }
      });

      maskCtx.restore();

      // Composite mask onto visible fog canvas at player (1.0) or DM (dmFogOpacity) alpha
      ctx.save();
      ctx.globalAlpha = isPlayerPerspective ? 1.0 : p.dmFogOpacity;
      ctx.drawImage(maskCanvas, 0, 0);
      ctx.restore();

      // 3. In DM Master view: render subtle colored rings for assigned player tokens' vision perimeter
      if (p.role === 'dm' && p.dmViewMode === 'master') {
        ctx.save();
        p.assignedTokens.forEach((token) => {
          if (!token.assignedPeerId) return;

          const pos = toViewport(token.x, token.y);
          const radiusFeet = token.visionRadius || 60;
          const radiusPx = (radiusFeet / 5) * p.gridSize * scaleX;

          ctx.strokeStyle = token.color || '#38BDF8';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(pos.vx, pos.vy, radiusPx, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = token.color || '#38BDF8';
          ctx.fillText(`${token.assignedPlayerName || token.name} (${radiusFeet}ft vision)`, pos.vx - 30, pos.vy - radiusPx - 4);
        });
        ctx.restore();
      }

      // 4. Render DM Brush Cursor Preview
      if (p.role === 'dm' && p.activeFogTool && p.previewPoint) {
        const pt = toViewport(p.previewPoint.x, p.previewPoint.y);
        const vRadius = p.brushRadius * scaleX;

        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = p.activeFogTool === 'fog-reveal' ? '#38BDF8' : '#EF4444';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.arc(pt.vx, pt.vy, vRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = p.activeFogTool === 'fog-reveal' ? 'rgba(56, 189, 248, 0.15)' : 'rgba(239, 68, 68, 0.15)';
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [canvas, enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={fogCanvasRef}
      width={width}
      height={height}
      className="absolute inset-0 pointer-events-none z-10"
    />
  );
};
