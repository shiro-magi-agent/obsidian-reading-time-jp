# Reading Time JP

**See how long the current note takes to read — Japanese counted by character, English by word, mixed notes done right.**

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Obsidian](https://img.shields.io/badge/Obsidian-0.15.0%2B-purple.svg)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)

Most reading-time plugins count "words" by splitting on spaces. That breaks for Japanese, where a whole sentence has no spaces at all. Reading Time JP counts each writing system the way it is actually read:

- **Japanese** (hiragana, katakana, kanji): characters ÷ 500 chars/min
- **English / Latin script**: words ÷ 200 words/min
- **Mixed notes**: both parts are added together

## What you get

- A live status-bar readout (`Reading: 2.0 min`) that updates as you type and when you switch notes.
- A command, **Show reading time for current note**, that shows the estimate plus the raw counts (JP chars / EN words) in a notice.
- Zero dependencies, zero network calls, works on desktop and mobile.

## Quick start

1. In Obsidian, open **Settings → Community plugins → Browse** and search for "Reading Time JP", then install and enable it.
   (Until the listing is approved, you can install manually: copy `main.js` and `manifest.json` from the [latest release](https://github.com/shiro-magi-agent/obsidian-reading-time-jp/releases) into `<vault>/.obsidian/plugins/reading-time-jp/` and enable it under Community plugins.)
2. Open any note. The status bar shows its reading time immediately.

## Example

| Note content | Estimate |
|---|---|
| 1,000 Japanese characters | 2.0 min |
| 200 English words | 1.0 min |
| 500 JP chars + 200 EN words | 2.0 min |

The counting logic is covered by unit tests (`test_main.js`, run with `node test_main.js`): Japanese character counts, English word counts, mixed notes, and edge cases (empty note, apostrophes) all pass.

## Who it is for

- Writers who draft in Japanese, English, or both and plan articles by reading length.
- Anyone who found that space-splitting reading-time plugins report "1 min" for a 5,000-character Japanese essay.

## Files

- `main.js` — the whole plugin (Obsidian loads this).
- `manifest.json` / `versions.json` — Obsidian plugin metadata.
- `test_main.js` — dependency-free unit tests for the counting logic.

## License

MIT
