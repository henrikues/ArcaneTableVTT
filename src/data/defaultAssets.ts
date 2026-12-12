/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapSettings, VttToken } from '../types/vtt';

// Helper to encode SVG into clean Data URI
function svgToDataUri(svgString: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
}

// 1. Built-in High-Resolution Battlemaps
export const DEFAULT_MAPS: MapSettings[] = [
  {
    name: 'Catacombs of Karas',
    imageUrl: svgToDataUri(`
      <svg width="1800" height="1200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="flagstone" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#171C26" />
            <path d="M 0 0 L 60 0 L 60 60 L 0 60 Z" fill="none" stroke="#252F42" stroke-width="1.5" />
            <rect x="2" y="2" width="26" height="26" fill="#1C2331" rx="2" />
            <rect x="32" y="2" width="26" height="26" fill="#1A202D" rx="2" />
            <rect x="2" y="32" width="26" height="26" fill="#181E2A" rx="2" />
            <rect x="32" y="32" width="26" height="26" fill="#202838" rx="2" />
          </pattern>
          <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFB347" stop-opacity="0.45" />
            <stop offset="60%" stop-color="#FF7A00" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#171C26" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="altarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#9333EA" stop-opacity="0.5" />
            <stop offset="70%" stop-color="#6B21A8" stop-opacity="0.15" />
            <stop offset="100%" stop-color="#171C26" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Stone Floor -->
        <rect width="1800" height="1200" fill="url(#flagstone)" />

        <!-- Dungeon Walls & Corridors Outer Void -->
        <rect x="0" y="0" width="1800" height="60" fill="#090D15" />
        <rect x="0" y="1140" width="1800" height="60" fill="#090D15" />
        <rect x="0" y="0" width="60" height="1200" fill="#090D15" />
        <rect x="1740" y="0" width="60" height="1200" fill="#090D15" />

        <!-- Stone Pillars -->
        <g fill="#2D3748" stroke="#0F172A" stroke-width="4">
          <circle cx="360" cy="300" r="28" />
          <circle cx="720" cy="300" r="28" />
          <circle cx="1080" cy="300" r="28" />
          <circle cx="1440" cy="300" r="28" />

          <circle cx="360" cy="900" r="28" />
          <circle cx="720" cy="900" r="28" />
          <circle cx="1080" cy="900" r="28" />
          <circle cx="1440" cy="900" r="28" />
        </g>

        <!-- Torches with Ambient Glow -->
        <circle cx="360" cy="300" r="140" fill="url(#torchGlow)" pointer-events="none" />
        <circle cx="1440" cy="300" r="140" fill="url(#torchGlow)" pointer-events="none" />
        <circle cx="360" cy="900" r="140" fill="url(#torchGlow)" pointer-events="none" />
        <circle cx="1440" cy="900" r="140" fill="url(#torchGlow)" pointer-events="none" />

        <!-- Central Sacrificial Dais / Altar -->
        <circle cx="900" cy="600" r="180" fill="url(#altarGlow)" pointer-events="none" />
        <rect x="800" y="520" width="200" height="160" fill="#1E1B4B" stroke="#4C1D95" stroke-width="5" rx="12" />
        <path d="M 820 600 Q 900 540 980 600 Q 900 660 820 600 Z" fill="none" stroke="#C084FC" stroke-width="3" />
        <circle cx="900" cy="600" r="30" fill="#581C87" stroke="#A855F7" stroke-width="3" />

        <!-- Sarcophagi -->
        <g fill="#334155" stroke="#1E293B" stroke-width="3" rx="4">
          <rect x="180" y="500" width="80" height="200" rx="6" />
          <rect x="1540" y="500" width="80" height="200" rx="6" />
        </g>

        <!-- Ancient Crypt Steps -->
        <g stroke="#475569" stroke-width="3">
          <line x1="840" y1="60" x2="960" y2="60" stroke="#0F172A" stroke-width="8" />
          <line x1="850" y1="80" x2="950" y2="80" />
          <line x1="860" y1="100" x2="940" y2="100" />
          <line x1="870" y1="120" x2="930" y2="120" />
        </g>
      </svg>
    `),
    width: 1800,
    height: 1200,
    gridSize: 60,
    gridType: 'square',
    gridColor: '#3B82F6',
    gridOpacity: 0.18,
  },
  {
    name: 'The Drunken Dragon Tavern',
    imageUrl: svgToDataUri(`
      <svg width="1800" height="1200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="woodPlanks" width="120" height="30" patternUnits="userSpaceOnUse">
            <rect width="120" height="30" fill="#2E1B10" />
            <path d="M 0 30 L 120 30" stroke="#190F09" stroke-width="2" />
            <path d="M 60 0 L 60 30" stroke="#190F09" stroke-width="1.5" />
          </pattern>
          <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F97316" stop-opacity="0.5" />
            <stop offset="60%" stop-color="#C2410C" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#2E1B10" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Wood Flooring -->
        <rect width="1800" height="1200" fill="url(#woodPlanks)" />

        <!-- Hearth Fireplace -->
        <rect x="800" y="0" width="200" height="60" fill="#475569" stroke="#1E293B" stroke-width="4" />
        <circle cx="900" cy="50" r="220" fill="url(#fireGlow)" pointer-events="none" />
        <ellipse cx="900" cy="35" rx="50" ry="18" fill="#EA580C" />
        <ellipse cx="900" cy="35" rx="30" ry="10" fill="#FBBF24" />

        <!-- Bar Counter -->
        <path d="M 200 200 L 600 200 L 600 500" fill="none" stroke="#5C3317" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 200 200 L 600 200 L 600 500" fill="none" stroke="#78350F" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Barrels behind Bar -->
        <g fill="#451A03" stroke="#260e02" stroke-width="3">
          <circle cx="180" cy="120" r="22" />
          <circle cx="240" cy="120" r="22" />
          <circle cx="300" cy="120" r="22" />
          <circle cx="360" cy="120" r="22" />
        </g>

        <!-- Tavern Tables and Stools -->
        <g fill="#78350F" stroke="#451A03" stroke-width="3">
          <!-- Table 1 -->
          <circle cx="1200" cy="300" r="70" />
          <circle cx="1100" cy="300" r="16" fill="#B45309" />
          <circle cx="1300" cy="300" r="16" fill="#B45309" />
          <circle cx="1200" cy="200" r="16" fill="#B45309" />
          <circle cx="1200" cy="400" r="16" fill="#B45309" />

          <!-- Table 2 -->
          <circle cx="1450" cy="650" r="70" />
          <circle cx="1350" cy="650" r="16" fill="#B45309" />
          <circle cx="1550" cy="650" r="16" fill="#B45309" />

          <!-- Table 3 -->
          <circle cx="900" cy="900" r="80" />
          <circle cx="780" cy="900" r="18" fill="#B45309" />
          <circle cx="1020" cy="900" r="18" fill="#B45309" />

          <!-- Long Table -->
          <rect x="300" y="800" width="300" height="120" rx="16" />
        </g>
      </svg>
    `),
    width: 1800,
    height: 1200,
    gridSize: 60,
    gridType: 'square',
    gridColor: '#F59E0B',
    gridOpacity: 0.16,
  },
  {
    name: 'Whispering Glade',
    imageUrl: svgToDataUri(`
      <svg width="1800" height="1200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grassField" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="#14341E" />
            <circle cx="20" cy="30" r="3" fill="#1C4B2B" />
            <circle cx="70" cy="80" r="4" fill="#0F2817" />
            <circle cx="85" cy="25" r="2" fill="#245A35" />
          </pattern>
        </defs>

        <!-- Grass Base -->
        <rect width="1800" height="1200" fill="url(#grassField)" />

        <!-- Winding Dirt Path -->
        <path d="M 0 650 Q 500 550 900 680 T 1800 600" fill="none" stroke="#71512A" stroke-width="120" stroke-linecap="round" />
        <path d="M 0 650 Q 500 550 900 680 T 1800 600" fill="none" stroke="#8C6636" stroke-width="90" stroke-linecap="round" />

        <!-- Murmuring Brook / Waterway -->
        <path d="M 1200 0 Q 1100 400 1350 800 T 1300 1200" fill="none" stroke="#0E3A52" stroke-width="110" />
        <path d="M 1200 0 Q 1100 400 1350 800 T 1300 1200" fill="none" stroke="#175676" stroke-width="70" />

        <!-- Wooden Footbridge -->
        <rect x="1200" y="620" width="130" height="70" fill="#5C3317" stroke="#3A200E" stroke-width="4" rx="4" />
        <line x1="1230" y1="620" x2="1230" y2="690" stroke="#3A200E" stroke-width="3" />
        <line x1="1265" y1="620" x2="1265" y2="690" stroke="#3A200E" stroke-width="3" />
        <line x1="1300" y1="620" x2="1300" y2="690" stroke="#3A200E" stroke-width="3" />

        <!-- Ancient Trees -->
        <g fill="#0A4D27" stroke="#052714" stroke-width="5">
          <circle cx="300" cy="250" r="95" />
          <circle cx="320" cy="230" r="70" fill="#156637" />

          <circle cx="650" cy="200" r="85" />
          <circle cx="1550" cy="250" r="110" />
          <circle cx="250" cy="1000" r="120" />
          <circle cx="700" cy="1050" r="90" />
          <circle cx="1600" cy="980" r="105" />
        </g>

        <!-- Campsite Campfire & Logs -->
        <g>
          <circle cx="500" cy="850" r="22" fill="#D97706" stroke="#92400E" stroke-width="3" />
          <circle cx="500" cy="850" r="10" fill="#FCD34D" />
          <rect x="420" y="810" width="20" height="80" rx="6" fill="#4B270C" />
          <rect x="560" y="810" width="20" height="80" rx="6" fill="#4B270C" />
        </g>
      </svg>
    `),
    width: 1800,
    height: 1200,
    gridSize: 60,
    gridType: 'square',
    gridColor: '#10B981',
    gridOpacity: 0.16,
  },
  {
    name: 'Blank Canvas',
    imageUrl: svgToDataUri(`
      <svg width="1800" height="1200" xmlns="http://www.w3.org/2000/svg">
        <rect width="1800" height="1200" fill="#111827" />
        <rect x="2" y="2" width="1796" height="1196" fill="none" stroke="#1F2937" stroke-width="4" />
      </svg>
    `),
    width: 1800,
    height: 1200,
    gridSize: 60,
    gridType: 'square',
    gridColor: '#64748B',
    gridOpacity: 0.25,
  },
];

// 2. Token Portrait Generators
function generateTokenSvg(name: string, symbol: string, bgColor: string, borderColor: string, isMonster: boolean): string {
  return svgToDataUri(`
    <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="tokenGlow-${name}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${borderColor}" stop-opacity="0.3" />
          <stop offset="100%" stop-color="${bgColor}" stop-opacity="1" />
        </radialGradient>
      </defs>
      <!-- Outer Metal Ring -->
      <circle cx="60" cy="60" r="56" fill="url(#tokenGlow-${name})" stroke="${borderColor}" stroke-width="${isMonster ? '6' : '5'}" />
      <!-- Inner Border -->
      <circle cx="60" cy="60" r="48" fill="none" stroke="${borderColor}" stroke-width="1.5" stroke-dasharray="${isMonster ? '6 3' : 'none'}" />
      <!-- Emblem Text / Symbol -->
      <text x="60" y="68" font-family="Cinzel, serif" font-size="34" font-weight="bold" fill="#FFFFFF" text-anchor="middle" dominant-baseline="middle">
        ${symbol}
      </text>
    </svg>
  `);
}

// Curated Roster of Starter Tokens
export const STARTER_TOKENS: Omit<VttToken, 'id' | 'x' | 'y'>[] = [
  // SRD 5e Monsters
  {
    name: 'Ancient Red Dragon',
    avatarUrl: generateTokenSvg('Dragon', '🐉', '#450A0A', '#EF4444', true),
    size: 4, // Gargantuan (20ft)
    rotation: 0,
    hpCurrent: 546,
    hpMax: 546,
    ac: 22,
    isMonster: true,
    color: '#EF4444',
    visibleToPlayers: true,
  },
  {
    name: 'Goblin',
    avatarUrl: generateTokenSvg('Goblin', '👺', '#14532D', '#22C55E', true),
    size: 1, // Small (5ft)
    rotation: 0,
    hpCurrent: 7,
    hpMax: 7,
    ac: 15,
    isMonster: true,
    color: '#22C55E',
    visibleToPlayers: true,
  },
  {
    name: 'Skeleton',
    avatarUrl: generateTokenSvg('Skeleton', '💀', '#1E293B', '#94A3B8', true),
    size: 1,
    rotation: 0,
    hpCurrent: 13,
    hpMax: 13,
    ac: 13,
    isMonster: true,
    color: '#94A3B8',
    visibleToPlayers: true,
  },
  {
    name: 'Orc',
    avatarUrl: generateTokenSvg('Orc', '👹', '#365314', '#84CC16', true),
    size: 1,
    rotation: 0,
    hpCurrent: 15,
    hpMax: 15,
    ac: 13,
    isMonster: true,
    color: '#84CC16',
    visibleToPlayers: true,
  },
  {
    name: 'Wraith',
    avatarUrl: generateTokenSvg('Wraith', '👻', '#18181B', '#A855F7', true),
    size: 1,
    rotation: 0,
    hpCurrent: 67,
    hpMax: 67,
    ac: 13,
    isMonster: true,
    color: '#A855F7',
    visibleToPlayers: true,
  },
  {
    name: 'Ogre',
    avatarUrl: generateTokenSvg('Ogre', '🪨', '#7C2D12', '#F97316', true),
    size: 2, // Large (10ft)
    rotation: 0,
    hpCurrent: 59,
    hpMax: 59,
    ac: 11,
    isMonster: true,
    color: '#F97316',
    visibleToPlayers: true,
  },

  // Heroes
  {
    name: 'Generic Paladin',
    avatarUrl: generateTokenSvg('Paladin', '⚔️', '#1E3A8A', '#38BDF8', false),
    size: 1,
    rotation: 0,
    hpCurrent: 52,
    hpMax: 52,
    ac: 18,
    isMonster: false,
    color: '#38BDF8',
    visibleToPlayers: true,
  },
  {
    name: 'Generic Wizard',
    avatarUrl: generateTokenSvg('Wizard', '🔮', '#312E81', '#818CF8', false),
    size: 1,
    rotation: 0,
    hpCurrent: 34,
    hpMax: 34,
    ac: 12,
    isMonster: false,
    color: '#818CF8',
    visibleToPlayers: true,
  },
  {
    name: 'Generic Rogue',
    avatarUrl: generateTokenSvg('Rogue', '🗡️', '#1C1917', '#F59E0B', false),
    size: 1,
    rotation: 0,
    hpCurrent: 38,
    hpMax: 38,
    ac: 15,
    isMonster: false,
    color: '#F59E0B',
    visibleToPlayers: true,
  },
  {
    name: 'Generic Cleric',
    avatarUrl: generateTokenSvg('Cleric', '✨', '#701A75', '#F472B6', false),
    size: 1,
    rotation: 0,
    hpCurrent: 44,
    hpMax: 44,
    ac: 16,
    isMonster: false,
    color: '#F472B6',
    visibleToPlayers: true,
  },
];
