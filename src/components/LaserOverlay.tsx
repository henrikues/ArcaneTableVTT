/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import { LaserData, MapPingData } from '../types/vtt';

interface LaserOverlayProps {
  canvas: fabric.Canvas | null;
  lasers: Map<string, LaserData>;
  pings: MapPingData[];
  width: number;
  height: number;
}

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

export const LaserOverlay: React.FC<LaserOverlayProps> = ({
  canvas,
  lasers,
  pings,
  width,
  height,
}) => {
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  // Store historical trail points per peer
  const trailsRef = useRef<Map<string, TrailPoint[]>>(new Map());

  // Record incoming laser points into trail buffers
  useEffect(() => {
    const now = Date.now();
    lasers.forEach((laser, peerId) => {
      if (!laser.isDown) return;

      let peerTrail = trailsRef.current.get(peerId);
      if (!peerTrail) {
        peerTrail = [];
        trailsRef.current.set(peerId, peerTrail);
      }

      // Add new point
      peerTrail.push({
        x: laser.x,
        y: laser.y,
        time: now,
      });

      // Keep last 40 points
      if (peerTrail.length > 40) {
        peerTrail.shift();
      }
    });
  }, [lasers]);

  useEffect(() => {
    let animationFrameId: number;
    const ctx = overlayRef.current?.getContext('2d');

    const render = () => {
      if (!ctx || !overlayRef.current) return;
      const now = Date.now();

      ctx.clearRect(0, 0, width, height);

      const vpt = canvas?.viewportTransform || [1, 0, 0, 1, 0, 0];
      const [scaleX, , , scaleY, transX, transY] = vpt;

      // Transform scene coord (x, y) to viewport pixel (vx, vy)
      const toViewport = (sx: number, sy: number) => ({
        vx: sx * scaleX + transX,
        vy: sy * scaleY + transY,
      });

      // 1. Draw Laser Trails
      trailsRef.current.forEach((trail, peerId) => {
        // Filter out points older than 1200ms
        const activePoints = trail.filter((pt) => now - pt.time < 1200);
        trailsRef.current.set(peerId, activePoints);

        if (activePoints.length < 2) return;

        const laserInfo = lasers.get(peerId);
        const color = laserInfo?.color || '#38BDF8';
        const playerName = laserInfo?.playerName || 'Player';

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Draw segmented decaying trail
        for (let i = 1; i < activePoints.length; i++) {
          const p1 = toViewport(activePoints[i - 1].x, activePoints[i - 1].y);
          const p2 = toViewport(activePoints[i].x, activePoints[i].y);

          const ageRatio = (now - activePoints[i].time) / 1200; // 0 (new) to 1 (old)
          const alpha = Math.max(0, 1 - ageRatio);
          const lineWidth = Math.max(2, (1 - ageRatio) * 7);

          // Glow shadow
          ctx.shadowColor = color;
          ctx.shadowBlur = 12 * (1 - ageRatio);

          ctx.beginPath();
          ctx.strokeStyle = color;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = lineWidth;
          ctx.moveTo(p1.vx, p1.vy);
          ctx.lineTo(p2.vx, p2.vy);
          ctx.stroke();
        }

        // Draw glowing head pointer
        const head = activePoints[activePoints.length - 1];
        const headV = toViewport(head.x, head.y);

        ctx.beginPath();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        ctx.arc(headV.vx, headV.vy, 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw Player Name Tag
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        const tagText = `${playerName}`;
        const metrics = ctx.measureText(tagText);
        const tagW = metrics.width + 12;
        const tagH = 20;
        const tagX = headV.vx + 12;
        const tagY = headV.vy - 24;

        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(11, 15, 25, 0.85)';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(tagX, tagY, tagW, tagH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.fillText(tagText, tagX + 6, tagY + 14);

        ctx.restore();
      });

      // 2. Draw Tactical Map Pings
      pings.forEach((ping) => {
        const elapsed = now - ping.timestamp;
        if (elapsed > 3500) return; // Expire after 3.5s

        const progress = elapsed / 3500;
        const alpha = Math.max(0, 1 - progress);
        const pos = toViewport(ping.x, ping.y);

        ctx.save();
        ctx.shadowColor = ping.color;
        ctx.shadowBlur = 15;

        // Expanding concentric rings
        const maxRadius = 70;
        const currentRadius = 10 + progress * maxRadius;

        ctx.beginPath();
        ctx.strokeStyle = ping.color;
        ctx.lineWidth = Math.max(1.5, 3 * (1 - progress));
        ctx.globalAlpha = alpha;
        ctx.arc(pos.vx, pos.vy, currentRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary ring
        const secRadius = Math.max(0, currentRadius - 20);
        if (secRadius > 0) {
          ctx.beginPath();
          ctx.strokeStyle = ping.color;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = alpha * 0.7;
          ctx.arc(pos.vx, pos.vy, secRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Center beacon dot
        ctx.beginPath();
        ctx.fillStyle = ping.color;
        ctx.globalAlpha = alpha;
        ctx.arc(pos.vx, pos.vy, 5, 0, Math.PI * 2);
        ctx.fill();

        // Crosshairs
        ctx.beginPath();
        ctx.strokeStyle = ping.color;
        ctx.lineWidth = 1;
        ctx.moveTo(pos.vx - 14, pos.vy);
        ctx.lineTo(pos.vx + 14, pos.vy);
        ctx.moveTo(pos.vx, pos.vy - 14);
        ctx.lineTo(pos.vx, pos.vy + 14);
        ctx.stroke();

        // Floating Ping Attribution Label
        ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
        const label = `${ping.playerName} pinged here`;
        const lMetrics = ctx.measureText(label);
        const lWidth = lMetrics.width + 16;
        const lHeight = 22;
        const lx = pos.vx - lWidth / 2;
        const ly = pos.vy + currentRadius + 8;

        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = ping.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(lx, ly, lWidth, lHeight, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(label, lx + 8, ly + 15);

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [canvas, lasers, pings, width, height]);

  return (
    <canvas
      ref={overlayRef}
      width={width}
      height={height}
      className="absolute inset-0 pointer-events-none z-20"
    />
  );
};
