/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Peer, DataConnection } from 'peerjs';
import {
  ConnectedPeer,
  FogMode,
  FogRevealShape,
  LaserData,
  MapPingData,
  MapProp,
  MapSettings,
  PeerMessage,
  TerrainType,
  UserRole,
  VttToken,
} from '../types/vtt';

export interface PeerManagerEvents {
  onOpen: (peerId: string) => void;
  onConnected: () => void;
  onDisconnected: () => void;
  onReconnecting: (attempt: number) => void;
  onError: (err: Error) => void;
  onPeerJoin: (peer: ConnectedPeer) => void;
  onPeerLeave: (peerId: string, playerName: string) => void;
  onPeerRoster: (peers: ConnectedPeer[]) => void;
  onInitState: (data: {
    mapSettings: MapSettings;
    tokens: VttToken[];
    fogShapes: FogRevealShape[];
    fogEnabled: boolean;
    fogMode?: FogMode;
    displayNpcHealth?: boolean;
    displayNpcName?: boolean;
    terrainTiles?: Record<string, TerrainType>;
    mapProps?: MapProp[];
  }) => void;
  onSettingsUpdate: (settings: {
    fogMode: FogMode;
    displayNpcHealth: boolean;
    displayNpcName: boolean;
  }) => void;
  onMapUpdate: (mapSettings: MapSettings) => void;
  onTerrainUpdate: (terrainTiles: Record<string, TerrainType>) => void;
  onPropsUpdate: (mapProps: MapProp[]) => void;
  onTokensSync: (tokens: VttToken[]) => void;
  onTokenUpsert: (token: VttToken) => void;
  onTokenDelete: (tokenId: string) => void;
  onFogUpdate: (fogShapes: FogRevealShape[], fogEnabled: boolean) => void;
  onLaserMove: (laser: LaserData) => void;
  onMapPing: (ping: MapPingData) => void;
}

export class PeerManager {
  private peer: Peer | null = null;
  private connections: Map<string, DataConnection> = new Map();
  private hostConnection: DataConnection | null = null;
  public myPeerId: string = '';
  public role: UserRole = 'dm';
  public targetHostId: string = '';
  public playerName: string = 'Dungeon Master';
  public playerColor: string = '#F59E0B';
  public events: Partial<PeerManagerEvents> = {};
  public connectedPeers: Map<string, ConnectedPeer> = new Map();

  private heartbeatInterval: ReturnType<typeof setInterval> | null = null;
  private reconnectTimeout: ReturnType<typeof setTimeout> | null = null;
  public reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private isDestroyed: boolean = false;

  constructor(role: UserRole, targetHostId: string = '', playerName: string = 'DM', playerColor: string = '#F59E0B') {
    this.role = role;
    this.targetHostId = targetHostId;
    this.playerName = playerName;
    this.playerColor = playerColor;
  }

  public init(events: Partial<PeerManagerEvents>): void {
    this.events = events;
    this.isDestroyed = false;

    // Destroy any existing instance
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // no-op
      }
    }

    // Persist or generate unique peer ID
    const randomHex = Math.random().toString(36).substring(2, 8);
    const peerId = this.role === 'dm' ? `arcane-${randomHex}` : `player-${randomHex}`;

    try {
      this.peer = new Peer(peerId, {
        debug: 1,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:global.stun.twilio.com:3478' },
          ],
        },
      });

      this.peer.on('open', (id) => {
        this.myPeerId = id;
        this.events.onOpen?.(id);

        if (this.role === 'dm') {
          // Register DM self in roster
          this.connectedPeers.set(id, {
            peerId: id,
            playerName: this.playerName,
            color: this.playerColor,
            isHost: true,
            joinedAt: Date.now(),
            lastSeen: Date.now(),
            status: 'online',
          });
          this.broadcastRoster();
          this.startHeartbeatMonitor();
        } else if (this.role === 'player' && this.targetHostId) {
          this.connectToHost(this.targetHostId);
        }
      });

      // Handle incoming connections (DM receives player connections)
      this.peer.on('connection', (conn) => {
        this.handleIncomingConnection(conn);
      });

      this.peer.on('error', (err) => {
        console.warn('PeerJS error:', err);
        this.events.onError?.(err);
      });

      this.peer.on('disconnected', () => {
        if (this.role === 'dm' && this.peer && !this.peer.destroyed) {
          try {
            this.peer.reconnect();
          } catch {
            // no-op
          }
        } else {
          this.events.onDisconnected?.();
        }
      });

      // Hook unload to gracefully notify other peers before closing tab
      window.addEventListener('beforeunload', this.handleBeforeUnload);
      window.addEventListener('pagehide', this.handleBeforeUnload);
    } catch (err) {
      this.events.onError?.(err as Error);
    }
  }

  private handleBeforeUnload = () => {
    try {
      if (this.role === 'player' && this.hostConnection && this.hostConnection.open) {
        this.hostConnection.send({
          type: 'PEER_LEAVE',
          peerId: this.myPeerId,
          playerName: this.playerName,
        });
      } else if (this.role === 'dm') {
        this.broadcast({
          type: 'PEER_LEAVE',
          peerId: this.myPeerId,
          playerName: this.playerName,
        });
      }
    } catch {
      // ignore
    }
  };

  private handleIncomingConnection(conn: DataConnection): void {
    conn.on('open', () => {
      this.connections.set(conn.peer, conn);

      // Register default peer entry
      const peerInfo: ConnectedPeer = {
        peerId: conn.peer,
        playerName: 'Adventurer',
        color: '#38BDF8',
        isHost: false,
        joinedAt: Date.now(),
        lastSeen: Date.now(),
        status: 'online',
      };
      this.connectedPeers.set(conn.peer, peerInfo);
      this.events.onPeerJoin?.(peerInfo);
      this.broadcastRoster();

      conn.on('data', (data) => {
        this.handleMessage(data as PeerMessage, conn.peer);
      });

      conn.on('close', () => {
        this.disconnectPeer(conn.peer);
      });

      conn.on('error', (err) => {
        console.warn(`Connection error with ${conn.peer}:`, err);
        this.disconnectPeer(conn.peer);
      });
    });
  }

  public connectToHost(hostId: string): void {
    if (!this.peer || this.isDestroyed) return;

    try {
      if (this.hostConnection) {
        try {
          this.hostConnection.close();
        } catch {
          // no-op
        }
      }

      const conn = this.peer.connect(hostId, {
        reliable: true,
      });

      this.hostConnection = conn;

      conn.on('open', () => {
        this.reconnectAttempts = 0;
        if (this.reconnectTimeout) {
          clearTimeout(this.reconnectTimeout);
          this.reconnectTimeout = null;
        }

        this.events.onConnected?.();

        // Introduce ourselves
        const helloMsg: PeerMessage = {
          type: 'PEER_HELLO',
          playerName: this.playerName,
          color: this.playerColor,
        };
        conn.send(helloMsg);
      });

      conn.on('data', (data) => {
        this.handleMessage(data as PeerMessage, hostId);
      });

      conn.on('close', () => {
        this.handleHostDisconnect();
      });

      conn.on('error', (err) => {
        console.warn('Host connection error:', err);
        this.handleHostDisconnect();
      });
    } catch (err) {
      this.events.onError?.(err as Error);
      this.handleHostDisconnect();
    }
  }

  private handleHostDisconnect(): void {
    if (this.isDestroyed) return;
    this.events.onDisconnected?.();

    // Trigger auto-reconnect if under max attempts
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      this.events.onReconnecting?.(this.reconnectAttempts);

      if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = setTimeout(() => {
        if (!this.isDestroyed && this.role === 'player') {
          console.log(`Attempting reconnect ${this.reconnectAttempts}/${this.maxReconnectAttempts}...`);
          this.connectToHost(this.targetHostId);
        }
      }, 2500);
    }
  }

  public manualReconnect(): void {
    if (this.role !== 'player' || !this.targetHostId || this.isDestroyed) return;
    this.reconnectAttempts = 0;
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
    this.events.onReconnecting?.(1);
    this.connectToHost(this.targetHostId);
  }

  // Active Heartbeat Monitor (DM side)
  private startHeartbeatMonitor(): void {
    if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);

    this.heartbeatInterval = setInterval(() => {
      if (this.role !== 'dm' || this.isDestroyed) return;
      const now = Date.now();

      // Send ping to all connected peers
      this.broadcast({
        type: 'HEARTBEAT_PING',
        timestamp: now,
      });

      // Check for stale/disconnected peers (no pong in 8 seconds or connection closed)
      const peersToRemove: string[] = [];

      this.connectedPeers.forEach((peer, peerId) => {
        if (peer.isHost) return;

        const conn = this.connections.get(peerId);
        const lastSeen = peer.lastSeen || peer.joinedAt;
        const isStale = now - lastSeen > 8000;
        const isClosed = !conn || !conn.open;

        if (isStale || isClosed) {
          peersToRemove.push(peerId);
        }
      });

      peersToRemove.forEach((peerId) => {
        this.disconnectPeer(peerId);
      });
    }, 3500);
  }

  // Disconnect & remove a peer cleanly
  public disconnectPeer(peerId: string): void {
    const peer = this.connectedPeers.get(peerId);
    const playerName = peer?.playerName || 'Player';

    const conn = this.connections.get(peerId);
    if (conn) {
      try {
        conn.close();
      } catch {
        // no-op
      }
      this.connections.delete(peerId);
    }

    if (this.connectedPeers.has(peerId)) {
      this.connectedPeers.delete(peerId);
      this.events.onPeerLeave?.(peerId, playerName);
      this.broadcastRoster();
    }
  }

  private handleMessage(msg: PeerMessage, fromPeerId: string): void {
    switch (msg.type) {
      case 'PEER_HELLO': {
        const peer = this.connectedPeers.get(fromPeerId);
        if (peer) {
          peer.playerName = msg.playerName;
          peer.color = msg.color;
          peer.lastSeen = Date.now();
          peer.status = 'online';
          this.broadcastRoster();
        }
        break;
      }

      case 'PEER_LEAVE': {
        this.disconnectPeer(msg.peerId || fromPeerId);
        break;
      }

      case 'HEARTBEAT_PING': {
        // Responds with Pong immediately
        if (this.role === 'player' && this.hostConnection && this.hostConnection.open) {
          this.hostConnection.send({
            type: 'HEARTBEAT_PONG',
            peerId: this.myPeerId,
            timestamp: Date.now(),
          });
        }
        break;
      }

      case 'HEARTBEAT_PONG': {
        if (this.role === 'dm') {
          const peer = this.connectedPeers.get(fromPeerId);
          if (peer) {
            peer.lastSeen = Date.now();
            peer.status = 'online';
          }
        }
        break;
      }

      case 'PEER_ROSTER': {
        this.connectedPeers.clear();
        for (const p of msg.peers) {
          this.connectedPeers.set(p.peerId, p);
        }
        this.events.onPeerRoster?.(msg.peers);
        break;
      }

      case 'INIT_STATE': {
        this.events.onInitState?.({
          mapSettings: msg.mapSettings,
          tokens: msg.tokens,
          fogShapes: msg.fogShapes,
          fogEnabled: msg.fogEnabled,
          fogMode: msg.fogMode,
          displayNpcHealth: msg.displayNpcHealth,
          displayNpcName: msg.displayNpcName,
          terrainTiles: msg.terrainTiles,
          mapProps: msg.mapProps,
        });
        break;
      }

      case 'SETTINGS_UPDATE': {
        this.events.onSettingsUpdate?.({
          fogMode: msg.fogMode,
          displayNpcHealth: msg.displayNpcHealth,
          displayNpcName: msg.displayNpcName,
        });
        break;
      }

      case 'MAP_UPDATE': {
        this.events.onMapUpdate?.(msg.mapSettings);
        break;
      }

      case 'TERRAIN_UPDATE': {
        this.events.onTerrainUpdate?.(msg.terrainTiles);
        break;
      }

      case 'PROPS_UPDATE': {
        this.events.onPropsUpdate?.(msg.mapProps);
        break;
      }

      case 'TOKENS_SYNC': {
        this.events.onTokensSync?.(msg.tokens);
        break;
      }

      case 'TOKEN_UPSERT': {
        this.events.onTokenUpsert?.(msg.token);
        break;
      }

      case 'TOKEN_DELETE': {
        this.events.onTokenDelete?.(msg.tokenId);
        break;
      }

      case 'FOG_UPDATE': {
        this.events.onFogUpdate?.(msg.fogShapes, msg.fogEnabled);
        break;
      }

      case 'LASER_MOVE': {
        this.events.onLaserMove?.(msg.laser);
        if (this.role === 'dm') {
          this.broadcast(msg, fromPeerId);
        }
        break;
      }

      case 'MAP_PING': {
        this.events.onMapPing?.(msg.ping);
        if (this.role === 'dm') {
          this.broadcast(msg, fromPeerId);
        }
        break;
      }
    }
  }

  public broadcast(msg: PeerMessage, excludePeerId?: string): void {
    if (this.role === 'dm') {
      for (const [peerId, conn] of this.connections.entries()) {
        if (peerId !== excludePeerId && conn.open) {
          try {
            conn.send(msg);
          } catch (e) {
            console.warn(`Failed to send to peer ${peerId}`, e);
          }
        }
      }
    } else if (this.hostConnection && this.hostConnection.open) {
      try {
        this.hostConnection.send(msg);
      } catch (e) {
        console.warn('Failed to send to host', e);
      }
    }
  }

  public sendToPeer(peerId: string, msg: PeerMessage): void {
    const conn = this.connections.get(peerId);
    if (conn && conn.open) {
      conn.send(msg);
    }
  }

  public broadcastRoster(): void {
    const roster = Array.from(this.connectedPeers.values());
    this.broadcast({
      type: 'PEER_ROSTER',
      peers: roster,
    });
    this.events.onPeerRoster?.(roster);
  }

  public getShareableUrl(): string {
    const url = new URL(window.location.href);
    url.searchParams.set('room', this.myPeerId);
    return url.toString();
  }

  public destroy(): void {
    this.isDestroyed = true;
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
    window.removeEventListener('pagehide', this.handleBeforeUnload);

    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }

    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }

    this.connections.forEach((conn) => {
      try {
        conn.close();
      } catch {
        // no-op
      }
    });
    this.connections.clear();

    if (this.hostConnection) {
      try {
        this.hostConnection.close();
      } catch {
        // no-op
      }
      this.hostConnection = null;
    }

    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // no-op
      }
      this.peer = null;
    }
  }
}
