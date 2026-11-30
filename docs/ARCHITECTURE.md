# WordShift Architecture

- **Monorepo:** npm workspaces (`apps/web`, `apps/mobile`, `packages/*`).
- **Shared Engine:** `@wordshift/game-engine` handles word normalization, 1-letter diff detection, BFS shortest-path solving, puzzle generation, and AI bot move selection.
- **Server Authority:** All multiplayer mutations execute in PostgreSQL `SECURITY DEFINER` RPCs (`supabase/migrations/0003_rpcs.sql`) with `FOR UPDATE` row locks, version checks, and idempotency keys.
- **Realtime:** Clients subscribe to Supabase `postgres_changes` and reconcile via `/api/matches/[id]/state`.
