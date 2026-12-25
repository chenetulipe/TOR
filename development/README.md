# Development

How T.O.R is made. The source code is not public for now.

## Versions
| Minecraft | Loader | Java |
|---|---|---|
| 1.21.1 | NeoForge | 21 |
| 1.20.1 | Forge or NeoForge | 17 |

The 1.21.1 version is the reference. The 1.20.1 version is made from it, so both have the same content.

## Before each release
1. The automatic tests pass on both versions.
2. New chunks are generated around the villages and dungeons to check that the server never freezes.
3. A world from an earlier version is opened to check that blocks and items are still there.
4. The mod is started in the modpacks that include it.
5. The changelog, the wiki and the images are updated.

## Rules of the project
- No item duplication, in menus or in machines.
- Old worlds must keep working.
- Machines share one visual style.
- Hard bosses, but every attack can be read and avoided.
- Real screenshots only.

## Help
- [Report a bug or suggest an idea](https://github.com/chenetulipe/TOR/issues/new/choose)
- [Fix a translation](../CONTRIBUTING.md)
- [Read the skills](../skills/README.md), the guides we use while working on the mod
- [Talk to us on Discord](https://discord.com/invite/9VByasRW7Q)
