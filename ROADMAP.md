# Roadmap

[Project overview](README.md) · [Feature details](docs/FEATURES.md)

## First decision

Keep v0.1.0 unchanged until the maintainer tries it on the Thor Max. Use [the test plan](TESTING.md) to capture the first failure or a complete run. If import fails, resolve that before tuning the layout. If the page opens, prioritize any controls that are unreadable, unreachable or interfere with play.

## Proposed milestones

Version numbers indicate a possible sequence. Scope and timing depend on test feedback.

| Target | Focus | Evidence to collect |
| --- | --- | --- |
| 0.2 | Import fixes and responsive layout | Screenshots, visible viewport sizes and touch checks on the Thor and other available screens |
| 0.3 | Manual museum tracker | Navigate from Flora to Spring Crops, inspect an item, mark and undo a donation, verify totals |
| 0.4 | Seasonal gathering guide | Compare missing, in-season, conditional and end-of-season items against verified sources |
| 0.5 | Expanded farm and social guides | Check crop presets, birthday coverage and gift preferences against the relevant game build |
| 0.6 | Durable journal progress | Reopen after closing, updating and suspending. Confirm pins and donations survive where supported |
| 0.7 onward | Investigate optional live data | Demonstrate reliable read-only access on a named build with a working manual fallback |
| 1.0 | Public release candidate | Record device coverage, unresolved issues, attribution and release instructions |

Local storage reliability should be investigated during the first test. Tell players whenever progress is temporary. Keep the museum usable independently of live integration.

## Outside the project

Steam Cloud configuration, save synchronization and game-save editing are outside the companion’s scope.
