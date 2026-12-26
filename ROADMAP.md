# Roadmap

[Overview](README.md)

## v0.5.0 Preview 1

The Linux preview includes the interactive valley and town maps, destination pins, partial villager schedules and links to seasonal donations. Test navigation and saved-area detection on DroidDeck. Verify chest coverage, automatic date rollover and multiple farms.

## Windows integration • first priority

- [ ] Demonstrate a clean DroidDeck package install, enable, normal launch, update, disable and removal. No manual mod install or edits to Steam settings.
- [ ] Confirm the active farm and live player movement without saving. Keep saved and live data visibly separate. Test failure recovery, startup time and disk use.
- [ ] Meet the [official contribution requirements](https://github.com/Droid-Deck/DroidDeck-Companions/blob/main/CONTRIBUTING.md) and complete the [release checks](TESTING.md) before requesting catalog review.

## Next features

- [ ] Add a Quests tab for active requests, objectives, required items, progress, deadlines and villager links. Verify quest acceptance and completion on the correct farm.
- [ ] Show live villager portraits on regional maps, indoor groups, directional exits and a return-to-player control. Preserve browsing when the player moves.
- [ ] Redesign the journal with cream pages, pastel icon tabs, portraits, hearts and gift grids. Keep the slim date header, cog and responsive touch targets. Use original or licensed art.
- [ ] Keep green donation checks and yellow ownership indicators distinct. Distinguish unavailable inventory from an item confirmed missing. Keep seasonal priorities on Today.

## Villagers tab

- [ ] Rename the Friends tab to **Villagers**. Match the two-page layout of the in-game Villagers menu.
  - [ ] On the left, show a scrollable alphabetical list with a small villager sprite beside each name, hearts, friendship progress and talk/gift indicators where available. Highlight the selected row.
  - [ ] Tap a row to update the right page without losing the list position. Include a larger portrait, birthday, occupation, relationship status and separate Loved Gifts and Liked Gifts icon grids.
  - [ ] Add a persistent **Show all gifts** toggle in Settings. When off, reveal only preferences discovered in the active farm’s save. Show locks for undiscovered gifts. If the save cannot be verified, show an unavailable notice and keep gifts hidden.
  - [ ] When on, fill both grids from the full wiki preference lists. Verify coverage and record the wiki revision. Never write discoveries to the save.
  - [ ] Highlight owned gifts with verified pocket or chest sources only for revealed items. Check that hidden preferences stay hidden across all tabs, farm changes and restarts.

## Ongoing preview testing

- Investigate a reliable read-only source for live player and villager movement. Keep the entire HUD on the top screen.
- Check the estimated schedules against in-game observations and expand coverage.
- Test touch controls on more dual-screen devices and at different display scales.

Cloud management stays with DroidDeck. No release dates are promised.
