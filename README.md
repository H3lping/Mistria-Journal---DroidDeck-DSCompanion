# Mistria Journal

An unofficial second-screen guide for **Fields of Mistria** on DroidDeck. Browse gifts and track museum donations while the game’s HUD and hotbar stay on the upper screen.

**Helping** created the project, directs features and handles device testing and releases. **OpenAI’s ChatGPT (Codex) generated the companion code, experimental save reader and documentation.** See [Credits](CREDITS.md).

## Which build should I use?

| Build | Purpose | Evidence |
| --- | --- | --- |
| 0.2.2 | Manual journal and game-directory check | AYN Thor Max reported 4/4 small files readable. No save reader. |
| 0.3.0 preview 1 | Experimental Windows/Proton launch helper and save-based updates | Thor opened the journal and read 4/4 setup files. The helper remained at Waiting for helper. |
| 0.3.0 preview 2 | Startup diagnostics and a local fallback for save updates | Experimental. Handheld verification pending. |

**Current test** — Use Preview 2 with the Windows build under Proton. Fully exit the game before installing. Launch again, open Check, tap Run check and capture the top status card after 15 seconds. A 4/4 result covers game configuration files only.

This repository update contains documentation. The installable file has the extension `.ddcompanion`. The documentation ZIP cannot be installed in DroidDeck.

## Try the journal

1. Close the game. Place the companion file in `Download/DroidDeck/Companions/`.
2. Open **Companion → Packages → All companions** in DroidDeck Preview. Import the package and enable it for Fields of Mistria.
3. Start the game. Use **Today** for birthdays, seasonal targets and pins. **Friends** lists birthdays and selected gifts. **Museum** tracks 20 crops across four seasons. Tap an item for tips, star it to pin it or tap its status to record a donation locally.
4. Tap the date to open the touch calendar. Manual entries remain local. The journal does not manage Steam Cloud.

## Before trying the preview

This build installs a Windows x64 executable called `MistriaJournal.exe` beside the game. DroidDeck launches the helper, which starts the original game and watches local save files. Preview 2 also updates a small status file in the game folder with the slot number, estimated date, counts and recognized donated crop IDs. It does not replace the original executable on disk. Use the Windows game build under Proton. Native Linux support is unverified.

Open **Check** after saving normally. Compare the estimated date, slot and crop count with your game. **Follow newest save** shows a temporary view of saved progress and refreshes after a save changes. The newest file can belong to a different farm. Unsaved changes are invisible. Choose **Return to manual** to restore your manual journal. Following is opt-in each session.

If the game fails to launch, switch the companion **Off** in game settings, restart normally and reimport 0.2.2 if desired. Keep the old package available. No save edits or save uploads are required.

## More information

- [Testing and troubleshooting](TESTING.md)
- [Features and limitations](docs/FEATURES.md)
- [Development and data handling](docs/DEVELOPMENT.md)
- [Roadmap](ROADMAP.md) and [changelog](CHANGELOG.md)

Use Issues for device reports, bugs, data corrections or feature ideas. Please omit personal details and save files. No license has been selected.
