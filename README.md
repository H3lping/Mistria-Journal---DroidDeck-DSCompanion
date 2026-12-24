# Mistria Journal for DroidDeck · Linux

**v0.4.0 Preview 2 · Native Linux build of Fields of Mistria · Steam app 2142790**

> **Upgrading?** Replace the old Steam launch option with the [guarded command below](#install-and-set-steam-launch-options). It lets Steam start the game directly if the script is absent or unreadable.

[Releases](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases) · [Testing and troubleshooting](TESTING.md) · [Changelog](CHANGELOG.md)

Mistria Journal puts birthdays, gift ideas and missing museum donations on the lower touchscreen. The entire game HUD stays on the top screen.

**Tested in DroidDeck Preview on an AYN Thor Max.** Earlier Linux previews successfully read local saves and matched the player's museum crop donations. Helping confirmed that the guarded command restored startup. Preview 2 has passed local launch tests and still needs device verification. The expanded museum, automatic date rollover and inventory highlights still need confirmation on hardware. This package targets native Linux. Windows and Proton are outside its scope.

## Install and set Steam launch options

1. Fully exit Fields of Mistria. Download **`Mistria-Journal-v0.4.0-preview.2-Linux.ddcompanion`** from the release assets. Leave it packaged. GitHub’s automatic source archives are for development.
2. Place the file in `Download/DroidDeck/Companions/`. In DroidDeck Preview, open **Companion → Packages → All companions**, import the file and enable it for Fields of Mistria. Allow game file reads.
3. Use the **native Linux game**. In Steam, open **Library → Fields of Mistria → Properties → General → Launch Options**. Keep a copy of any existing options. Replace the old journal line with this single line.

```sh
sh -c 'if [ -r ./mj-start.sh ]; then exec sh ./mj-start.sh "$@"; else exec "$@"; fi' -- %command%
```

4. Launch from Steam through DroidDeck. Open the companion and tap **⚙**. Look for **Linux reader**, **Save read** and the expected saved date. The Linux environment needs Python 3 for save tracking.

If the script is missing, Steam starts normally without automatic tracking. Re-enable the package with the game closed, then check **⚙ → Run check** for P2 beside both files. Restore your previous options if uninstalling permanently.

## Using the journal

| View | What to try |
| --- | --- |
| Today | Tap the next birthday for gift ideas. See missing donations available this season. Year-round entries stay in Museum, even when starred. |
| Friends | Tap any of 34 profiles to see 10 loved and 20 liked gifts. Green labels show recognized items in saved pockets or chests. Watch for the museum reminder before giving one away. |
| Museum | Browse 409 entries in 82 sets across Flora, Fish, Insects and Archaeology. Filter missing items, open a set and tap a name for acquisition tips. |
| ⚙ | Check the selected save, inspect inventory matches and switch date and museum tracking independently. Tap the header date to return to Auto after browsing manually. |

**Save tracking is experimental.** The reader follows the most recently modified matching save across all farms. Unsaved pickups, donations and date changes won't appear. An unverified chest or missing highlight cannot prove you lack an item. Manual tracking remains available.

The reader writes a small local status file in the game folder. It leaves saves untouched and does not handle cloud sync. Please omit saves, status files and identifying details from public reports.

## Project

**Helping** created and maintains the project, directs features, tests on hardware and handles releases. **OpenAI’s ChatGPT (Codex) generated the companion code, Linux reader and documentation.**

[Source](companion/) · [Development](docs/DEVELOPMENT.md) · [Features](docs/FEATURES.md) · [Roadmap](ROADMAP.md) · [Credits and data sources](CREDITS.md)

Unofficial fan project. No project license has been selected.
