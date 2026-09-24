-- Keep the admin check out of the exposed API schema. Policies reference the
-- function by oid, so moving it does not touch them; the layout reads the
-- admins table directly through its own "read self" policy instead of an RPC.
create schema if not exists private;
grant usage on schema private to anon, authenticated;
alter function public.is_admin() set schema private;
