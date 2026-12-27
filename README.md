# Mistria Journal for DroidDeck

**v0.6.1 · Windows Steam build of Fields of Mistria · Proton 11 ARM64 · AYN Thor Max**

[Download Mistria Journal for Windows](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases/download/v0.6.1/Mistria-Journal-v0.6.1-Windows.ddcompanion) · [Checksum](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases/download/v0.6.1/Mistria-Journal-v0.6.1-Windows.ddcompanion.sha256) · [Release notes](RELEASE.md)

Tested on AYN Thor Max with DroidDeck v0.9 and Proton 11 ARM64 using the Windows Steam release of Fields of Mistria 1.0.9 (App ID 2142790). The game displays “Modified” while the Journal mod is active. Earlier testing used DroidDeck Preview 0.8.0085 (7073a22).

Mistria Journal puts the map, villagers, birthdays, gifts and museum checklist on the lower touchscreen. The game HUD stays on top.

## Setup

1. Close the game. Select the Windows Steam build and Proton 11 ARM64 in DroidDeck. Disable the older Linux companion and remove only its journal-specific launch wrapper if previously configured. Preserve unrelated Steam options.
2. Choose the Windows .ddcompanion asset from [Releases](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases). Keep the file packaged. Open Companion → Packages → All companions and import it.
3. Enable Mistria Journal for Fields of Mistria and launch normally. The first setup needs the runtime download and temporary disk space for the game copy.
4. Load a farm. Open Map and check that the live area matches the upper screen. Use Find me to resume following after browsing.

No Windows launch options or desktop steps are needed. The package keeps the Windows lab ID for upgrades. With the game closed, import the new package and check Settings → Diagnostics for v0.6.1. The mod helper now runs without a console window to prevent the black screen seen during launch. Disable the companion with the game closed to return to normal startup. The [older native Linux setup](docs/LINUX-0.5.md) has separate instructions.

## Using the journal

[View all ten maps](docs/maps.png) · [Report a problem](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/issues)

![Illustrated valley overview](windows/page/valley.png)

- **Today** shows the calendar, birthdays and seasonal collection suggestions.
- **Villagers** shows reported rooms, friendship points and daily gift and conversation status. An asterisk marks an inference from availability flags. Saved chest matches can lag behind gameplay.
- **Museum** tracks donations and supports saved or manual fallback when a complete live checklist is unavailable.
- **Map** opens the reported area. Tap an exit to browse, Valley for the overview or Find me to follow again. Locations indicate a room or area. Manual hours use schedule estimates.
- **Settings** keeps technical information under Diagnostics.

See [Features](docs/FEATURES.md), [Testing and troubleshooting](TESTING.md), [Development](docs/DEVELOPMENT.md), [Changes](CHANGELOG.md), [Roadmap](ROADMAP.md), [Tasks](TODO.md) and [Credits](CREDITS.md).

Helping maintains and tests the project. OpenAI’s ChatGPT (Codex) generated code and documentation. This unofficial fan project is distributed under the [MIT license](LICENSE) with separate third-party notices.
