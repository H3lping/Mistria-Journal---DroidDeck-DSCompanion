# Mistria Journal for DroidDeck

A second-screen companion for *Fields of Mistria*. The game HUD stays on the top screen.

| Build | Game | Status |
| --- | --- | --- |
| [Windows integration lab](windows/README.md) | Windows through Proton | Development only. Automatic installation and live coordinates require hardware verification. |
| [Linux Preview 1](#linux-preview-1) | Native Linux | Earlier versions tested on an AYN Thor Max. Requires the legacy launch option below. |

**The Windows lab targets DroidDeck’s built-in Packages flow.** Enable the package and launch normally. It uses a package-managed executable redirect and needs no custom Steam launch options on a clean installation. Do not combine it with the Linux reader or use the old script for Windows. The lab has no official catalog listing. Keep your working setup until the Windows checks and [device tests](TESTING.md) pass.

[Build results](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/actions/workflows/droiddeck.yml) · [Roadmap](ROADMAP.md) · [Credits](CREDITS.md)

## Linux Preview 1

**v0.5.0 Preview 1 · Native Linux build of Fields of Mistria · Steam app 2142790**

> **Upgrading?** Replace the old Steam launch option with the [guarded command below](#install-and-set-steam-launch-options). It lets Steam start the game directly if the script is absent or unreadable.

[Download Preview 1 for Linux](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/raw/main/downloads/Mistria-Journal-v0.5.0-preview.1-Linux.ddcompanion) · [Releases](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases) · [Testing and troubleshooting](TESTING.md) · [Changelog](CHANGELOG.md)

Mistria Journal puts an interactive map, birthdays, gift ideas and missing museum donations on the lower touchscreen. The entire game HUD stays on the top screen.

**Tested on an AYN Thor Max with DroidDeck Preview.** Earlier builds read the saved date, pocket items and museum progress. This map preview has passed simulated tests. Touch navigation and saved-area detection still need hardware testing. Use the native Linux game build. Windows and Proton are outside this preview’s scope.

## Explore the map

![Original illustrated valley background](companion/page/valley.png)

Tap **Map** to explore the valley. Switch to **Town** for a closer view, use **+** and **−** to zoom, drag to pan and tap **Fit** to reset. Tap a landmark to pin it or browse missing seasonal donations nearby. Tap the center button to look up a friend or change the hour.

The two maps are original illustrations. Friend positions are fair-weather schedule estimates with partial coverage for 24 of 34 profiles. The saved marker shows a recognized area from the newest save. Live player and NPC movement is unavailable.

## Install and set Steam launch options

1. Fully exit Fields of Mistria. Download **`Mistria-Journal-v0.5.0-preview.1-Linux.ddcompanion`** using the download link above or the release assets. Leave it packaged. GitHub’s automatic source archives are for development.
2. Place the file in `Download/DroidDeck/Companions/`. In DroidDeck Preview, open **Companion → Packages → All companions**, import the file and enable it for Fields of Mistria. Allow game file reads.
3. Use the **native Linux game**. In Steam, open **Library → Fields of Mistria → Properties → General → Launch Options**. Keep a copy of any existing options. Replace the old journal line with this single line.

```sh
sh -c 'if [ -r ./mj-start.sh ]; then exec sh ./mj-start.sh "$@"; else exec "$@"; fi' -- %command%
```

4. Launch from Steam through DroidDeck. Open the companion and tap **⚙**. Look for **Linux reader**, **Save read** and the expected saved date. The Linux environment needs Python 3 for save tracking.

If the script is missing, Steam starts normally without automatic tracking. Re-enable the package with the game closed, then check **⚙ → Run check** for OK beside both files. Restore your previous options if uninstalling permanently.

## Using the journal

| View | What to try |
| --- | --- |
| Today | Tap the next birthday for gift ideas. See missing donations available this season. Year-round entries stay in Museum, even when starred. |
| Friends | Tap any of 34 profiles to see 10 loved and 20 liked gifts. Green means pocket, blue means chest and yellow means both. Watch for the museum reminder before giving one away. |
| Museum | Browse 409 entries in 82 sets across Flora, Fish, Insects and Archaeology. Green marks donated items. Yellow marks saved items ready to donate. Tap a name for tips. |
| Map | Jump from friend profiles and museum tips to mapped locations. Select the museum to open Ready to donate. |
| ⚙ | Check the selected save, inspect inventory matches and switch date and museum tracking independently. Tap the header date to return to Auto after browsing manually. |

**Save tracking is experimental.** The reader follows the most recently modified matching save across all farms. Unsaved pickups, donations and date changes won't appear. An unverified chest or missing highlight cannot prove you lack an item. Manual tracking remains available.

The reader writes a small local status file in the game folder. It leaves saves untouched and does not handle cloud sync. Please omit saves, status files and identifying details from public reports.

## Project

**Helping** created and maintains the project, directs features, tests on hardware and handles releases. **OpenAI’s ChatGPT (Codex) generated the companion code, Linux reader and documentation.**

[Source](companion/) · [Development](docs/DEVELOPMENT.md) · [Features](docs/FEATURES.md) · [Roadmap](ROADMAP.md) · [Credits and data sources](CREDITS.md)

Unofficial fan project. See the existing [MIT license](LICENSE) and [third-party credits](CREDITS.md).
