# Realtime & Reconnection

- Clients subscribe to Supabase `postgres_changes` on `matches`, `match_players`, and `match_moves` filtered by `match_id`.
- Realtime events act as push notifications; clients immediately reconcile full authoritative state via `GET /api/matches/[id]/state`.
- On network recovery (`online` event), clients call `POST /api/matches/[id]/reconnect` without resetting the server turn clock.
