# Troubleshooting

- **`Could not find the function public.rpc_create_match`**: Run `supabase/migrations/0001_schema.sql`, `0002_rls.sql`, `0003_rpcs.sql`, and `supabase/seed.sql` in your Supabase SQL Editor.
- **`permission denied for table match_players`**: Ensure the `GRANT` statements at the bottom of `supabase/migrations/0002_rls.sql` have been executed.
- **Changes to `.env.local` not taking effect**: Restart `npm run dev:web` after editing environment variables.
