# Manual testing guide

[Project overview](README.md) · [Device report](.github/ISSUE_TEMPLATE/device_report.md)

**No device results are recorded here.** Copy this checklist for each run. Use Pass, Fail, Blocked or Not run. Record observations separately from the expected behavior.

## Start with import

1. Record your handheld model, Android version, DroidDeck build, Fields of Mistria version and companion version. Note whether the game launches with the companion off.
2. Place the separate, unextracted `Mistria-Journal.ddcompanion` in `Download/DroidDeck/Companions/`. The documentation ZIP cannot be imported.
3. In DroidDeck Preview, open **Companion → Packages → All companions**. Locate the imported file, install it and enable Mistria Journal for Fields of Mistria. Record different menu labels if present.
4. Launch or reopen the game. Check whether the bottom panel appears automatically and whether you can open it manually. Report these separately.
5. If blocked, capture the exact message, file extension and last visible screen. Mark dependent checks Blocked. Avoid clearing app data while investigating.

## Functional checks

| ID | Action | Expected behavior to check |
| --- | --- | --- |
| T01 | Open each tab and scroll to its final control | Text fits and every control can be reached without horizontal scrolling |
| T02 | Set Spring 28, tap next, then previous | Summer 1 appears, followed by Spring 28 |
| T03 | Select Spring 4 | Today identifies Ryis as the birthday for the selected day |
| T04 | Toggle one unchecked chore, advance a day and return | Count increases by one. Each date retains its own state. Undo restores the original count |
| T05 | Open Gifts, switch to Show all A–Z and back | Alphabetical list includes other seasons. Returning restores the selected season |
| T06 | Set Spring 1, growth 4, regrowth 3 | Harvest days are 5, 8, 11, 14, 17, 20, 23 and 26 |
| T07 | Set growth 4 and regrowth Once on Spring 24, then Spring 25 | First case yields day 28. Second case warns that it is too late |
| T08 | Touch the panel while moving in game | Top-screen controls still respond. No double taps or accidental game actions |
| T09 | Sleep and resume, then switch panels and return | Check responsiveness, rendering, game focus and retained selections |
| T10 | Note date, checks and crop settings. Close fully and reopen | Record exactly what survived and whether Session only appeared. Persistence is unconfirmed |
| T11 | Compare the same scene with the companion off and on | Note stutter, frame rate, heat, battery drain or crashes. Label estimates and record duration |

## Screen coverage

Start on the AYN Thor Max. Repeat on other available dual-screen devices or simulated viewports. Label simulations separately. Include a screenshot of the entire lower panel with the longest gift name visible and another of the crop dates. Note clipping, missed taps, excessive empty space and the effect of changing display scale. Restore the previous setting afterward.

## Blank run record

| Field | Observation |
| --- | --- |
| Date and tester alias | |
| Device and Android version | |
| Game, DroidDeck and journal builds | |
| Physical panel resolution and usable viewport if known | |
| Scaling, orientation and actual hardware or simulation | |
| Import, automatic display and manual opening | |
| Test IDs and outcomes | |
| Exact error, reproduction steps and frequency | |
| Screenshots, issue links and retest details | |

Use [Bug report](.github/ISSUE_TEMPLATE/bug_report.md) for a reproducible fault. Crop personal information out of attachments. Do not attach saves, credentials or private logs.
