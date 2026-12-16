-- =============================================================================
-- Hardening keamanan Data API:
-- 1. is_admin() cukup menggunakan SECURITY INVOKER karena setiap user
--    terautentikasi sudah punya policy SELECT atas baris miliknya di admin_users.
-- 2. Trigger throttle_leads() tetap berjalan sebagai trigger pemilik tabel,
--    sehingga izin eksekusi RPC langsung dari anon/authenticated dapat dicabut.
-- =============================================================================

create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.throttle_leads() from public, anon, authenticated;
