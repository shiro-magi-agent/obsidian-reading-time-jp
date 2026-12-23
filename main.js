'use strict';
/*
 * Reading Time JP — an Obsidian plugin.
 *
 * Shows the estimated reading time of the current note in the status bar.
 * Japanese text is counted by character (500 chars/min, a commonly used
 * average for Japanese reading speed) and Latin-script text by word
 * (200 words/min). Mixed notes combine both.
 */
const { Plugin, Notice, MarkdownView } = require('obsidian');

const JP_CHARS_PER_MIN = 500;
const EN_WORDS_PER_MIN = 200;

// Count Japanese characters (hiragana, katakana, kanji, iteration marks)
// and Latin-script words in a string. Markdown syntax characters and
// whitespace are ignored for the Japanese count; Latin words are runs of
// letters/digits/apostrophes separated by anything else.
function countUnits(text) {
  const jpChars = (text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const latinText = text.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ');
  const enWords = (latinText.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  return { jpChars, enWords };
}

function estimateSeconds(text) {
  const { jpChars, enWords } = countUnits(text);
  return (jpChars / JP_CHARS_PER_MIN + enWords / EN_WORDS_PER_MIN) * 60;
}

function formatReadingTime(text) {
  const seconds = estimateSeconds(text);
  if (seconds <= 0) return '0 sec';
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} sec`;
  const minutes = seconds / 60;
  if (minutes < 10) return `${minutes.toFixed(1)} min`;
  return `${Math.round(minutes)} min`;
}

class ReadingTimeJpPlugin extends Plugin {
  async onload() {
    this.statusBarItem = this.addStatusBarItem();
    this.statusBarItem.setText('');

    this.addCommand({
      id: 'show-reading-time',
      name: 'Show reading time for current note',
      callback: () => {
        const view = this.app.workspace.getActiveViewOfType(MarkdownView);
        if (!view) {
          new Notice('Reading Time JP: no note is open.');
          return;
        }
        const text = view.editor.getValue();
        const { jpChars, enWords } = countUnits(text);
        new Notice(
          `Reading time: ${formatReadingTime(text)} ` +
          `(${jpChars} JP chars, ${enWords} EN words)`
        );
      },
    });

    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => this.updateStatusBar())
    );
    this.registerEvent(
      this.app.workspace.on('editor-change', () => this.updateStatusBar())
    );
    this.updateStatusBar();
  }

  onunload() {
    if (this.statusBarItem) this.statusBarItem.remove();
  }

  updateStatusBar() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) {
      this.statusBarItem.setText('');
      return;
    }
    const text = view.editor.getValue();
    this.statusBarItem.setText(`Reading: ${formatReadingTime(text)}`);
  }
}

module.exports = ReadingTimeJpPlugin;
// Exported for unit testing only; Obsidian ignores these.
module.exports.countUnits = countUnits;
module.exports.estimateSeconds = estimateSeconds;
module.exports.formatReadingTime = formatReadingTime;
