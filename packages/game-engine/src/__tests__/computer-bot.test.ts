import { describe, expect, it } from 'vitest';
import { chooseComputerMove, findShortestPath } from '../index.js';

describe('chooseComputerMove', () => {
  it('takes the target word immediately when one letter away', () => {
    const move = chooseComputerMove({
      currentWord: 'ward',
      targetWord: 'warm',
      usedWords: ['cold', 'cord', 'card', 'ward'],
      botDifficulty: 'easy',
    });
    expect(move).toBe('warm');
  });

  it('avoids previously used words and picks a valid 1-letter neighbor', () => {
    const move = chooseComputerMove({
      currentWord: 'cold',
      targetWord: 'warm',
      usedWords: ['cold', 'cord'],
      botDifficulty: 'hard',
    });
    expect(move).not.toBeNull();
    expect(move).not.toBe('cold');
    expect(move).not.toBe('cord');
    const path = findShortestPath(move!, 'warm');
    expect(path).not.toBeNull();
  });
});
