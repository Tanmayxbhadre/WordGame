# Deployment Guide

## 1. Supabase
1. Run `supabase/migrations/0001_schema.sql`, `0002_rls.sql`, and `0003_rpcs.sql` in order.
2. Load `supabase/seed.sql` into `public.words`.
3. Copy Project URL, Publishable/Anon Key, and Secret/Service Role Key.

## 2. Vercel (Web)
1. Set Root Directory to `apps/web` (or repo root).
2. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `CRON_SECRET`.
3. `apps/web/vercel.json` schedules `/api/cron/process-timeouts` every minute.

## 3. Expo EAS (Mobile)
1. Set `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, and `EXPO_PUBLIC_API_URL`.
2. Run `npx eas build` inside `apps/mobile`.
