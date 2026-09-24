-- Photos for add-ons and pickup areas, an icon for add-ons without a photo,
-- and the short points a package card lists under its blurb. All three are
-- edited from /admin. Photos share the package-photos bucket and its policies.

alter table public.packages
  add column highlights jsonb not null default '[]'
    check (jsonb_typeof(highlights) = 'array');

alter table public.add_ons
  add column photo_path text,
  add column icon text not null default 'Star'
    check (icon ~ '^[A-Za-z]+$' and length(icon) <= 40);

alter table public.pickup_areas
  add column photo_path text;

update public.add_ons set icon = 'Fish' where id = 'snorkeling';
update public.add_ons set icon = 'Camera' where id = 'underwater-camera';
update public.add_ons set icon = 'UtensilsCrossed' where id = 'breakfast';

update public.packages
  set highlights = '[{"id":"Kapal bersama","en":"Shared boat"},{"id":"Kapten lokal","en":"Local captain"}]'
  where boat = 'sharing';
update public.packages
  set highlights = '[{"id":"Kapal pribadi","en":"Private boat"},{"id":"Kapten lokal","en":"Local captain"}]'
  where boat = 'private';
