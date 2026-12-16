-- =============================================================================
-- Ekspos tabel public ke Data API Supabase untuk role anon & authenticated.
-- Hak akses per baris tetap dikontrol penuh oleh Row Level Security (RLS).
-- =============================================================================

grant usage on schema public to anon, authenticated;

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;

-- Diperlukan agar fungsi SECURITY INVOKER is_admin() dapat dievaluasi di RLS;
-- kebijakan RLS pada admin_users hanya mengizinkan role authenticated membaca
-- baris miliknya sendiri (anon selalu mendapat 0 baris).
grant select on public.admin_users to anon, authenticated;
