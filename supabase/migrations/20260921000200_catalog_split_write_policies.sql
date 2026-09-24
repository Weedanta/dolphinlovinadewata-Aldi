-- "for all" also covers SELECT, which stacked a second permissive policy on the
-- read policy. Writes are split by command so each command has one policy.
drop policy "packages write" on public.packages;
drop policy "add_ons write" on public.add_ons;
drop policy "pickup_areas write" on public.pickup_areas;

create policy "packages insert" on public.packages
  for insert to authenticated with check (private.is_admin());
create policy "packages update" on public.packages
  for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy "packages delete" on public.packages
  for delete to authenticated using (private.is_admin());

create policy "add_ons insert" on public.add_ons
  for insert to authenticated with check (private.is_admin());
create policy "add_ons update" on public.add_ons
  for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy "add_ons delete" on public.add_ons
  for delete to authenticated using (private.is_admin());

create policy "pickup_areas insert" on public.pickup_areas
  for insert to authenticated with check (private.is_admin());
create policy "pickup_areas update" on public.pickup_areas
  for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy "pickup_areas delete" on public.pickup_areas
  for delete to authenticated using (private.is_admin());
