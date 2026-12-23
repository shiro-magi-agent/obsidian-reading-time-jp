'use strict';
// Unit test for the pure counting/formatting logic in main.js.
// The 'obsidian' module is stubbed with the three symbols main.js imports.
const Module = require('module');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'obsidian') {
    return {
      Plugin: class {},
      Notice: class {},
      MarkdownView: class {},
    };
  }
  return origLoad.apply(this, arguments);
};
const m = require('./main.js');
Module._load = origLoad;

let failures = 0;
function eq(actual, expected, label) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    console.log(`ok   ${label}: ${a}`);
  } else {
    failures++;
    console.log(`FAIL ${label}: got ${a}, want ${e}`);
  }
}

// Pure Japanese: 1000 chars -> 2.0 min
eq(m.countUnits('あ'.repeat(1000)), { jpChars: 1000, enWords: 0 }, 'jp count');
eq(m.formatReadingTime('あ'.repeat(1000)), '2.0 min', 'jp time');

// Kanji + katakana
eq(m.countUnits('日本語テスト'), { jpChars: 6, enWords: 0 }, 'kanji/katakana count');

// Pure English: 200 words -> 1.0 min
eq(m.countUnits('word '.repeat(200).trim()), { jpChars: 0, enWords: 200 }, 'en count');
eq(m.formatReadingTime('word '.repeat(200).trim()), '1.0 min', 'en time');

// Mixed: 500 JP chars (1 min) + 200 EN words (1 min) = 2.0 min
eq(m.formatReadingTime('あ'.repeat(500) + ' ' + 'word '.repeat(200).trim()), '2.0 min', 'mixed time');

// Empty
eq(m.formatReadingTime(''), '0 sec', 'empty');

// Apostrophes stay inside a word
eq(m.countUnits("don't stop"), { jpChars: 0, enWords: 2 }, 'apostrophe words');

if (failures > 0) {
  console.log(`${failures} failure(s)`);
  process.exit(1);
}
console.log('all tests passed');
