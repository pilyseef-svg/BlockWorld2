# BlockWorld2

A mobile-first 3D voxel sandbox prototype built with Three.js.

## Open the prototype
- [Open the game source](index.html)
- [Open the prototype folder](web-prototype/)

To play it, the files must be served from a web server (not opened as a local file), and an internet connection is required to load Three.js from jsDelivr.

## Current features
- 3D block terrain, hills and trees
- Third-person player and touch movement/look controls
- Jumping and basic block collision
- Break and place blocks with a small stone inventory
- Instanced block rendering to reduce draw calls
- Local browser save for world edits, player position and inventory

## Status
This is a browser prototype, not a GDevelop project and not an Android APK. It has not yet been tested on a physical phone. The repository contains the source; GitHub sign-in does not automatically publish or sync it with GDevelop.


## Fantasy mining and blacksmith progression
- Added deeper underground deposits: gold, mithril, Celesta, and Void ores, alongside iron, copper, and crystal.
- Added forge recipes for gold ingots and mithril/Celesta/Void bars.
- Added tiered sword and full armor crafting: copper, iron, gold, steel, mithril, crystal, Celesta, and Void.
- Rare deposits are placed deeper underground; inventory, equipment tier, and world edits are saved locally in the browser.


## Rare regions and equipment
- Rare deposits now cluster in distinct underground regions: Gold Ridge, Mithril Depths, Celesta Shrine, and Void Hollow, each marked by a surface ore spire.
- Added a capacity-limited backpack with Starter (24), Explorer (40), Adventurer (54), Celesta (72), and Void (90) tiers. Celesta and Void packs require their matching rare bars. Leaves can be collected as fiber for bag upgrades.
- Crafted swords and armor now appear visually on the player; backpack appearance changes with its tier.


## Profession progression

- Miner gains profession XP by mining stone and ore.
- Lumberjack gains profession XP by collecting wood and plant fiber.
- Farmer gains profession XP by collecting plant fiber; a full crop-growing loop is planned separately.
- Blacksmith gains profession XP by building a forge, smelting bars, and crafting gear.
- Hunter is listed as a selectable profession; hunting XP will become active when wildlife and creatures are added.
- Profession selection and XP are saved with the local world. Every 20 XP increases the profession level.
