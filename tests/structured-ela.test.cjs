const test = require('node:test');
const assert = require('node:assert/strict');
const bank = require('../curriculum/ela/kindergarten.json');
const { words } = require('../curriculum-ela.js');
test('kindergarten structured vocabulary schema and spelling alignment', () => {
  assert.equal(bank.grade, 0);
  assert.equal(bank.target, 250);
  assert.ok(bank.entries.length >= 6 && bank.entries.length <= bank.target);
  const pool = new Set(words(0, 10000));
  const seen = new Set();
  for (const entry of bank.entries) {
    assert.match(entry.word, /^[a-z]+$/);
    assert.ok(pool.has(entry.word), entry.word);
    assert.ok(!seen.has(entry.word), entry.word);
    seen.add(entry.word);
    assert.ok(['noun','verb','adjective','adverb'].includes(entry.partOfSpeech));
    for (const key of ['definition','clue','phonics']) assert.ok(typeof entry[key] === 'string' && entry[key].trim().length > 0);
    assert.ok(!entry.clue.toLowerCase().split(/[^a-z]+/).includes(entry.word), entry.word);
    assert.ok(!entry.definition.toLowerCase().split(/[^a-z]+/).includes(entry.word), entry.word);
    assert.match(entry.phonics, /^short [aeiou]$/);
    assert.equal(entry.word[1], entry.phonics.slice(-1));
  }
});
