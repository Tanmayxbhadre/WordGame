import { describe, expect, it } from 'vitest';
import { GAME_RULES } from '../index.js';

describe('@wordshift/shared-types GAME_RULES', () => {
  it('enforces locked multiplayer rule constants', () => {
    expect(GAME_RULES.PLAYERS_PER_MATCH).toBe(2);
    expect(GAME_RULES.TURN_DURATION_SECONDS).toBe(30);
    expect(GAME_RULES.MAX_MATCH_DURATION_SECONDS).toBe(300);
    expect(GAME_RULES.RECONNECT_GRACE_SECONDS).toBe(15);
    expect(GAME_RULES.MAX_CONSECUTIVE_TIMEOUTS).toBe(3);
    expect(GAME_RULES.SUPPORTED_WORD_LENGTHS).toEqual([4, 5]);
  });
});
