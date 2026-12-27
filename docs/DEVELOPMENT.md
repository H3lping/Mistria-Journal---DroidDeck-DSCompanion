# Windows package and release process

[Testing](../TESTING.md) · [Credits](../CREDITS.md)

DroidDeck stages MJ and redirects FieldsOfMistria.exe to MJ/JournalLauncher.exe. The manifest pins Microsoft’s Windows x64 .NET runtime 10.0.16 by SHA-256. Proton 11 ARM64 is the tested compatibility layer. The launcher stages a temporary game copy, applies the journal bridge and relays numeric data using the DroidDeck token over loopback port 26791. Saved data can remain available when live staging fails. Normal shutdown attempts cleanup. A forced exit can leave temporary files.

Keep companion.json at the archive root alongside game and page. Preserve the package ID for upgrades. Keep the game-files read permission limited to the setup check. Retain the source and notices for the exact shipped dependencies.

## Source and checks

The Windows source is in `windows/`. The legacy Linux preview remains in `companion/`. Run these checks from the repository root on Linux with Python 3.12, Node, Playwright and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
node windows/test.cjs
python windows/test_integration.py
node windows/locations.cjs
python windows/locations.py
```

## Quest data

The game bridge sends compact quest IDs and stage values. Keep the ID mapping in Journal.gml synchronized with guide7.js. The save reader filters item IDs and returns separate quantity maps for quest supplies. The shared name lookup in index.html supports gift and quest aliases. Run the tests after changing any of these tables.

The v0.7.0 distribution retains the earlier Windows bootloader and runtime with the Python 3.12 save reader rebuilt from source. Its release workflow verifies the manifest and checksum, creates a regular release and downloads both assets again for comparison.

## Windows build

Use Python 3.12, PyInstaller 6.16.0 and the .NET 10 SDK on Windows x64. Check out [MOMI](https://github.com/Garethp/Mods-of-Mistria-Installer) and [DroidDeck Companions](https://github.com/Droid-Deck/DroidDeck-Companions) at the exact MOMI and CATALOG commits in `windows/build.py`. Run `python windows/build.py path/to/momi path/to/catalog`. The package and checksum go to `windows/out/review/`.

Keep the launcher windowless and Apply as WinExe. The release preserves the tested helper with its PE subsystem set to Windows GUI. Source rebuilds use WinExe for the same behavior and may produce different bytes. Check the distributed archive with the published checksum.
