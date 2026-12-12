# D&D Virtual Tabletop: PeerJS Serverless Collaborative Canvas with Fabric.js

A high-performance, purely client-side Virtual Tabletop (VTT) for tabletop roleplaying campaigns. The Dungeon Master (DM) orchestrates battlemaps, monster tokens, and fog of war in Fabric.js, while players connect serverlessly via PeerJS using a shared URL. Players explore revealed sections and guide tactical maneuvers using luminous real-time laser pointers and tactical pings without touching token positions directly.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural refinements have been incorporated based on your feedback:

- **100% Serverless Front-End Architecture**: No custom backend or Node.js server required. The application runs entirely as a client-side React SPA on Vite, utilizing PeerJS to handle WebRTC connection brokering directly in the browser.
- **URL-Based Direct PeerJS Connection**: The host automatically generates a unique Peer ID and shares an invite link (`?room=<hostPeerId>`). Players open the link to instantly establish direct, low-latency WebRTC DataChannels with the host.
- **Player Role & Interaction Model (POC Scope)**: In this POC, players have view-only access to token positions. Players communicate tactical movement to the DM exclusively through their **real-time Laser Pointer** (with custom player colors and fading glow trails) and **tactical Map Pings**, while the DM retains sole authority over moving and managing tokens.
- **Fog of War Shroud Engine**: The DM can carve out visible areas using brush, box, and polygon reveal tools. The DM sees hidden regions through a translucent darkness veil, while connected players see unrevealed areas shrouded in solid fog.

---

### 1. Overview & Core Concept

- **What It Does**: The DM sets up battle encounters, uploads or selects high-resolution fantasy battlemaps, toggles a tactical grid overlay, and drops monster and hero tokens on the Fabric.js canvas. Sharing a single URL connects players directly via PeerJS. As players move their mouse with the laser pointer active, an illuminated trail mirrors across the DM's screen in real time with spatial pings.
- **Target Audience / Persona**: D&D and tabletop RPG groups seeking a frictionless, zero-setup tactical combat board where the DM controls the pieces and players point, measure, and strategize via voice/chat.
- **Key Value**: Zero server hosting maintenance, instant browser P2P connection, sub-20ms tactical pointing latency, and tactile DM token control.

---

### 2. User Experience & Visual Design

#### Visual Identity & Theme
- **Aesthetic Direction**: Gritty dark-fantasy parchment theme with crisp tactical HUD controls. Deep slate-zinc foundations (`#0B0F19`, `#121826`) with antique gold highlights (`#D97706`, `#F59E0B`), warm leather tones, and vibrant laser pointer beams.
- **Color Distribution (60-30-10 Rule)**:
  - 60% Neutral Arena Canvas: Dark parchment / stone board backdrop (`#0B0F19`, `#111827`).
  - 30% Structural Panels: Floating DM/Player tool palettes, token trays, and modal dialogs with hairline borders (`#1F2937`, `#374151`).
  - 10% Vibrant Accents: Tactical active highlights (`#F59E0B`), radiant laser trail colors (Cyan, Crimson, Emerald, Violet, Gold), and alert pings.
- **Typography**:
  - Display Headers: `Cinzel` / `Fraunces` for room titles and encounter banners.
  - Controls & Labels: `Plus Jakarta Sans` for tools, buttons, and settings.
  - Tactical Telemetry: `tabular-nums` monospace for grid coordinates, zoom levels, and distance measurements.

#### Key User Flows & Walkthrough

1. **Host Encounter Setup**:
   - The DM enters the app and chooses **Host Session**.
   - PeerJS initializes and assigns a unique room identifier. A persistent banner displays `"Room Ready: Click to Copy Invite Link"`.
   - The DM chooses a bundled battlemap (*Crypt of the Necromancer*, *Enchanted Forest*, *Tavern Brawl*, *Dungeon Vault*) or uploads a custom map image.
   - The DM sets grid resolution (e.g., 50px/cell) and drops starter monster tokens (Goblins, Skeletons, Dragon) and player character tokens.

2. **Fog of War Masking**:
   - The DM activates the **Fog of War** tool. Unrevealed areas are masked with a 45% translucent darkness overlay in the DM view.
   - The DM uses the **Reveal Brush** or **Box Reveal** to open up rooms as heroes advance.
   - Hidden monsters outside the revealed zone are marked with an eye indicator to confirm they are hidden from players.

3. **Player Joining & Synchronization**:
   - A friend opens `https://.../?room=<hostPeerId>`, inputs their player name (e.g., "Thorin"), and selects an accent color (e.g., Neon Cyan).
   - PeerJS establishes a direct `RTCDataChannel` with the host.
   - The host sends the initial encounter state (map background, visible token positions, revealed fog regions).
   - The player canvas is locked against object selection/dragging—tokens can only be moved by the DM.

4. **Laser Pointer & Tactical Pointing (Core POC Feature)**:
   - Players hold mouse click or use the **Laser Pointer (L)** tool to draw on the canvas.
   - A glowing laser trail appears synchronously on the DM's canvas showing where the player is pointing, with a decaying neon trail that fades after 1.2 seconds.
   - Players double-click to drop a **Tactical Ping** (a radar-style expanding ring labeled with the player's name) to say: *"Move my cleric here!"*
   - Players can also use the **Ruler Tool (M)** to measure distance in 5-foot increments.

---

### 3. Key Product Decisions & Trade-Offs

#### 1. Networking: PeerJS Client-to-Client WebRTC
- **Chosen Approach**: Use the `peerjs` library in the browser. The host opens a Peer instance; when peers join via the URL parameter `?room=<hostId>`, they connect directly via WebRTC DataChannels.
- **Why**: Zero backend code or operational costs required. DataChannels provide direct peer-to-peer latency ($\le 20\text{ms}$) ideal for high-frequency cursor/laser tracking.
- **Fallback / Reconnection**: Auto-reconnect handlers on peer disconnects, with error states clearly shown if the host goes offline.

#### 2. Canvas Engine: Fabric.js v6 with Role-Based Controls
- **Chosen Approach**: Fabric.js v6 configured with role-based permissions:
  - **Host (DM)**: `selection = true`, objects selectable and transformable, full drag-and-drop, right-click context menu (duplicate, delete, change size, send to back/front).
  - **Player**: `selection = false`, `defaultCursor = 'crosshair'`, canvas objects set with `selectable = false`, `evented = false`. Mouse gestures on the player canvas exclusively drive pan/zoom and laser pointer / ping emission.
- **Fabric.js v6 Compliance**:
  - Direct import: `import * as fabric from 'fabric'`.
  - Pointers: use `canvas.getScenePoint(e)`.
  - Proper disposal: `canvas.dispose()` in React cleanup hooks.

#### 3. Fog of War Implementation
- **Chosen Approach**: Composite 2D canvas mask synced from Host to Players.
  - Host stores an array of reveal shapes (`{ type: 'circle' | 'rect', x, y, radius, width, height }`).
  - Player canvas applies these shapes as a clipping/destination-out mask over a solid `#090D16` fog shroud.
  - Tokens fully enclosed in unrevealed fog are excluded from player synchronization or rendered behind the solid fog layer.

---

### 4. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                   Serverless PeerJS VTT Architecture                        │
└─────────────────────────────────────────────────────────────────────────────┘

       ┌────────────────────────┐              ┌────────────────────────┐
       │   Host (DM Browser)    │              │ Player (Friend Browser)│
       │                        │              │                        │
       │ - Full Fabric.js Canvas│              │ - Locked Fabric Canvas │
       │ - Token Placement/Move │              │ - Laser Pointer Emitter│
       │ - Fog Reveal Tools     │              │ - Map Ping Emitter     │
       │ - Battlemap Management │              │ - Distance Ruler       │
       └───────────┬────────────┘              └───────────▲────────────┘
                   │                                       │
                   │       Direct WebRTC DataChannel       │
                   ├───────────────────────────────────────┤
                   │  - Laser coordinates (60fps stream)   │
                   │  - Tactical pings                     │
                   │  - Map & Token updates (Host -> Peer) │
                   │  - Fog region deltas (Host -> Peer)   │
                   │                                       │
                   │         PeerJS Cloud Broker           │
                   └───────────────▲───────────────────────┘
                                   │ (Signaling Only: SDP/ICE)
                                   ▼
                       [ 0.peerjs.com Cloud Broker ]
```

#### Core Data Entities

```typescript
// Token data synchronized from Host to Players
interface VttToken {
  id: string;
  name: string;
  avatarUrl: string;
  x: number;
  y: number;
  size: number; // 1 = 5ft Medium, 2 = 10ft Large
  rotation: number;
  hpCurrent: number;
  hpMax: number;
  isMonster: boolean;
  notes?: string;
}

// Fog of war revealed areas
interface FogRevealShape {
  id: string;
  type: 'circle' | 'rect';
  x: number;
  y: number;
  radius?: number;
  width?: number;
  height?: number;
}

// Real-time laser pointer coordinates
interface LaserData {
  peerId: string;
  playerName: string;
  color: string;
  x: number; // scene coordinates (canvas space)
  y: number;
  isDown: boolean;
  timestamp: number;
}

// Map Ping alert
interface MapPingData {
  id: string;
  playerName: string;
  color: string;
  x: number;
  y: number;
  timestamp: number;
}

// WebRTC DataChannel message protocol
type PeerMessage =
  | { type: 'SYNC_STATE'; mapUrl: string; tokens: VttToken[]; fog: FogRevealShape[]; gridSize: number }
  | { type: 'TOKEN_UPDATE'; tokens: VttToken[] }
  | { type: 'FOG_UPDATE'; fog: FogRevealShape[] }
  | { type: 'MAP_CHANGE'; mapUrl: string; gridSize: number }
  | { type: 'LASER_MOVE'; laser: LaserData }
  | { type: 'MAP_PING'; ping: MapPingData };
```

---

### 5. Implementation Roadmap (Post-Approval)

1. **Client Dependencies**:
   - Install `fabric` (v6.x) and `peerjs`. Pure client SPA without backend dependencies.
2. **PeerJS Connection Hub (`src/services/peerManager.ts`)**:
   - Host lifecycle: initialize Peer, generate shareable link, listen for incoming connections.
   - Player lifecycle: parse `?room=<hostId>`, connect to host, auto-reconnect, bidirectional DataChannel event dispatch.
3. **Fabric.js Canvas Engine (`src/components/VttCanvas.tsx`)**:
   - Pan/zoom canvas with infinite/bounded grid (5ft snap toggle).
   - Role-specific interaction: full DM manipulation vs locked player observer.
4. **Laser Pointer & Ping FX Layer (`src/components/LaserOverlay.tsx`)**:
   - High-performance canvas overlay tracking active laser beams with smooth fading glow trails and player attribution labels.
   - Expanding ripple animation for tactical pings with audio/visual feedback.
5. **Fog of War Shroud Engine (`src/components/FogOfWarLayer.tsx`)**:
   - Reveal brush and box tools.
   - Dual-view rendering (DM translucency vs player impenetrable shroud).
6. **Curated Asset Library & Custom Uploads**:
   - Starter battlemaps (Crypt, Forest, Tavern, Cavern) and fantasy creature tokens (Goblins, Skeletons, Red Dragon, Paladin, Rogue, Wizard, Cleric).
   - Drag-and-drop custom image upload for custom maps and character tokens.
7. **Verification & Testing**:
   - Build validation with `compile_applet`.
   - Multi-tab browser testing verifying instant P2P connection, laser pointer mirroring, and fog concealment.
