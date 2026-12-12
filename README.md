# ArcaneTable VTT

A serverless, real-time collaborative D&D Virtual Tabletop powered by **React**, **Fabric.js**, and **PeerJS (WebRTC)**.

## Features

- **Peer-to-Peer Sessions**: Dungeon Masters host encounters directly in the browser and share an invite link (`?room=...`) with players—no backend required.
- **Interactive Battlemaps & Grids**: Built-in battlemaps, custom map uploads, configurable 5ft square grids, snap-to-grid movement, and distance ruler.
- **Tactical Tokens & Bestiary**: 270 alphabetically sorted D&D 5e SRD (CC BY 4.0) monsters with variant token artwork and 5e stats, starter heroes, custom token uploads, HP/AC tracking, and player token assignment.
- **Per-Player Fog of War**: Personalized player vision radiuses with individual fog of war, reveal/conceal brushes, and DM master view.
- **Laser Pointer & Tactical Pings**: Real-time glowing laser trails and audio-visual map pings so players can coordinate with the DM.
- **Save & Load Encounters**: Persist maps, tokens, and fog of war to browser `localStorage` or export/import `.json` encounter files.

## Credits & Thank Yous

Special thanks to the open-source creators whose work makes the monster library possible:

- **[TooManyTokens - DnD](https://github.com/IsThisMyRealName/too-many-tokens-dnd)** by **IsThisMyRealName** — Thank you for creating and sharing the massive collection of D&D monster token artwork used throughout the Monsters bestiary!
- **[dnd-5e-srd](https://github.com/BTMorton/dnd-5e-srd)** by **BTMorton** — Thank you for converting and maintaining the D&D 5e SRD JSON dataset (`11 monsters.json`, `15 creatures.json`, `16 npcs.json`) used to populate monster HP, AC, size, creature type, and Challenge Rating statistics!
