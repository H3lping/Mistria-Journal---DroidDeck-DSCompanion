# Windows test record

[Installation](README.md#setup) · [Features](docs/FEATURES.md)

| Component | Test evidence |
| --- | --- |
| Device | AYN Thor Max, DroidDeck, dual screen |
| Game | Fields of Mistria, Steam Windows build, app 2142790 |
| Game version | 1.0.9 (Modified with Journal) |
| Compatibility tool | Proton 11 ARM64 |
| DroidDeck version | v0.9 release and earlier Preview 0.8.0085 (7073a22) |
| Companion | v0.6.1 based on Lab 6.19 with the Lab 6.18 startup fix |

Earlier Thor observations include 34 room names, 54 matching donations on the test farm, a salmon leaving the hotbar and inferred conversations for Reina and Celine. These counts describe one farm. Lab 6.11 browser tests covered navigation, following, manual browsing and return to player. Simulated flags changed independently of the map.

## Stable release verification

On DroidDeck v0.9, Lab 6.17 could show a black screen after the preparation console closed. Helping confirmed that Lab 6.18 started normally from game mode with Proton 11 ARM64. Both executables in v0.6.1 match that build byte for byte. Helping reviewed the Lab 6.19 map artwork.

Local tests covered launcher staging and fallback with fixture executables, independent talk and gift flags, tool names, inventory changes, and 30 simulated player locations with 522 room-name cases at 405 × 350, 538 × 405 and 720 × 540. The Lighthouse is a selectable landmark. No separate live interior is claimed. These checks do not establish every in-game room alias or exact terrain. The final repack has not had a separate hardware run.

## Optional gameplay checks

Launch the game and check that the live clock advances.

1. Open Map in the Narrows, cross into town and verify the local view changes. Browse another map and tap Find me.
2. Choose one villager with both interactions available. Talk, close dialogue and check the talk indicator. Give a gift and check that both actions are marked.

Local simulations verified daily resets with either update order. Separate save fixtures covered a new save and an overwrite. Overnight play was not tested on hardware.

## Troubleshooting

If only saved data appears, check the selected Windows build, Proton, package and enabled companion. Existing mods can cause saved-only fallback. Keep existing mods intact. If startup fails, disable the companion and check ordinary launch. If a different farm appears, treat saved supplies as unverified. Report game, Proton, DroidDeck and journal versions with the observed behavior. Omit tokens, personal paths and save files.
