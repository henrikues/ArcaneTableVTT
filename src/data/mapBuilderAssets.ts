/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuiltInPropType, TerrainType } from '../types/vtt';

function svgToDataUri(svgString: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgString.trim())}`;
}

export interface TerrainOption {
  type: TerrainType;
  label: string;
  accentColor: string;
  tileUrl: string;
}

export interface BuiltInPropOption {
  propType: BuiltInPropType;
  name: string;
  defaultWidthSquares: number;
  defaultHeightSquares: number;
  imageUrl: string;
}

export const TERRAIN_OPTIONS: TerrainOption[] = [
  {
    type: 'water',
    label: 'Water',
    accentColor: '#0284C7',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="waterBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#075985" />
            <stop offset="50%" stop-color="#0369A1" />
            <stop offset="100%" stop-color="#0C4A6E" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#waterBg)" />
        <path d="M0 24 Q 20 14 40 24 T 80 24 T 120 24" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-opacity="0.45" />
        <path d="M-10 56 Q 15 44 40 56 T 90 56 T 130 56" fill="none" stroke="#7DD3FC" stroke-width="2" stroke-opacity="0.35" />
        <path d="M0 90 Q 25 80 50 90 T 100 90 T 120 90" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-opacity="0.4" />
        <circle cx="28" cy="38" r="2.5" fill="#BAE6FD" fill-opacity="0.45" />
        <circle cx="92" cy="72" r="2" fill="#BAE6FD" fill-opacity="0.4" />
        <circle cx="64" cy="106" r="1.8" fill="#E0F2FE" fill-opacity="0.35" />
      </svg>
    `),
  },
  {
    type: 'dirt',
    label: 'Dirt',
    accentColor: '#78513A',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#5C4033" />
        <rect x="6" y="10" width="28" height="20" rx="8" fill="#4E3529" fill-opacity="0.5" />
        <rect x="74" y="64" width="32" height="22" rx="9" fill="#6D4C3D" fill-opacity="0.45" />
        <circle cx="24" cy="24" r="3" fill="#3E2723" fill-opacity="0.7" />
        <circle cx="46" cy="14" r="2" fill="#8D6E63" fill-opacity="0.55" />
        <circle cx="88" cy="28" r="3.5" fill="#3E2723" fill-opacity="0.65" />
        <circle cx="104" cy="48" r="2" fill="#8D6E63" fill-opacity="0.5" />
        <circle cx="22" cy="78" r="3.5" fill="#4A3024" fill-opacity="0.75" />
        <circle cx="56" cy="54" r="2.5" fill="#795548" fill-opacity="0.6" />
        <circle cx="42" cy="96" r="3" fill="#3E2723" fill-opacity="0.65" />
        <circle cx="96" cy="102" r="2.5" fill="#8D6E63" fill-opacity="0.45" />
        <circle cx="72" cy="86" r="1.8" fill="#3E2723" fill-opacity="0.6" />
      </svg>
    `),
  },
  {
    type: 'cement',
    label: 'Cement',
    accentColor: '#64748B',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#64748B" />
        <rect x="2" y="2" width="116" height="116" fill="none" stroke="#475569" stroke-width="3" />
        <rect x="4" y="4" width="112" height="112" fill="none" stroke="#94A3B8" stroke-width="1" stroke-opacity="0.4" />
        <path d="M 18 22 L 34 36 L 44 33" fill="none" stroke="#334155" stroke-width="1.5" stroke-opacity="0.65" />
        <path d="M 88 78 L 76 92 L 82 104" fill="none" stroke="#334155" stroke-width="1.4" stroke-opacity="0.55" />
        <circle cx="28" cy="84" r="1.5" fill="#475569" />
        <circle cx="62" cy="24" r="1.8" fill="#94A3B8" fill-opacity="0.6" />
        <circle cx="94" cy="40" r="1.4" fill="#475569" />
        <circle cx="54" cy="68" r="1.6" fill="#334155" fill-opacity="0.5" />
      </svg>
    `),
  },
  {
    type: 'wood',
    label: 'Wooden Floor',
    accentColor: '#92400E',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#78350F" />
        <rect x="0" y="0" width="120" height="30" fill="#854D0E" fill-opacity="0.35" />
        <rect x="0" y="60" width="120" height="30" fill="#92400E" fill-opacity="0.4" />
        <line x1="0" y1="30" x2="120" y2="30" stroke="#451A03" stroke-width="2" />
        <line x1="0" y1="60" x2="120" y2="60" stroke="#451A03" stroke-width="2" />
        <line x1="0" y1="90" x2="120" y2="90" stroke="#451A03" stroke-width="2" />
        <line x1="0" y1="120" x2="120" y2="120" stroke="#451A03" stroke-width="2" />
        <line x1="48" y1="0" x2="48" y2="30" stroke="#451A03" stroke-width="2" />
        <line x1="92" y1="30" x2="92" y2="60" stroke="#451A03" stroke-width="2" />
        <line x1="28" y1="60" x2="28" y2="90" stroke="#451A03" stroke-width="2" />
        <line x1="76" y1="90" x2="76" y2="120" stroke="#451A03" stroke-width="2" />
        <path d="M 8 15 Q 24 12 40 16" fill="none" stroke="#B45309" stroke-width="1" stroke-opacity="0.45" />
        <path d="M 14 45 Q 48 49 80 44" fill="none" stroke="#B45309" stroke-width="1" stroke-opacity="0.45" />
        <path d="M 42 75 Q 76 71 108 76" fill="none" stroke="#B45309" stroke-width="1" stroke-opacity="0.45" />
        <path d="M 12 105 Q 38 109 66 104" fill="none" stroke="#B45309" stroke-width="1" stroke-opacity="0.45" />
        <circle cx="43" cy="8" r="1.3" fill="#290F02" />
        <circle cx="43" cy="22" r="1.3" fill="#290F02" />
        <circle cx="87" cy="38" r="1.3" fill="#290F02" />
        <circle cx="87" cy="52" r="1.3" fill="#290F02" />
        <circle cx="33" cy="68" r="1.3" fill="#290F02" />
        <circle cx="33" cy="82" r="1.3" fill="#290F02" />
      </svg>
    `),
  },
  {
    type: 'carpet',
    label: 'Carpet',
    accentColor: '#991B1B',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#7F1D1D" />
        <rect x="4" y="4" width="112" height="112" fill="none" stroke="#D97706" stroke-width="2" stroke-opacity="0.65" />
        <rect x="10" y="10" width="100" height="100" fill="#991B1B" stroke="#F59E0B" stroke-width="1" stroke-opacity="0.4" />
        <polygon points="60,22 98,60 60,98 22,60" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.45" />
        <polygon points="60,36 84,60 60,84 36,60" fill="#B91C1C" stroke="#FBBF24" stroke-width="1" stroke-opacity="0.4" />
        <circle cx="60" cy="60" r="6" fill="#D97706" fill-opacity="0.55" />
      </svg>
    `),
  },
  {
    type: 'grass',
    label: 'Grass',
    accentColor: '#16A34A',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#166534" />
        <circle cx="32" cy="34" r="16" fill="#15803D" fill-opacity="0.45" />
        <circle cx="88" cy="84" r="18" fill="#14532D" fill-opacity="0.45" />
        <path d="M 20 26 L 17 16 M 22 26 L 23 14 M 24 26 L 28 18" stroke="#4ADE80" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6" />
        <path d="M 76 34 L 73 24 M 78 34 L 79 22 M 80 34 L 85 26" stroke="#22C55E" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.65" />
        <path d="M 46 86 L 43 76 M 48 86 L 49 74 M 50 86 L 55 78" stroke="#4ADE80" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.55" />
        <path d="M 94 98 L 91 88 M 96 98 L 97 86 M 98 98 L 103 90" stroke="#22C55E" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6" />
        <circle cx="36" cy="58" r="2" fill="#FDE047" fill-opacity="0.6" />
        <circle cx="96" cy="48" r="1.8" fill="#BBF7D0" fill-opacity="0.6" />
      </svg>
    `),
  },
  {
    type: 'sand',
    label: 'Sand',
    accentColor: '#D97706',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#C29B61" />
        <path d="M 0 28 Q 30 18 60 28 T 120 28" fill="none" stroke="#D6B47C" stroke-width="3" stroke-opacity="0.65" />
        <path d="M 0 66 Q 30 56 60 66 T 120 66" fill="none" stroke="#A67E44" stroke-width="2.5" stroke-opacity="0.45" />
        <path d="M 0 100 Q 30 90 60 100 T 120 100" fill="none" stroke="#D6B47C" stroke-width="3" stroke-opacity="0.6" />
        <circle cx="24" cy="44" r="1.4" fill="#926A33" fill-opacity="0.6" />
        <circle cx="72" cy="20" r="1.3" fill="#FDE68A" fill-opacity="0.5" />
        <circle cx="92" cy="82" r="1.5" fill="#926A33" fill-opacity="0.55" />
        <circle cx="44" cy="88" r="1.2" fill="#FDE68A" fill-opacity="0.5" />
      </svg>
    `),
  },
  {
    type: 'coarse-sand',
    label: 'Coarse Sand',
    accentColor: '#B45309',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#A17A43" />
        <rect x="8" y="14" width="24" height="16" rx="6" fill="#8C6632" fill-opacity="0.5" />
        <rect x="68" y="70" width="30" height="20" rx="8" fill="#B58B50" fill-opacity="0.45" />
        <circle cx="18" cy="22" r="3.2" fill="#6E4E23" />
        <circle cx="38" cy="14" r="2.2" fill="#D4AF7A" />
        <circle cx="56" cy="34" r="3.8" fill="#573B18" />
        <circle cx="88" cy="22" r="2.8" fill="#785326" />
        <circle cx="104" cy="44" r="2.4" fill="#E3C18D" fill-opacity="0.7" />
        <circle cx="26" cy="62" r="3.6" fill="#573B18" />
        <circle cx="64" cy="58" r="2.5" fill="#785326" />
        <circle cx="94" cy="88" r="3.4" fill="#6E4E23" />
        <circle cx="42" cy="94" r="3" fill="#D4AF7A" fill-opacity="0.75" />
        <circle cx="16" cy="102" r="2.2" fill="#785326" />
        <circle cx="74" cy="106" r="2.8" fill="#573B18" />
        <circle cx="48" cy="74" r="1.8" fill="#E3C18D" fill-opacity="0.6" />
      </svg>
    `),
  },
  {
    type: 'dark-wood',
    label: 'Dark Wood',
    accentColor: '#451A03',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#2A1508" />
        <rect x="0" y="0" width="120" height="30" fill="#361C0C" fill-opacity="0.6" />
        <rect x="0" y="60" width="120" height="30" fill="#3B1F0E" fill-opacity="0.55" />
        <line x1="0" y1="30" x2="120" y2="30" stroke="#120702" stroke-width="2.2" />
        <line x1="0" y1="60" x2="120" y2="60" stroke="#120702" stroke-width="2.2" />
        <line x1="0" y1="90" x2="120" y2="90" stroke="#120702" stroke-width="2.2" />
        <line x1="0" y1="120" x2="120" y2="120" stroke="#120702" stroke-width="2.2" />
        <line x1="52" y1="0" x2="52" y2="30" stroke="#120702" stroke-width="2.2" />
        <line x1="94" y1="30" x2="94" y2="60" stroke="#120702" stroke-width="2.2" />
        <line x1="26" y1="60" x2="26" y2="90" stroke="#120702" stroke-width="2.2" />
        <line x1="78" y1="90" x2="78" y2="120" stroke="#120702" stroke-width="2.2" />
        <path d="M 8 15 Q 24 12 44 16" fill="none" stroke="#5C3118" stroke-width="1.1" stroke-opacity="0.55" />
        <path d="M 16 45 Q 48 49 82 44" fill="none" stroke="#5C3118" stroke-width="1.1" stroke-opacity="0.55" />
        <path d="M 38 75 Q 72 71 108 76" fill="none" stroke="#5C3118" stroke-width="1.1" stroke-opacity="0.55" />
        <path d="M 10 105 Q 38 109 68 104" fill="none" stroke="#5C3118" stroke-width="1.1" stroke-opacity="0.55" />
      </svg>
    `),
  },
  {
    type: 'lava',
    label: 'Lava',
    accentColor: '#EA580C',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#7C2D12" />
        <path d="M 0 32 Q 32 18 62 34 T 120 26" fill="none" stroke="#F97316" stroke-width="12" stroke-opacity="0.7" />
        <path d="M 0 32 Q 32 18 62 34 T 120 26" fill="none" stroke="#FACC15" stroke-width="4" stroke-opacity="0.85" />
        <path d="M 16 120 Q 44 78 72 90 T 112 46" fill="none" stroke="#EA580C" stroke-width="10" stroke-opacity="0.75" />
        <path d="M 16 120 Q 44 78 72 90 T 112 46" fill="none" stroke="#FDE047" stroke-width="3.2" stroke-opacity="0.9" />
        <polygon points="10,6 42,10 34,26 8,22" fill="#29120A" fill-opacity="0.82" />
        <polygon points="74,52 108,58 100,82 68,74" fill="#29120A" fill-opacity="0.85" />
        <polygon points="12,56 44,54 38,84 14,80" fill="#3B150A" fill-opacity="0.8" />
        <circle cx="58" cy="33" r="3.5" fill="#FEF08A" />
        <circle cx="88" cy="96" r="2.8" fill="#FDBA74" />
      </svg>
    `),
  },
  {
    type: 'black-rock',
    label: 'Black Rock',
    accentColor: '#334155',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#18181B" />
        <polygon points="6,8 52,4 46,44 10,48" fill="#27272A" stroke="#09090B" stroke-width="2" />
        <polygon points="58,6 114,10 108,54 54,48" fill="#1F242D" stroke="#09090B" stroke-width="2" />
        <polygon points="8,56 64,52 58,112 12,108" fill="#1F242D" stroke="#09090B" stroke-width="2" />
        <polygon points="70,60 112,58 114,112 66,110" fill="#27272A" stroke="#09090B" stroke-width="2" />
        <path d="M 14 14 L 44 12" stroke="#52525B" stroke-width="1.2" stroke-opacity="0.6" />
        <path d="M 64 14 L 106 18" stroke="#475569" stroke-width="1.2" stroke-opacity="0.55" />
        <path d="M 16 64 L 54 60" stroke="#475569" stroke-width="1.2" stroke-opacity="0.5" />
      </svg>
    `),
  },
  {
    type: 'ice',
    label: 'Ice',
    accentColor: '#38BDF8',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="iceBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#BAE6FD" />
            <stop offset="55%" stop-color="#7DD3FC" />
            <stop offset="100%" stop-color="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#iceBg)" />
        <polygon points="10,12 52,22 28,58" fill="#E0F2FE" fill-opacity="0.45" />
        <polygon points="72,62 110,48 98,104" fill="#E0F2FE" fill-opacity="0.35" />
        <path d="M 12 24 L 46 38 L 62 28 L 96 42" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-opacity="0.75" />
        <path d="M 28 84 L 58 72 L 82 96" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.65" />
        <path d="M 60 28 L 54 64" fill="none" stroke="#0284C7" stroke-width="1.2" stroke-opacity="0.35" />
        <circle cx="34" cy="30" r="2" fill="#FFFFFF" fill-opacity="0.85" />
        <circle cx="92" cy="78" r="1.8" fill="#FFFFFF" fill-opacity="0.8" />
      </svg>
    `),
  },
  {
    type: 'hole',
    label: 'Hole (Pit)',
    accentColor: '#000000',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#000000" />
      </svg>
    `),
  },
  {
    type: 'cobblestone',
    label: 'Cobblestone',
    accentColor: '#475569',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#1E293B" />
        <rect x="4" y="4" width="34" height="24" rx="5" fill="#475569" />
        <rect x="42" y="4" width="36" height="24" rx="5" fill="#64748B" />
        <rect x="82" y="4" width="34" height="24" rx="5" fill="#475569" />
        <rect x="4" y="32" width="22" height="26" rx="5" fill="#64748B" />
        <rect x="30" y="32" width="42" height="26" rx="5" fill="#475569" />
        <rect x="76" y="32" width="40" height="26" rx="5" fill="#334155" />
        <rect x="4" y="62" width="40" height="26" rx="5" fill="#334155" />
        <rect x="48" y="62" width="36" height="26" rx="5" fill="#64748B" />
        <rect x="88" y="62" width="28" height="26" rx="5" fill="#475569" />
        <rect x="4" y="92" width="30" height="24" rx="5" fill="#64748B" />
        <rect x="38" y="92" width="44" height="24" rx="5" fill="#475569" />
        <rect x="86" y="92" width="30" height="24" rx="5" fill="#334155" />
      </svg>
    `),
  },
  {
    type: 'snow',
    label: 'Snow',
    accentColor: '#E2E8F0',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#F1F5F9" />
        <path d="M 0 36 Q 35 24 70 38 T 120 32" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-opacity="0.65" />
        <path d="M 0 84 Q 30 96 68 82 T 120 88" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-opacity="0.6" />
        <circle cx="28" cy="24" r="10" fill="#FFFFFF" fill-opacity="0.7" />
        <circle cx="88" cy="64" r="14" fill="#FFFFFF" fill-opacity="0.65" />
        <circle cx="48" cy="102" r="2" fill="#94A3B8" fill-opacity="0.45" />
        <circle cx="96" cy="22" r="1.8" fill="#FFFFFF" />
      </svg>
    `),
  },
  {
    type: 'mud',
    label: 'Mud / Swamp',
    accentColor: '#453223',
    tileUrl: svgToDataUri(`
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#3F2E21" />
        <ellipse cx="42" cy="40" rx="24" ry="15" fill="#291E15" fill-opacity="0.75" />
        <ellipse cx="86" cy="84" rx="22" ry="16" fill="#231911" fill-opacity="0.8" />
        <ellipse cx="86" cy="82" rx="14" ry="8" fill="#4D3E30" fill-opacity="0.45" />
        <circle cx="38" cy="38" r="2.2" fill="#6B5340" fill-opacity="0.6" />
        <circle cx="82" cy="82" r="2.5" fill="#6B5340" fill-opacity="0.55" />
        <circle cx="22" cy="86" r="3" fill="#2D2016" />
        <circle cx="96" cy="26" r="2.8" fill="#2D2016" />
      </svg>
    `),
  },
];

export const TERRAIN_TILE_MAP: Record<TerrainType, TerrainOption> = TERRAIN_OPTIONS.reduce(
  (acc, item) => {
    acc[item.type] = item;
    return acc;
  },
  {} as Record<TerrainType, TerrainOption>
);

export const BUILTIN_PROPS: BuiltInPropOption[] = [
  {
    propType: 'tree',
    name: 'Tree',
    defaultWidthSquares: 2,
    defaultHeightSquares: 2,
    imageUrl: svgToDataUri(`
      <svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="96" cy="98" rx="74" ry="72" fill="#000000" fill-opacity="0.35" />
        <circle cx="90" cy="90" r="68" fill="#14532D" stroke="#052E16" stroke-width="4" />
        <circle cx="62" cy="68" r="34" fill="#166534" />
        <circle cx="116" cy="70" r="32" fill="#15803D" />
        <circle cx="76" cy="116" r="34" fill="#15803D" />
        <circle cx="112" cy="112" r="28" fill="#166534" />
        <circle cx="88" cy="86" r="28" fill="#22C55E" fill-opacity="0.45" />
        <circle cx="74" cy="74" r="12" fill="#4ADE80" fill-opacity="0.35" />
      </svg>
    `),
  },
  {
    propType: 'bench',
    name: 'Bench',
    defaultWidthSquares: 2,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="24" width="136" height="40" rx="6" fill="#000000" fill-opacity="0.3" />
        <rect x="10" y="18" width="140" height="40" rx="5" fill="#78350F" stroke="#451A03" stroke-width="3" />
        <line x1="12" y1="31" x2="148" y2="31" stroke="#451A03" stroke-width="2" />
        <line x1="12" y1="45" x2="148" y2="45" stroke="#451A03" stroke-width="2" />
        <rect x="22" y="16" width="10" height="44" rx="2" fill="#334155" stroke="#0F172A" stroke-width="1.5" />
        <rect x="128" y="16" width="10" height="44" rx="2" fill="#334155" stroke="#0F172A" stroke-width="1.5" />
        <rect x="14" y="20" width="132" height="5" rx="2" fill="#B45309" fill-opacity="0.4" />
      </svg>
    `),
  },
  {
    propType: 'counter',
    name: 'Counter Top',
    defaultWidthSquares: 2,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="14" width="148" height="58" rx="4" fill="#000000" fill-opacity="0.32" />
        <rect x="4" y="8" width="152" height="60" rx="4" fill="#5C2D14" stroke="#2D1206" stroke-width="3" />
        <rect x="10" y="14" width="140" height="48" rx="2" fill="#92400E" />
        <rect x="12" y="16" width="136" height="10" fill="#B45309" fill-opacity="0.45" />
        <line x1="12" y1="38" x2="148" y2="38" stroke="#78350F" stroke-width="1.5" />
        <circle cx="122" cy="36" r="8" fill="#D97706" stroke="#451A03" stroke-width="2" />
        <circle cx="122" cy="36" r="5" fill="#FDE68A" fill-opacity="0.8" />
        <rect x="28" y="28" width="24" height="18" rx="2" fill="#FEF3C7" stroke="#78350F" stroke-width="1.5" />
        <line x1="32" y1="34" x2="48" y2="34" stroke="#92400E" stroke-width="1.5" />
        <line x1="32" y1="39" x2="45" y2="39" stroke="#92400E" stroke-width="1.5" />
      </svg>
    `),
  },
  {
    propType: 'bookshelf',
    name: 'Bookshelf',
    defaultWidthSquares: 2,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="16" width="144" height="54" rx="4" fill="#000000" fill-opacity="0.35" />
        <rect x="6" y="10" width="148" height="56" rx="4" fill="#451A03" stroke="#1E0B02" stroke-width="3" />
        <rect x="12" y="16" width="136" height="44" fill="#78350F" />
        <rect x="16" y="19" width="12" height="38" rx="1" fill="#B91C1C" stroke="#450A0A" stroke-width="1" />
        <rect x="29" y="21" width="10" height="34" rx="1" fill="#1D4ED8" stroke="#172554" stroke-width="1" />
        <rect x="40" y="18" width="14" height="40" rx="1" fill="#15803D" stroke="#052E16" stroke-width="1" />
        <rect x="55" y="22" x2="66" width="11" height="33" rx="1" fill="#A16207" stroke="#422006" stroke-width="1" />
        <rect x="67" y="19" width="13" height="38" rx="1" fill="#7E22CE" stroke="#3B0764" stroke-width="1" />
        <rect x="82" y="20" width="11" height="36" rx="1" fill="#DC2626" stroke="#450A0A" stroke-width="1" />
        <rect x="95" y="18" width="13" height="40" rx="1" fill="#0F766E" stroke="#042F2E" stroke-width="1" />
        <rect x="110" y="22" width="12" height="33" rx="1" fill="#D97706" stroke="#451A03" stroke-width="1" />
        <rect x="124" y="19" width="18" height="38" rx="2" fill="#FEF3C7" stroke="#92400E" stroke-width="1.5" />
        <rect x="6" y="10" width="148" height="10" rx="2" fill="#5C2D14" stroke="#1E0B02" stroke-width="2" />
      </svg>
    `),
  },
  {
    propType: 'chest',
    name: 'Chest',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="24" width="72" height="58" rx="6" fill="#000000" fill-opacity="0.35" />
        <rect x="12" y="18" width="76" height="60" rx="6" fill="#78350F" stroke="#2D1206" stroke-width="3.5" />
        <line x1="14" y1="36" x2="86" y2="36" stroke="#451A03" stroke-width="2" />
        <line x1="14" y1="58" x2="86" y2="58" stroke="#451A03" stroke-width="2" />
        <rect x="24" y="18" width="8" height="60" fill="#CA8A04" stroke="#422006" stroke-width="1.5" />
        <rect x="68" y="18" width="8" height="60" fill="#CA8A04" stroke="#422006" stroke-width="1.5" />
        <rect x="43" y="42" width="14" height="16" rx="2" fill="#FACC15" stroke="#422006" stroke-width="2" />
        <circle cx="50" cy="50" r="2.2" fill="#290F02" />
      </svg>
    `),
  },
  {
    propType: 'wardrobe',
    name: 'Wardrobe',
    defaultWidthSquares: 2,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="16" width="140" height="54" rx="4" fill="#000000" fill-opacity="0.35" />
        <rect x="8" y="10" width="144" height="56" rx="4" fill="#451A03" stroke="#1E0B02" stroke-width="3.5" />
        <rect x="16" y="18" width="60" height="40" rx="2" fill="#78350F" stroke="#290F02" stroke-width="2" />
        <rect x="84" y="18" width="60" height="40" rx="2" fill="#78350F" stroke="#290F02" stroke-width="2" />
        <line x1="80" y1="12" x2="80" y2="64" stroke="#1E0B02" stroke-width="3" />
        <circle cx="72" cy="54" r="3" fill="#FBBF24" stroke="#451A03" stroke-width="1" />
        <circle cx="88" cy="54" r="3" fill="#FBBF24" stroke="#451A03" stroke-width="1" />
        <rect x="12" y="12" width="136" height="5" fill="#92400E" fill-opacity="0.5" />
      </svg>
    `),
  },
  {
    propType: 'table',
    name: 'Table',
    defaultWidthSquares: 2,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="138" height="58" rx="6" fill="#000000" fill-opacity="0.35" />
        <rect x="8" y="8" width="144" height="60" rx="5" fill="#78350F" stroke="#2D1206" stroke-width="3.5" />
        <rect x="14" y="14" width="132" height="48" rx="3" fill="#92400E" />
        <line x1="14" y1="30" x2="146" y2="30" stroke="#5C2D14" stroke-width="1.6" />
        <line x1="14" y1="46" x2="146" y2="46" stroke="#5C2D14" stroke-width="1.6" />
        <circle cx="42" cy="36" r="7" fill="#D97706" stroke="#451A03" stroke-width="1.8" />
        <circle cx="42" cy="36" r="4.2" fill="#FEF3C7" fill-opacity="0.8" />
        <circle cx="116" cy="40" r="8" fill="#E2E8F0" stroke="#475569" stroke-width="1.8" />
      </svg>
    `),
  },
  {
    propType: 'door',
    name: 'Door',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="34" width="88" height="32" rx="3" fill="#000000" fill-opacity="0.35" />
        <rect x="4" y="32" width="12" height="36" rx="2" fill="#334155" stroke="#0F172A" stroke-width="2" />
        <rect x="84" y="32" width="12" height="36" rx="2" fill="#334155" stroke="#0F172A" stroke-width="2" />
        <rect x="14" y="38" width="72" height="22" rx="2" fill="#78350F" stroke="#2D1206" stroke-width="2.5" />
        <rect x="18" y="42" width="16" height="14" fill="#475569" stroke="#1E293B" stroke-width="1" />
        <circle cx="76" cy="49" r="4" fill="#FACC15" stroke="#422006" stroke-width="1.5" />
        <line x1="36" y1="49" x2="68" y2="49" stroke="#451A03" stroke-width="1.5" />
      </svg>
    `),
  },
  {
    propType: 'trash-bin',
    name: 'Trash Bin',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="53" cy="54" r="28" fill="#000000" fill-opacity="0.35" />
        <circle cx="50" cy="50" r="27" fill="#475569" stroke="#1E293B" stroke-width="3.5" />
        <circle cx="50" cy="50" r="21" fill="#0F172A" />
        <polygon points="38,44 50,38 54,48 42,52" fill="#94A3B8" />
        <polygon points="54,50 64,46 62,58 50,58" fill="#64748B" />
        <circle cx="44" cy="58" r="5" fill="#78350F" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-opacity="0.5" />
      </svg>
    `),
  },
  {
    propType: 'barrel',
    name: 'Barrel',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="54" cy="54" r="30" fill="#000000" fill-opacity="0.35" />
        <circle cx="50" cy="50" r="29" fill="#334155" stroke="#0F172A" stroke-width="3" />
        <circle cx="50" cy="50" r="24" fill="#92400E" stroke="#451A03" stroke-width="2" />
        <line x1="32" y1="36" x2="68" y2="36" stroke="#451A03" stroke-width="2" />
        <line x1="27" y1="50" x2="73" y2="50" stroke="#451A03" stroke-width="2" />
        <line x1="32" y1="64" x2="68" y2="64" stroke="#451A03" stroke-width="2" />
        <circle cx="60" cy="40" r="3.5" fill="#290F02" />
      </svg>
    `),
  },
  {
    propType: 'crate',
    name: 'Crate',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="19" y="21" width="66" height="66" rx="4" fill="#000000" fill-opacity="0.35" />
        <rect x="15" y="15" width="70" height="70" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3.5" />
        <rect x="23" y="23" width="54" height="54" fill="#B45309" stroke="#451A03" stroke-width="2.5" />
        <line x1="23" y1="23" x2="77" y2="77" stroke="#78350F" stroke-width="7" />
        <line x1="23" y1="23" x2="77" y2="77" stroke="#451A03" stroke-width="1.5" />
      </svg>
    `),
  },
  {
    propType: 'boulder',
    name: 'Boulder',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="24,26 58,18 82,36 78,74 44,86 18,64" fill="#000000" fill-opacity="0.35" />
        <polygon points="20,22 54,14 78,32 74,70 40,82 14,60" fill="#475569" stroke="#1E293B" stroke-width="3.5" />
        <polygon points="24,24 52,18 62,42 36,52 18,44" fill="#64748B" />
        <polygon points="52,18 74,32 62,42" fill="#94A3B8" fill-opacity="0.65" />
        <path d="M 38 52 L 56 68" stroke="#1E293B" stroke-width="2" />
      </svg>
    `),
  },
  {
    propType: 'campfire',
    name: 'Campfire',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="34" fill="#F97316" fill-opacity="0.18" />
        <circle cx="32" cy="24" r="6" fill="#64748B" stroke="#1E293B" stroke-width="2" />
        <circle cx="54" cy="20" r="7" fill="#475569" stroke="#1E293B" stroke-width="2" />
        <circle cx="74" cy="34" r="6" fill="#64748B" stroke="#1E293B" stroke-width="2" />
        <circle cx="76" cy="58" r="7" fill="#475569" stroke="#1E293B" stroke-width="2" />
        <circle cx="62" cy="76" r="6" fill="#64748B" stroke="#1E293B" stroke-width="2" />
        <circle cx="38" cy="76" r="7" fill="#475569" stroke="#1E293B" stroke-width="2" />
        <circle cx="22" cy="56" r="6" fill="#64748B" stroke="#1E293B" stroke-width="2" />
        <rect x="24" y="45" width="52" height="10" rx="3" transform="rotate(35 50 50)" fill="#5C2D14" stroke="#2D1206" stroke-width="1.5" />
        <rect x="24" y="45" width="52" height="10" rx="3" transform="rotate(-35 50 50)" fill="#78350F" stroke="#2D1206" stroke-width="1.5" />
        <circle cx="50" cy="50" r="15" fill="#EA580C" />
        <circle cx="50" cy="49" r="10" fill="#F97316" />
        <circle cx="50" cy="48" r="5" fill="#FDE047" />
      </svg>
    `),
  },
  {
    propType: 'bed',
    name: 'Bed',
    defaultWidthSquares: 1,
    defaultHeightSquares: 2,
    imageUrl: svgToDataUri(`
      <svg width="80" height="160" viewBox="0 0 80 160" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="12" width="60" height="142" rx="5" fill="#000000" fill-opacity="0.35" />
        <rect x="8" y="8" width="64" height="144" rx="5" fill="#451A03" stroke="#1E0B02" stroke-width="3" />
        <rect x="14" y="16" width="52" height="128" rx="3" fill="#E2E8F0" />
        <rect x="18" y="20" width="44" height="24" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2" />
        <rect x="14" y="52" width="52" height="92" rx="2" fill="#991B1B" stroke="#450A0A" stroke-width="2" />
        <rect x="14" y="52" width="52" height="14" fill="#B91C1C" />
        <rect x="8" y="8" width="64" height="10" rx="2" fill="#5C2D14" stroke="#1E0B02" stroke-width="2" />
      </svg>
    `),
  },
  {
    propType: 'pillar',
    name: 'Stone Pillar',
    defaultWidthSquares: 1,
    defaultHeightSquares: 1,
    imageUrl: svgToDataUri(`
      <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="18" width="68" height="68" rx="4" fill="#000000" fill-opacity="0.35" />
        <rect x="14" y="14" width="72" height="72" rx="4" fill="#475569" stroke="#1E293B" stroke-width="3" />
        <circle cx="50" cy="50" r="26" fill="#64748B" stroke="#334155" stroke-width="3" />
        <circle cx="50" cy="50" r="18" fill="#94A3B8" stroke="#475569" stroke-width="1.5" />
      </svg>
    `),
  },
];
