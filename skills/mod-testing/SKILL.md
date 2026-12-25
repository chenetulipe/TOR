---
name: mod-testing
description: "Test a Minecraft mod before a release: automatic game tests, item duplication, world freezes, old worlds, a real server and a real client. Use before publishing or after a risky change."
---

# Testing a Minecraft mod

A build that compiles proves very little. Run these checks from fastest to slowest.

1. **Game tests.** Write one test per machine, recipe type, boss phase and fixed bug. Run `gradlew runGameTestServer`. The server stops with an error if a required test fails.
2. **Duplication.** In a test, open every menu and send thousands of random clicks (left, right, shift, number keys, drop). Count the items before and after. Also break a machine while its menu is open, and use hoppers on every side.
3. **Freezes.** On a dedicated server, generate many chunks around each structure in every dimension, with a time limit for each area. If the server stops answering, take a thread dump with `jstack <pid>` and read the `Server thread`.
4. **Old worlds.** Make a world with the previous version that holds every block, and every item in chests. Open it with the new version and check that each one is still there. Never remove or rename a registered id without a remapping.
5. **Real client.** Join the server with a normal client, not only the development one. Mixins, access transformers and class names can behave differently in the released jar.
6. **In a modpack.** Start the mod inside at least one large pack.

## Rules
- Test the exact jar that you will publish.
- Use a copy of a world, never the only one.
- When a player reports a bug, first write a check that fails, then fix it.
- Say what was not tested. "It starts" and "it was played" are two different things.
