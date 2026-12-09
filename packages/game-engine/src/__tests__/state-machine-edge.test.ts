import { describe, expect, it } from 'vitest';
import { canPlayerAct, getNextSeat } from '../index.js';

describe('@wordshift/game-engine state-machine guards', () => {
  it('switches seats cleanly', () => {
    expect(getNextSeat(1)).toBe(2);
    expect(getNextSeat(2)).toBe(1);
  });

  it('rejects non-players and finished matches', () => {
    const now = Date.now();
    const baseMatch = {
      status: 'active' as const,
      current_turn_seat: 1 as const,
      turn_deadline_at: new Date(now + 10_000).toISOString(),
      match_deadline_at: new Date(now + 100_000).toISOString(),
      move_number: 2,
    };

    expect(
      canPlayerAct({ match: baseMatch, playerSeat: null, nowMs: now }).errorCode
    ).toBe('NOT_A_PLAYER');

    expect(
      canPlayerAct({
        match: { ...baseMatch, status: 'finished' },
        playerSeat: 1,
        nowMs: now,
      }).errorCode
    ).toBe('MATCH_FINISHED');

    expect(
      canPlayerAct({
        match: { ...baseMatch, turn_deadline_at: new Date(now - 500).toISOString() },
        playerSeat: 1,
        nowMs: now,
      }).errorCode
    ).toBe('TURN_EXPIRED');
  });
});
