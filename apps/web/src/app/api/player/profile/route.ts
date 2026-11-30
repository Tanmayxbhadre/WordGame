import { NextRequest } from 'next/server';
import {
  authenticateRequest,
  checkRateLimit,
  errorResponse,
  successResponse,
} from '@/lib/api-helpers';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export async function PATCH(req: NextRequest) {
  const auth = await authenticateRequest(req);
  if (!auth.userId) return auth.error!;

  if (!checkRateLimit(`rename:${auth.userId}`, 10, 60_000)) {
    return errorResponse('RATE_LIMITED', 'Too many rename attempts. Please wait.', 429);
  }

  let body: { username?: string } = {};
  try {
    body = await req.json();
  } catch {
    return errorResponse('VALIDATION_ERROR', 'Invalid JSON body.', 400);
  }

  const username = body.username?.trim() ?? '';
  if (username.length < 2 || username.length > 20) {
    return errorResponse('VALIDATION_ERROR', 'Name must be between 2 and 20 characters.', 400);
  }

  if (!/^[a-zA-Z0-9 _-]+$/.test(username)) {
    return errorResponse(
      'VALIDATION_ERROR',
      'Name can only contain letters, numbers, spaces, _ or -.',
      400
    );
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from('profiles')
    .update({ username, updated_at: new Date().toISOString() })
    .eq('id', auth.userId)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      return errorResponse('VALIDATION_ERROR', 'That name is already taken. Try another.', 409);
    }
    return errorResponse('INTERNAL_ERROR', error.message, 500);
  }

  return successResponse({ profile: data });
}
