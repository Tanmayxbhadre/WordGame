# Database Schema & RLS Notes

- **11 Tables:** `profiles`, `words`, `matches`, `match_players`, `match_moves`, `match_invites`, `rankings`, `daily_challenges`, `idempotency_keys`, `rate_limits`, `match_audit_logs`.
- **RLS:** Enabled on every table. Match tables are readable only by participants (`public.is_match_participant(id)`).
- **Grants:** `0002_rls.sql` grants `service_role` full table/function access and `authenticated` read access + profile name updates.
