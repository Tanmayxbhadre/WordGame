import { NextRequest } from 'next/server';
import { isValidDictionaryWord, normalizeDictionaryWord } from '@wordshift/word-dictionary';
import { errorResponse, successResponse } from '@/lib/api-helpers';

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get('word');
  if (!raw) {
    return errorResponse('VALIDATION_ERROR', 'word query parameter is required.', 400);
  }
  const normalized = normalizeDictionaryWord(raw);
  return successResponse({
    word: normalized,
    valid: isValidDictionaryWord(normalized),
  });
}
