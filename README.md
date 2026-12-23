# Mistria Journal

A bottom-screen field guide for **Fields of Mistria** on DroidDeck. Keep the game on the upper screen while you check a birthday, plan a harvest or cross off chores below.

**Experimental v0.1.0 · Awaiting handheld testing**

**Who wrote the code?** OpenAI’s ChatGPT (Codex) generated the initial companion code. Matthew Jensen created the project, directs its features and manages testing and releases. See [Credits](CREDITS.md).

## What you can try

| Tab | How to use it |
| --- | --- |
| Today | Set the season and day, check the upcoming birthday and tap any of eight daily chores to mark or undo it. |
| Gifts | Browse birthdays for the selected season or switch to the alphabetical list. Some entries only have a birthday. |
| Crops | Enter growth and regrowth times from the seed packet. Check harvest dates and the last planting day for the season. |

Set the date manually. The companion attempts to keep your settings and checks locally. If you see **Session only**, expect them to disappear when the session ends. Persistence on DroidDeck remains unverified.

The prototype reads no live game data and makes no game-save changes. Steam Cloud stays with Steam and DroidDeck. The museum guide and automatic tracking are future work.

## Try the experimental build

This documentation starter contains no installable package. If you already have the separate `Mistria-Journal.ddcompanion` file, use the [manual testing guide](TESTING.md). The first question is whether DroidDeck Preview can import and display the page on an AYN Thor Max. Other dual-screen devices are design targets. No device compatibility has been confirmed here.

## Project guide

- [Roadmap](ROADMAP.md) covers the proposed sequence after testing.
- [Feature specifications](docs/FEATURES.md) describe the museum flow, seasonal filters and longer-term ideas.
- [Development requirements](docs/DEVELOPMENT.md) cover screen scaling, research, data and performance.
- [Changelog](CHANGELOG.md) tracks the prototype separately from documentation.
- [Testing](TESTING.md) includes a repeatable checklist and blank report.

Use the repository’s Issues tab for bugs, feature requests, guide corrections and device reports. Remove identifying details from screenshots. This is an independent fan project. No project license has been selected.
