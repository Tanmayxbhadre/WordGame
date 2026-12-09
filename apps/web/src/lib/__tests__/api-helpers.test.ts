import { describe, expect, it } from 'vitest';
import { errorResponse, successResponse } from '@/lib/api-helpers';

describe('API response helpers', () => {
  it('formats success responses with ok: true', async () => {
    const res = successResponse({ ping: 'pong' }, 201);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true, data: { ping: 'pong' } });
  });

  it('formats error responses with ok: false and code', async () => {
    const res = errorResponse('INVALID_WORD', 'Not in dictionary', 400);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      ok: false,
      error: { code: 'INVALID_WORD', message: 'Not in dictionary', details: undefined },
    });
  });
});
