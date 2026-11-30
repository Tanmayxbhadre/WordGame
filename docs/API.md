# WordShift API Reference

All endpoints accept and return JSON `{ ok: true, data }` or `{ ok: false, error: { code, message } }`.

- `POST /api/auth/guest` — Provision a zero-friction guest session
- `POST /api/matches/create` — Create a private 2-player room
- `POST /api/matches/join` — Join by 6-character room code
- `GET /api/matches/[id]/state` — Fetch authoritative match snapshot
- `POST /api/matches/[id]/ready` — Toggle player ready state
- `POST /api/matches/[id]/start` — Start match when both players are ready
- `POST /api/matches/[id]/move` — Submit a 1-letter word move
- `POST /api/matches/[id]/timeout` — Process expired turn/match deadline
- `POST /api/matches/[id]/forfeit` — Forfeit active match
- `POST /api/matches/[id]/reconnect` — Reconcile state on reconnect
- `POST /api/matches/[id]/rematch` — Create a rematch room
- `GET /api/player/stats` — Fetch player profile and recent matches
- `PATCH /api/player/profile` — Rename player display name
- `GET /api/health` — Readiness check
