# Development requirements

[Home](../README.md) · [Specifications](FEATURES.md) · [Manual tests](../TESTING.md)

## Preview design

The helper launches FieldsOfMistria.exe with the original arguments. It checks the newest numbered save under %LOCALAPPDATA%/FieldsOfMistria/saves every five seconds while the game runs. It reads the compressed vault, extracts gamedata and matches museum_progress against crop IDs. The date estimate assumes t2_world_facts.season counts seconds from Spring 1. Verify this assumption on real saves.

Only a slot filename, status, date estimate, donation count and recognized crop IDs go to the token-authenticated DroidDeck listener on 127.0.0.1 port 32746. No player names or raw saves are transmitted. The helper has ordinary game-process access. Its file operations on saves are read-only.

Preserve the package ID, manual storage key, slim header and touch-only calendar. Avoid native dropdowns because they crashed the original Thor session. Keep the game HUD unchanged. The 538 × 405 measured viewport is one test case.

Preview 2 accepts the local port supplied by DroidDeck. It also refreshes a staged MistriaJournal.status.json in the game directory with the snapshot and startup status. This file may remain until the package is disabled. The journal ignores markers older than 15 seconds. A fresh socket message takes priority. This does not provide access to unsaved game state.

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
