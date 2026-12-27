# Mistria Journal roadmap

Updated 27 December 2026 · Helping

## v0.6.1 · Windows foundation

The Windows package includes ten illustrated maps, live room and hotbar updates, villager interactions, museum tracking and a silent startup helper. The [Linux preview](docs/LINUX-0.5.md) remains available separately. See [test coverage](TESTING.md) and [open tasks](TODO.md).

## v0.7.0 · Quests on main

The read-only journal groups active quests and requests, reports stages and compares material needs with available stock. A missing connection has a different display from an empty journal. [Follow-up tests](TODO.md) cover chest readings and actual quest transitions.

## v0.8 · Journal interface

Build a touch-friendly illustrated journal. Prioritize Today, Villagers, Museum and Quests. Keep the existing illustrated map style and top-screen HUD. Preserve the gift discovery toggle and two-page Villagers design with independent scrolling. Put technical source tags behind a Settings toggle while keeping warnings for stale data. Explore in-memory sprites and portraits from the local game only. Release them at shutdown and never cache or redistribute game art.

## v0.9 · Polish

Check performance, battery use, touch targets, suspend and resume, save switching, disconnects, upgrades and removal. Correct inaccurate map landmarks and links without redesigning the map.

## v1.0 · Distribution

Verify clean installation, recovery and removal. Prepare a separate DroidDeck catalog submission for approval. Investigate native Linux support independently if automatic setup is viable.

## Deferred work

Live chest contents, direct daily counters, dating and marriage fields, advanced diagnostics and precise outdoor coordinates remain areas for further testing. Keep saved supplies and inferred statuses clearly labeled.
