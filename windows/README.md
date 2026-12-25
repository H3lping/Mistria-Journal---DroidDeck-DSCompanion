# Windows integration lab

This branch targets the Windows Steam build through Proton in DroidDeck. No automatic switch of game builds. No device compatibility claim.

## Installation design

DroidDeck stages MJ and checks the SHA-256 of the official Microsoft .NET 10 Windows x64 runtime ZIP before extracting it to MJ/runtime. The build resolves the current 10.0 runtime from Microsoft metadata and verifies its SHA-512 before writing the pinned package manifest. The source manifest is a template.

DroidDeck redirects FieldsOfMistria.exe to MJ/JournalLauncher.exe for this package. The launcher runs Apply.exe with its own private runtime against a temporary copy of the game. It forwards the original game arguments, leaves Steam launch options alone and attempts normal startup if preparation fails. Missing connection settings cause direct launch. A failure loading the launcher or a crash after startup cannot be recovered automatically.

The MMAPI script writes a small position snapshot under LocalAppData. The launcher relays selected numeric fields to 127.0.0.1 port 26791 using the DroidDeck token and sends updates from the newest matched save across profiles. The page requests game-files:read only for the user-triggered install file check. No commands are sent to the game.

Live X/Y is experimental. Calendar, museum and inventory reflect saved data. The newest file may be a different farm. Villager locations are estimates. No live quests or verified room-to-map conversion yet. The temporary copy can take significant space and time. Existing mods trigger saved-data fallback. Forced exits may leave temporary files. Resolve cleanup and simultaneous launch handling before release.

## Build and checks

[GitHub Actions](../.github/workflows/droiddeck.yml) tests the UI and Linux process harness, then builds on Windows. It uses read-only repository access and uploads a review artifact only after executable startup guards and package validation pass. No public release or upstream submission. The artifact includes the package, SHA-256 and runtime metadata. Run the [hardware checklist](../TESTING.md) before distribution.

For a local build use x64 Windows, Python 3.12, PyInstaller 6.16.0, .NET 10 SDK and the exact MOMI and catalog revisions specified in build.py. From the repository root run:

    python windows/build.py path/to/momi path/to/catalog

For independent tests use Node and Linux with Python 3.12 and free loopback port 26791:

    node windows/test.cjs
    python windows/test_integration.py
    python windows/test_package.py path/to/catalog/tools/validate.py

These tests use simulated game and mod processes, a real local socket, test saves, a mocked DOM and placeholder binaries. They cannot establish Android, Proton or game compatibility. See [credits](../CREDITS.md) for attribution.

### Installer dependency review

The helper compiles only the pinned MOMI script staging engine and TOML utilities. It includes the MMAPI framework, generates the catalog and supporting scripts, and writes only the journal and required script changes into a disposable archive. It verifies each changed entry before attempting launch. It does not process third-party mod packages or images. This is a custom subset, without the full installer’s mod lint and game compilation checks. A successful archive check cannot prove the game can execute those scripts. High and critical NuGet audit findings fail the helper build.
