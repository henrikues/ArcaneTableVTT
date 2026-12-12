/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'dm' | 'player';

export interface VttToken {
  id: string;
  name: string;
  avatarUrl: string;
  x: number;
  y: number;
  size: number; // 1 = 5ft Medium, 2 = 10ft Large, 3 = 15ft Huge, 4 = 20ft Gargantuan
  rotation: number;
  hpCurrent: number;
  hpMax: number;
  ac?: number;
  isMonster: boolean;
  color: string;
  visibleToPlayers: boolean; // DM toggle
  assignedPeerId?: string; // Connected player assigned to this token
  assignedPlayerName?: string;
  visionRadius?: number; // In feet (e.g. 30, 60), used for fog of war
}

export interface FogRevealShape {
  id: string;
  type: 'circle' | 'rect';
  x: number;
  y: number;
  radius?: number;
  width?: number;
  height?: number;
  mode: 'reveal' | 'hide';
  targetPeerId?: string; // 'all' or specific player's peerId
}

export interface LaserPoint {
  x: number;
  y: number;
  time: number;
}

export interface LaserData {
  peerId: string;
  playerName: string;
  color: string;
  x: number;
  y: number;
  isDown: boolean;
  timestamp: number;
}

export interface MapPingData {
  id: string;
  peerId: string;
  playerName: string;
  color: string;
  x: number;
  y: number;
  timestamp: number;
}

export interface MapSettings {
  imageUrl: string;
  name: string;
  width: number;
  height: number;
  gridSize: number; // in pixels per 5ft square (default 60)
  gridType: 'square' | 'none';
  gridColor: string;
  gridOpacity: number;
}

export interface ConnectedPeer {
  peerId: string;
  playerName: string;
  color: string;
  isHost: boolean;
  joinedAt: number;
  lastSeen?: number;
  status?: 'online' | 'offline';
}

export interface SavedEncounter {
  id: string;
  name: string;
  savedAt: number;
  mapSettings: MapSettings;
  tokens: VttToken[];
  fogShapes: FogRevealShape[];
  fogEnabled: boolean;
  defaultVisionRadius: number; // in feet (e.g. 60)
}

export type PeerMessage =
  | {
      type: 'INIT_STATE';
      mapSettings: MapSettings;
      tokens: VttToken[];
      fogShapes: FogRevealShape[];
      fogEnabled: boolean;
    }
  | {
      type: 'MAP_UPDATE';
      mapSettings: MapSettings;
    }
  | {
      type: 'TOKENS_SYNC';
      tokens: VttToken[];
    }
  | {
      type: 'TOKEN_UPSERT';
      token: VttToken;
    }
  | {
      type: 'TOKEN_DELETE';
      tokenId: string;
    }
  | {
      type: 'FOG_UPDATE';
      fogShapes: FogRevealShape[];
      fogEnabled: boolean;
    }
  | {
      type: 'LASER_MOVE';
      laser: LaserData;
    }
  | {
      type: 'MAP_PING';
      ping: MapPingData;
    }
  | {
      type: 'PEER_HELLO';
      playerName: string;
      color: string;
    }
  | {
      type: 'PEER_ROSTER';
      peers: ConnectedPeer[];
    }
  | {
      type: 'PEER_LEAVE';
      peerId: string;
      playerName: string;
    }
  | {
      type: 'HEARTBEAT_PING';
      timestamp: number;
    }
  | {
      type: 'HEARTBEAT_PONG';
      peerId: string;
      timestamp: number;
    };

export type ActiveTool = 'select' | 'laser' | 'ping' | 'fog-reveal' | 'fog-hide' | 'measure';
