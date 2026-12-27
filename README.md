# Mistria Journal for DroidDeck

Mistria Journal puts a **Fields of Mistria** companion on your handheld’s lower touchscreen. Keep playing on the top screen while you find a villager, check a gift or see what to bring for a request. The game HUD stays in place.

[**Download v0.7.0 for Windows**](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases/download/v0.7.0/Mistria-Journal-v0.7.0-Windows.ddcompanion) · [SHA-256](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases/download/v0.7.0/Mistria-Journal-v0.7.0-Windows.ddcompanion.sha256) · [Release notes](RELEASE.md) · [Setup](#setup)

## Features

- **Today** tracks birthdays, the calendar and seasonal finds.
- **Villagers** shows where people are, their gift preferences and whether you’ve talked or given a gift today.
- **Museum** tracks 409 entries across four wings and suggests donations from your supplies.
- **Map** follows your area across ten illustrated views. Tap a building to see who’s inside.
- **Quests** pairs the active journal with objectives, requester links, materials, rewards and available festival dates.
- **Supplies** checks pockets and recognizable chest items. Saved counts stay separate from live inventory.

## Showcase

These screenshots show the companion running with sample data. Select an image to enlarge it.

### Today

| Upcoming birthdays and seasonal finds | Browse any day of the year |
| :---: | :---: |
| <a href="docs/showcase/today.png"><img src="docs/showcase/today.png" width="315" alt="Upcoming birthdays and seasonal finds"></a> | <a href="docs/showcase/calendar.png"><img src="docs/showcase/calendar.png" width="315" alt="Browse any day of the year"></a> |

### Villagers

| Locations and daily interactions | Gift ideas for Celine |
| :---: | :---: |
| <a href="docs/showcase/villagers.png"><img src="docs/showcase/villagers.png" width="315" alt="Locations and daily interactions"></a> | <a href="docs/showcase/gifts.png"><img src="docs/showcase/gifts.png" width="315" alt="Gift ideas for Celine"></a> |

### Museum

| Donation progress by collection | Spring Ocean checklist |
| :---: | :---: |
| <a href="docs/showcase/museum.png"><img src="docs/showcase/museum.png" width="315" alt="Donation progress by collection"></a> | <a href="docs/showcase/collection.png"><img src="docs/showcase/collection.png" width="315" alt="Spring Ocean checklist"></a> |

### Map

[Open the full ten-map atlas](docs/maps.png)

| Mistria and its buildings | Beach and Lighthouse |
| :---: | :---: |
| <a href="docs/showcase/town.png"><img src="docs/showcase/town.png" width="315" alt="Mistria and its buildings"></a> | <a href="docs/showcase/beach.png"><img src="docs/showcase/beach.png" width="315" alt="Beach and Lighthouse"></a> |

### Quests

| Story objectives and progress | Hay request and saved chest count |
| :---: | :---: |
| <a href="docs/showcase/quest.png"><img src="docs/showcase/quest.png" width="315" alt="Story objectives and progress"></a> | <a href="docs/showcase/request.png"><img src="docs/showcase/request.png" width="315" alt="Hay request and saved chest count"></a> |

### Supplies and settings

| Hotbar items and quantities | Connection and data checks |
| :---: | :---: |
| <a href="docs/showcase/pockets.png"><img src="docs/showcase/pockets.png" width="315" alt="Hotbar items and quantities"></a> | <a href="docs/showcase/diagnostics.png"><img src="docs/showcase/diagnostics.png" width="315" alt="Connection and data checks"></a> |

## Setup

Development hardware and game version · AYN Thor Max, DroidDeck v0.9, Proton 11 ARM64, Windows Steam build of Fields of Mistria **1.0.9** (App ID 2142790). The game displays “Modified” while the companion mod is active. See the [test record](TESTING.md) for coverage.


1. Close the game. Select the Windows Steam build and Proton 11 ARM64 in DroidDeck. Disable the older Linux companion and remove only its journal-specific launch wrapper if previously configured. Preserve unrelated Steam options.
2. Choose the Windows .ddcompanion asset from [Releases](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases). Keep the file packaged. Open Companion → Packages → All companions and import it.
3. Enable Mistria Journal for Fields of Mistria and launch normally. The first setup needs the runtime download and temporary disk space for the game copy.
4. Load a farm. Open Map and check that the live area matches the upper screen. Use Find me to resume following after browsing.

No Windows launch options or desktop steps are needed. The package keeps the Windows lab ID for upgrades. With the game closed, import the new package and check Settings → Diagnostics for v0.7.0. The mod helper now runs without a console window to prevent the black screen seen during launch. Disable the companion with the game closed to return to normal startup. The [older native Linux setup](docs/LINUX-0.5.md) has separate instructions.

## Reading chest results

If a request needs five Hay and the last save recorded six, the quest shows **Chest · last save ×6**. That count can lag behind a transfer. Some chests may be unavailable even while open. A missing match doesn’t mean your chest is empty.

[Features and limits](docs/FEATURES.md) · [Troubleshooting](TESTING.md) · [Development](docs/DEVELOPMENT.md) · [Changes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Tasks](TODO.md) · [Credits](CREDITS.md) · [Report an issue](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/issues)

Helping maintains and tests this unofficial fan project. OpenAI’s ChatGPT (Codex) generated code and documentation. See the [MIT license](LICENSE) and third-party notices.
