---
name: neoforge-mod
description: "Create or extend a Minecraft 1.21.1 mod with NeoForge. Use when adding blocks, items, machines, entities, menus, recipes or world generation, or when a mod does not build or load."
---

# Working on a NeoForge 1.21.1 mod

## Before coding
1. Read `gradle.properties`, `build.gradle` and `src/main/resources/META-INF/neoforge.mods.toml` (sometimes under `src/main/templates`). Note the mod id, the NeoForge version and the mappings.
2. Find one existing block, item or entity that is close to what you want and follow its pattern.
3. Minecraft 1.21.1 needs Java 21.

## A new block is finished only when all of this exists
- Registration, plus its `BlockItem`.
- Blockstate, block model, item model, texture.
- Loot table. Without it the block drops nothing.
- Mining tags: `mineable/pickaxe` (or axe, shovel, hoe) and, if needed, `needs_iron_tool`.
- Recipe, creative tab entry, and a name in every language file.
- Render type set in the model (`cutout`, `translucent`) if the texture has holes.

## Folder names changed in 1.21
Data folders are singular: `recipe`, `loot_table`, `advancement`, `structure`, `tags/block`, `tags/item`. The plural names of 1.20.1 are ignored without an error. In a recipe, the result uses `"id"`, not `"item"`.

## Machines and storage
- Keep the inventory on the server. The client only shows it.
- Call `setChanged()` after every change, or the content is lost when the chunk unloads.
- Expose items through capabilities so that pipes and hoppers from other mods work.
- Handle `quickMoveStack` for every slot. Return `ItemStack.EMPTY` when nothing moved, or the game can loop forever.
- Drop the content when the block is broken, once.
- Do not tick when there is nothing to do. Never scan a large area every tick.

## World generation
- Never load or generate another chunk while a chunk is generating. The server can freeze for good.
- Do not look for a structure from generation code or on the main thread with a large radius.
- Stay inside the area that the feature is allowed to write.

## Finish
Run `gradlew runGameTestServer`, then `gradlew runClient`, and look at the new content in the game. Search the log for `Missing model`, `Missing texture` and `Unable to load`.
