# Windows lab verification

The Windows lab is experimental. Use a disposable clean install and backup saves. The Linux instructions below apply only to the old preview.

- [ ] Run the [build checks](windows/README.md) and record the workflow run, package version, SHA-256 and size. Inspect the generated manifest, permissions, notices and runtime download.
- [ ] Test with `droiddeckctl companion push` and a clean package import. Record device, DroidDeck, Proton and game versions and capture both screens. Confirm no extra manual steps or Steam edits. Confirm the entire HUD stays on top.
- [ ] Verify normal game launch, correct save identity and controller input. Walk without saving and check new X/Y values in the map and diagnostics. Disconnect, reconnect and confirm stale coordinates clear.
- [ ] Compare dates, museum sets, gifts and pockets against the newest save. Check multiple farms and unverified chests. Check both manual and automatic modes.
- [ ] Test insufficient space, existing mods, failed install, cold start, suspend/resume, interrupted exit, update, disable and removal. Verify original files, normal startup, unchanged Steam options and no stranded temporary copies.
- [ ] Review dependency redistribution, licenses and attribution. Only after hardware verification, prepare an immutable tagged release with the exact tested asset. Match catalog ID, permissions, version, games, size and SHA-256, add a real device screenshot and run `python tools/validate.py --download --only mistria-journal-win-lab` against the proposed sorted catalog entry. A local structure check alone does not confer Verified status.

# Testing the Linux preview in DroidDeck

[Installation and Steam launch options](README.md#install-and-set-steam-launch-options)

## Map preview checklist

1. Keep the guarded Steam command. Confirm **Journal 0.5 P1** and compare **Saved area** with the last save. Unknown is a valid outcome.
2. Check both maps at the reported viewport. Zoom, pan, fit and tap edge labels. Pin a place and reopen the journal.
3. Try March’s profile and adjust the map hour. Estimates can differ from actual schedules. Test a profile with no estimate.
4. Open a seasonal museum item such as Fennel and tap its map link. Compare regional missing items and the museum’s Ready to donate list with saved progress.

## What has been tested

- **0.5.0-preview.1** — Local synthetic tests covered map links, all 82 sets, 34 profiles, schedule lookups across 112 days, example room IDs and six launch scenarios using a stand-in command. No device map test yet.
- **0.4.0-preview.2 on Thor** — The reader showed Spring 15, 54/409 donations, 9/9 matching saves and two pocket matches. Chests were unverified. Helping later reported that the color-coded gift build worked.

- **Startup recovery on Thor** — Helping reported that the guarded Steam command restored game startup. The original failure remains unconfirmed. A successful game launch alone does not prove the save reader started.
- **0.4.0-preview.2 on Linux** — A stand-in game preserved arguments and exit status with the package off, reader missing, status file missing, Python absent, reader failing and reader running. A simulated bridge verified both P2 labels and saved date display.

- **Earlier builds on AYN Thor Max** — Helping tested in DroidDeck Preview, including build 0.8.0085. The journal reported 538 × 405 CSS pixels. Tabs worked and preferences survived a restart. Native dropdowns crashed an early build and were removed.
- **Linux reader on Thor** — Preview 4 reported 9/9 matching saves. Helping confirmed the museum crop progress. The old estimate showed Spring 1 while the HUD showed Spring 15. Preview 5 exposed 1,209,600 elapsed seconds in both calendar fields. Preview 6 changed the date calculation. Day rollover remains unconfirmed on hardware.
- **0.4.0-preview.1 in Chromium** — Synthetic save data exercised pocket and chest recognition, donation matching, seasonal filtering and settings persistence. All 34 profiles and 82 sets rendered at 320 × 240, 538 × 405, 640 × 360, 960 × 720 and 1080 × 810. These are simulated viewport tests. The installed game version on Thor is unknown.

## Check without advancing the day

1. Follow the Linux setup and open ⚙. Compare the slot and date with the last save. Run check tests four install files. A 4/4 result alone says nothing about saves.
2. Compare a gift in your saved backpack and a different gift in a chest against the examples in ⚙ and the matching friend profiles. Check that items in a shipping bin do not appear as gifts. Record unverified sources.
3. In Museum, compare donations from each wing. Open a set, tap a name and try Missing only. Verify the four-item Legendary fish set.
4. Star one missing seasonal item and one year-round item. Today should prioritize only the current seasonal target. Browse another season manually and return to Auto date. Check both tracking switches independently after restarting.
5. When you next save naturally, wait around 10–15 seconds and compare the date, inventory and donations again. Check the selected file if you have multiple farms.

## Troubleshooting

- **Game fails to start** — Restore your previous Steam launch options, disable the companion and test a normal launch. Before retrying, check the native Linux build and re-enable the package so the script is installed.
- **Waiting for Linux reader** — Check the launch line, game file access and Python 3. Fully exit and relaunch after changing the command.
- **Unverified or partial results** — Compare against the latest save. Use manual controls if needed. The chest scan recognizes only some storage formats.

Report the device, DroidDeck version, companion version, game build if known, viewport, steps, expected result and actual result. Crop out slot identifiers and personal information. Do not upload saves or status files.
