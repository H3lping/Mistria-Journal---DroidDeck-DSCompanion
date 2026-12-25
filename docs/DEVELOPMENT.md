# Development requirements

[Home](../README.md) · [Specifications](FEATURES.md) · [Manual tests](../TESTING.md)

## Windows integration\n\nSee [the Windows lab](../windows/README.md) and [device checklist](../TESTING.md). Only the legacy Linux reader uses a Steam launch option.\n\n## Build the Linux companion

From the repository root, run the following with Python 3 on Linux.

```sh
(cd companion && python3 -m zipfile -c ../Mistria-Journal-v0.5.0-preview.1-Linux.ddcompanion companion.json game page)
python3 -m zipfile -t Mistria-Journal-v0.5.0-preview.1-Linux.ddcompanion
```

Keep the manifest at the archive root. Package only the 15 tracked files from a clean companion directory. Exclude runtime data and caches. Keep the initial marker at its Installed value. See [Steam setup](../README.md#install-and-set-steam-launch-options).

## Linux reader

The guarded Steam command starts the game directly if the launch script is unreadable. Otherwise it runs the script. Reader setup runs in a background subshell and scanning waits three seconds. The script starts the Python 3 reader in the background and executes the original command. Every five seconds the helper checks `FieldsOfMistria/saves` under `~/.local/share` and, when set, `$XDG_DATA_HOME`. It selects the newest matching regular file by modification time across farms and decodes the compressed vault when the selected file changes.

The helper reads saves without modifying them. It writes a local `MistriaJournal.status.json` in the game directory with timestamps, status, slot filename, counts, numeric clock fields and recognized item IDs. The journal reads it via DroidDeck’s game file bridge. The snapshot can persist after exit. No network listener is required.

The page divides elapsed seconds from `date` or `header.calendar_time` by 86,400, rounds down and wraps every 112 days. Day zero is Spring 1. Conflicting dates fall back to manual. Museum progress uses saved item IDs. Pocket detection reads player inventory. Chest detection looks for chest-related records and nested inventories and may miss storage formats.

Preserve the package ID, manual storage key, touch calendar and compact header. Avoid native dropdowns because they crashed an early Thor session.

## Research before changing the layout

1. Review current [DroidDeck companion documentation](https://github.com/Droid-Deck/DroidDeck/blob/main/docs/development/bottom-screen-companion-api.md), the [official template](https://github.com/Droid-Deck/DroidDeck-Companion-Template) and [published examples](https://github.com/Droid-Deck/DroidDeck-Companions).
2. Check AYN’s current specifications for the Thor lower display and manufacturer specifications for other target devices. Record the source URL, model, date checked, physical resolution and aspect ratio. Review relevant Android WebView guidance and device reports.
3. Measure the space DroidDeck actually gives the page at the chosen Android display scale. Record usable width and height in CSS pixels separately from panel pixels. If a value is unknown, leave it unknown.
4. Document any difference between published specifications and observed behavior with build numbers and screenshots. Recheck after DroidDeck or WebView updates.

## Responsive design

- Automatically size the page to the current bottom-panel viewport. Reflow on resize, orientation change, panel reopening and wake. Account for navigation bars and insets.
- Use flexible grids and wrapping. Choose the number of columns by available space and readable content width. Collapse dense rows into a single column on narrow screens. Allow vertical scrolling on short screens.
- Keep the date, active tab and back navigation accessible. Preserve selections and scroll position when returning from item details. Avoid stretching artwork.
- Keep labels legible at normal viewing distance. Give touch targets generous spacing and aim for at least 44 CSS pixels per side where feasible. Test actual finger accuracy. Use both text and symbols for status.
- Evaluate near-square, 4:3, 16:10 and 16:9 viewports, larger text and the smallest observed panel. Confirm long names, final rows and controls fit. Record simulations separately from hardware results.
- Keep rendering inexpensive. Avoid background polling for manual pages, pause unnecessary work when hidden and compare performance to the same scene with the companion off.

## Data and integration

Keep guide records separate from the presentation and user progress in future revisions. Use stable item IDs so a renamed entry or sort change cannot move a donation. Keep source URLs, verification dates, applicable game builds and uncertainty with the records. Verify disputed details in game before treating them as confirmed.

Keep the manual guide usable offline. Save only companion preferences and progress locally where supported. Explain storage failures and preserve existing records across updates. Keep cloud synchronization and changes to game saves outside the project.

Investigate live information separately using [NPC Studio’s SDK](https://github.com/NPC-Studio/mistria-sdk) and current modding documentation. Confirm runtime and game version compatibility before choosing an integration. Require a read-only approach, request only necessary access and keep manual controls available if data is missing or stale.

## Release review

Record changes in the changelog, review AI and third-party attribution, confirm asset permissions, and link actual test reports. Publish only verified compatibility claims. Keep a future installable package separate from documentation and source files. The maintainer decides when to publish and how to handle licensing.

## Map implementation

The illustrated backgrounds use a 960 × 512 coordinate space. Keep touch anchors in `places.js` aligned with both PNGs. The reader returns an allowlisted area ID when available. Schedule data in `routes.js` is independent of the player marker. Avoid presenting estimates as measured movement.
