import { describe, expect, it } from 'vitest';
import { getPuzzleCandidates, getWordsByLength } from '../index.js';

describe('@wordshift/word-dictionary lookups', () => {
  it('returns only words of requested length', () => {
    const four = getWordsByLength(4);
    expect(four.length).toBeGreaterThan(4000);
    expect(four.every((e) => e.length === 4)).toBe(true);

    const five = getWordsByLength(5);
    expect(five.length).toBeGreaterThan(8000);
    expect(five.every((e) => e.length === 5)).toBe(true);
  });

  it('filters puzzle candidates by difficulty tier', () => {
    const easy = getPuzzleCandidates(4, 'easy');
    expect(easy.every((e) => e.difficulty === 'easy' && e.is_puzzle_candidate)).toBe(true);
  });
});
