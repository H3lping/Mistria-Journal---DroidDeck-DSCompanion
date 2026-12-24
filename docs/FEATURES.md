# Feature specifications

[Overview](../README.md)

## Available now

Today, Friends, calendar, four seasonal museum crop sets, missing-only filtering, acquisition hints, pins and reversible manual donations. Birthday and gift coverage is partial. The calendar uses touch buttons. Chores and the standalone calculator were removed.

The preview adds an optional saved-data view. It can estimate a date and match the 20 known crops. Manual marks remain independent. Missing fields fall back to manual values. The current game HUD stays on the upper screen.

## Museum expansion goals

The following goals include existing behaviors to preserve and features still to develop. Only seasonal crop sets are included so far.



**Player question** — What am I missing this season, and where can I get it?

1. Open **Museum** for donated counts, totals and completion percentages across the museum and each category. Include Flora, Fish, Insects and Archaeology. Verify current in-game labels and membership before populating the guide.
2. Tap **Flora → Spring Crops** to see that collection’s exact requirements, donation state and remaining count. Keep the full list accessible after completion.
3. Tap an item name to open its acquisition guide. Return to the same collection, filters and scroll position. Keep the donation checkbox separate so reading a guide cannot mark an item.
4. Mark an item after donating it in game. Undo mistakes with a second tap. Recalculate collection, category and museum totals immediately. Pinning or acquiring an item never counts as donating it.
5. Pin missing items to Today as a gathering or shopping list. Give pinned items a direct route back to their guide. Allow unpinning without changing donation history.

### Acquisition information

| Item type | Information to show when relevant and verified |
| --- | --- |
| All items | Name, collection, seasons, exact area, acquisition method, time, weather, prerequisites and optional permitted image |
| Crops | Seed vendor, price, unlock, growth days, repeat harvests and last viable planting day |
| Forage | Region, habitat, landmarks and seasonal restrictions |
| Fish | Water type, location, shadow size, conditions and equipment |
| Insects | Habitat, time window, weather and capture method |
| Archaeology | Dig site, mine floor or area, tools and other discovery conditions |

Present alternatives separately when an item has multiple sources. Distinguish unknown conditions from unrestricted availability. Include the relevant game version and a source for corrections.

### Seasonal planning

- **Missing only** hides checked entries without changing total requirements.
- **Available this season** uses the manually selected season and includes multi-season items only once. Flag weather, time and unlock requirements. This view cannot infer current weather or player unlocks.
- **Season ending soon** highlights approaching deadlines and distinguishes a final planting opportunity from a missed window. Keep other acquisition routes visible if a crop cannot mature in time.
- **Pinned** shows chosen targets. Keep pins and donation history independent of daily chores. An empty result should explain which filters are active and how to clear them.

### Acceptance scenarios for a future build

- Open Spring Crops, inspect a guide and go back. No donation count changes.
- Mark one missing donation, switch seasons and return. Counts increase once, persist through filtering and return to their prior values after undo.
- Combine seasonal and missing filters. A donated item disappears while a conditional item still shows its requirements. Clearing filters restores the full collection.
- Pin an item and advance a day. Confirm the pin remains and the new day has its own chores. Close and reopen to check local persistence. Warn clearly if storage is unavailable.
- Verify every bundle and count against the target game build. Use no placeholder totals as real completion data.

## Other proposals

Expand crop and villager coverage, add an About page with AI attribution and investigate optional live date, weather, museum donations, map, NPC positions, inventory, equipment, friendship hearts and quests. Live features depend on verified access to the game or compatible data. Keep all manual functions available independently.
