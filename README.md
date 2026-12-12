# ArcaneTable VTT

A serverless, real-time collaborative D&D Virtual Tabletop powered by **React**, **Fabric.js**, and **PeerJS (WebRTC)**.

**[Launch ArcaneTable VTT](https://arcanetable.ai.studio)** — `https://arcanetable.ai.studio`

## Quick Tutorial for Dungeon Masters

1. **Host & Invite Your Party**
   - Open [https://arcanetable.ai.studio](https://arcanetable.ai.studio) — you automatically start as the **Dungeon Master**.
   - Click **Invite Players** in the top-right bar to copy your room link and send it to your players.

2. **Choose or Build a Battlemap**
   - Open **Battlemap & Grid Setup** (map icon in the left toolbar) to pick a built-in map, select **Blank Canvas**, upload a custom map image, and tune grid size or snap-to-grid.
   - Click **Map Architect** (`B`, ruler-and-pencil icon below Battlemap Setup) to paint terrain tiles (grass, water, lava, dark wood, ice, holes, and more), place and rotate props (`R` to rotate), or upload your own custom prop assets.

3. **Summon Tokens & Assign Players**
   - Open **Tactical Tokens & Players** (`T`, users icon in the left toolbar):
     - **+ Monsters**: Browse and spawn 270+ D&D 5e SRD monsters (with variant artwork and stats).
     - **+ Custom**: Upload custom token art or pick from existing monster/starter tokens.
     - **Active Board**: Rename placed tokens, toggle visibility to players, or reassign owners.
     - **Players**: Assign each connected player to a token (or click **Spawn Token** to create one pre-filled for them) and adjust their **Vision Range** (`30ft`–`120ft`).

4. **Run Combat on the Board**
   - Drag tokens to move them—assigned player tokens automatically clear Fog of War as they explore.
   - **Right-click any token** to adjust Hit Points (supports values above max HP), rename inline, change grid size (`1x1`–`4x4`), toggle **Visible to Players**, or override NPC Name/Health visibility for that individual token.
   - Use **Laser Pointer** (`L`), **Tactical Ping** (`P`), **Distance Ruler** (`M`), and the **Dice Tray** during play.

5. **Control Fog of War & Display Settings**
   - Toggle **Fog** and switch between **DM View (See All)** and **Player Preview** in the top bar.
   - Open **Settings** (gear icon, top-right) to choose **Individual** vs. **Shared** fog, toggle **Display NPC Health** and **Display NPC Name** globally, adjust DM shroud darkness, or **Reveal All / Reset Fog**.
   - Use the **Reveal Fog** (`F`) and **Conceal Fog** brushes in the left toolbar to paint fog for all players or a specific player.

6. **Save & Load Encounters**
   - Click the **Save & Load** folder icon in the left toolbar to save your map, terrain, props, tokens, fog, and settings to browser storage or export/import a `.json` file for future sessions.

> **Navigation Tip:** Scroll wheel zooms, and **Middle-click drag** or **Space + Left-click drag** pans the map.

## Features

- **Peer-to-Peer Sessions**: Dungeon Masters host encounters directly in the browser and share an invite link (`?room=...`) with players—no backend required.
- **Interactive Battlemaps & Map Architect**: Built-in battlemaps, Blank Canvas mode, custom map uploads, configurable 5ft square grids, snap-to-grid movement, paintable terrain tiles, and rotatable/custom props.
- **Tactical Tokens & Bestiary**: Alphabetically sorted D&D 5e SRD (CC BY 4.0) monsters with variant token artwork and 5e stats, starter tokens, custom token uploads, HP/AC tracking, and player token assignment.
- **Fog of War & Display Controls**: Individual or shared party fog, per-player vision radiuses, reveal/conceal brushes, Player Preview, and global or per-NPC health/name visibility toggles.
- **Laser Pointer & Tactical Pings**: Real-time glowing laser trails, distance measurement ruler, dice roller, and audio-visual map pings.
- **Save & Load Encounters**: Persist maps, built terrain/props, tokens, fog of war, and campaign settings to browser `localStorage` or export/import `.json` encounter files.

## Credits & Thank Yous

Special thanks to the open-source creators whose work makes the monster library possible:

- **[TooManyTokens - DnD](https://github.com/IsThisMyRealName/too-many-tokens-dnd)** by **IsThisMyRealName** — Thank you for creating and sharing the massive collection of D&D monster token artwork used throughout the Monsters bestiary!
- **[dnd-5e-srd](https://github.com/BTMorton/dnd-5e-srd)** by **BTMorton** — Thank you for converting and maintaining the D&D 5e SRD JSON dataset (`11 monsters.json`, `15 creatures.json`, `16 npcs.json`) used to populate monster HP, AC, size, creature type, and Challenge Rating statistics!
