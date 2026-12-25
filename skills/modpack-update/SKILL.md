---
name: modpack-update
description: "Update a CurseForge modpack safely: change mod versions, find conflicts, test and export. Use when a pack must be updated, crashes at launch or needs a mod added or removed."
---

# Updating a modpack

1. **Save.** Copy the instance and keep the last published zip.
2. **List.** Read `manifest.json`: Minecraft version, loader version, and each `projectID` and `fileID`. Compare the list with the previous version.
3. **Change little at a time.** Update the loader, then libraries, then the other mods. Start the game between groups.
4. **Check dependencies.** Each mod must have a file for the same Minecraft version and loader, and its required libraries.
5. **Read the first error.** In a crash, look for the first `Caused by` and the first mod id in the trace. Later errors are often only consequences. If nothing is clear, remove half of the mods, test, and repeat.
6. **Keep old worlds alive.** Removing a mod deletes its blocks and items. If you must do it, write it at the top of the changelog.
7. **Test three times.** A new world, a copy of an old world, and a dedicated server.
8. **Export.** The zip holds the manifest, `overrides` with your own configs, and nothing personal: no logs, saves, accounts or screenshots.

## Mods inside the zip
Only put a jar in `overrides/mods` if its licence and the rules of the site allow it. Mods from CurseForge belong in the manifest.
