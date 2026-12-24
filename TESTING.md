# Testing Mistria Journal

[Overview](README.md)

## Evidence so far

Helping reported working tabs, crashes when opening native dropdowns in the original build, and settings surviving a restart in a subsequent build. The original dropdowns were removed. The 0.2.2 Thor photo showed a 538 × 405 CSS viewport, app 2142790, file permission enabled and four readable files. The reported DroidDeck Preview build was 0.8.0085 (7073a22). The exact installed game version is unknown.

| File | Bytes shown |
| --- | --- |
| Maybe.toml | 1182 |
| asset_packs.toml | 76 |
| audio/Master.meta.toml | 105 |
| audio/Streamed.meta.toml | 128 |

The 0.3 preview reader ran against synthetic data packed by NPC Studio’s vaultc. Local tests checked truncation, choosing the newest numbered slot, excluding backups, and mapping a sample date and two crops. Chromium tests used simulated messages at 320 × 240, 538 × 405, 640 × 360, 960 × 720 and 1080 × 810. These tests do not verify Windows startup, DroidDeck transport or a real farm.

## Thor follow-up

Helping’s Preview 1 screenshots show 538 × 405, Steam app 2142790 and 4/4 configuration reads. The panel showed Waiting for helper, no slot and unknown date and sets. The visible Spring 15 was the manual date. No automatic update has been verified.

## Preview 2 handheld run

- [ ] Keep the previous package. Confirm the game boots with the companion off.
- [ ] Enable the preview while the game is closed. Start it once. If launch fails, disable the package before retrying.
- [ ] Open Check. Report the helper status separately from the 4-file check. Run check checks the installation and looks for Windows and Linux runtime files. Runtime clues alone cannot prove which binary launched.
- [ ] Save normally in the farm you want to test. Wait 10–15 seconds. Record the slot, journal date estimate and crop count. Compare against the actual game.
- [ ] If the correct file is selected, tap Follow newest save. Check a known donated item and a known missing one. Save after the next donation or sleep and check for changes.
- [ ] Switch back to manual and confirm your own marks remain. Check pins, sleep/resume, touch scrolling, controller focus and upper-screen HUD.

## Troubleshooting

| Message | What it means |
| --- | --- |
| Installed · no start | The package marker exists but the helper has not updated it. Fully exit the game and launch with the companion already enabled. |
| Marker unreadable | Check file permission and whether the update installed. |
| No link settings / File only | The helper can still send updates through the local status file. |
| No save folder | The helper started but could not find the expected Windows save directory. |
| Old marker | The last heartbeat is stale. Check that the helper is still running. |
| Waiting for helper | No valid message received. Check build, full relaunch and Windows/Proton use. |
| No game-N.sav found | The helper connected but found no matching file in its save directory. |
| Unknown save format | The reader could not recognize the expected data. Keep manual mode. |
| Save read | At least one field parsed. Check both values before relying on them. |
| Helper idle | Recently connected but no update for 18 seconds. Manual mode resumes. |

Record device, game and DroidDeck versions, screenshot, test step, expected and actual result. Mark untested steps explicitly. Use [the device report](.github/ISSUE_TEMPLATE/device_report.md).
