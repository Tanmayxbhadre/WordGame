import { describe, expect, it } from 'vitest';
import {
  countLetterDifferences,
  findChangedPosition,
  isDestinationReached,
  isWordUsed,
} from '../index.js';

describe('@wordshift/game-engine validation helpers', () => {
  it('counts letter differences across equal and unequal lengths', () => {
    expect(countLetterDifferences('cold', 'cold')).toBe(0);
    expect(countLetterDifferences('cold', 'cord')).toBe(1);
    expect(countLetterDifferences('cold', 'warm')).toBe(4);
    expect(countLetterDifferences('cat', 'cart')).toBeGreaterThan(1);
  });

  it('detects used words case-insensitively and destination matches', () => {
    expect(isWordUsed('CORD', ['cold', 'cord'])).toBe(true);
    expect(isWordUsed('card', ['cold', 'cord'])).toBe(false);
    expect(isDestinationReached(' WARM ', 'warm')).toBe(true);
    expect(findChangedPosition('cold', 'bold')).toBe(0);
  });
});
