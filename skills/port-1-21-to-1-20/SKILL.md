---
name: port-1-21-to-1-20
description: "Port a Minecraft mod from NeoForge 1.21.1 to Forge 1.20.1 and keep both versions in step. Use for any port or when one version has a bug that the other does not."
---

# Porting NeoForge 1.21.1 to Forge 1.20.1

Keep one version as the source of truth. Generate the other with a script that rewrites the code and the data, and keep a small folder of files written by hand for what cannot be converted. Fix bugs in the source version, then generate again. Never edit the generated folder.

## Code
| 1.21.1 | 1.20.1 |
|---|---|
| Java 21 | Java 17 |
| `ResourceLocation.fromNamespaceAndPath(a, b)` | `new ResourceLocation(a, b)` |
| `NeoForge.EVENT_BUS` | `MinecraftForge.EVENT_BUS` |
| `DeferredBlock`, `DeferredItem`, `DeferredHolder` | `RegistryObject` |
| Data components on the stack | NBT on the stack |
| `isSameItemSameComponents` | `isSameItemSameTags` |
| `saveAdditional(tag, registries)` | `saveAdditional(tag)` |
| `loadAdditional(tag, registries)` | `load(tag)` |
| `defineSynchedData(builder)`, `builder.define` | `defineSynchedData()`, `entityData.define` |
| `MapCodec` for blocks | not needed |
| `BlockBehaviour.Properties.ofFullCopy` | `Properties.copy` |
| `igniteForSeconds` | `setSecondsOnFire` |
| `saturationModifier` | `saturationMod` |
| `DeferredSpawnEggItem` | `ForgeSpawnEggItem` |

## Data
| 1.21.1 | 1.20.1 |
|---|---|
| `META-INF/neoforge.mods.toml` | `META-INF/mods.toml` |
| `recipe`, `loot_table`, `advancement`, `structure` | `recipes`, `loot_tables`, `advancements`, `structures` |
| `tags/block`, `tags/item` | `tags/blocks`, `tags/items` |
| Recipe result `"id"` | Recipe result `"item"` |
| Common tags `c:` | Common tags `forge:` |
| Enchantments are data files | Enchantments are Java classes |

## Easy to miss
- Item attributes and tool damage are set in the constructor in 1.20.1.
- Some 1.21 sounds, mobs and blocks do not exist. Choose a replacement.
- Rendering code differs (vertex methods, matrices). Look at every special renderer in the game.
- NeoForge for 1.20.1 is close to Forge 1.20.1. Test the same file on it before you say it works.

## Finish
Run the same tests on both versions and compare the lists of registered blocks and items. They must match.
