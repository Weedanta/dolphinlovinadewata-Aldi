-- Client revision of 24 September: durations become ranges ("±2–3 jam"),
-- a pickup area can be "confirm on WhatsApp" with no time or fee, and the
-- price list, pickup table and extras are replaced with the new sheet.

alter table public.packages
  add column duration_max_minutes integer;
update public.packages set duration_max_minutes = duration_minutes;
alter table public.packages
  alter column duration_max_minutes set not null,
  add constraint packages_duration_max_check
    check (duration_max_minutes between duration_minutes and 600);

alter table public.pickup_areas
  add column on_request boolean not null default false;

-- Packages -------------------------------------------------------------------

update public.packages set
  duration_minutes = 120, duration_max_minutes = 180, sort_order = 5,
  name_id = 'Dolphin Watching & Sunrise — Sharing Boat',
  name_en = 'Dolphin Watching & Sunrise — Sharing Boat',
  tiers = '[{"minPax":1,"maxPax":null,"pricePerPersonIdr":75000}]'
where id = 'sharing-sunrise';

update public.packages set
  duration_minutes = 120, duration_max_minutes = 180, sort_order = 10,
  tiers = '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":450000},{"minPax":2,"maxPax":2,"pricePerPersonIdr":250000},{"minPax":3,"maxPax":3,"pricePerPersonIdr":200000},{"minPax":4,"maxPax":4,"pricePerPersonIdr":175000},{"minPax":5,"maxPax":null,"pricePerPersonIdr":150000}]'
where id = 'private-sunrise';

update public.packages set
  duration_minutes = 120, duration_max_minutes = 180, sort_order = 20,
  name_id = 'Dolphin Watching & Swimming',
  name_en = 'Dolphin Watching & Swimming',
  tiers = '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":500000},{"minPax":2,"maxPax":2,"pricePerPersonIdr":300000},{"minPax":3,"maxPax":3,"pricePerPersonIdr":250000},{"minPax":4,"maxPax":4,"pricePerPersonIdr":225000},{"minPax":5,"maxPax":null,"pricePerPersonIdr":200000}]'
where id = 'private-swim';

update public.packages set
  duration_minutes = 60, duration_max_minutes = 120, sort_order = 30,
  blurb_id = 'Satu sampai dua jam di karang terbaik Lovina, perlengkapan snorkeling sudah termasuk. Trip santai bersama rombongan Anda.',
  blurb_en = 'One to two hours over Lovina''s best coral reef, with snorkelling equipment included. A relaxed private trip for your group.',
  tiers = '[{"minPax":1,"maxPax":2,"pricePerPersonIdr":150000},{"minPax":3,"maxPax":null,"pricePerPersonIdr":125000}]'
where id = 'private-snorkeling';

insert into public.packages (
  id, boat, duration_minutes, duration_max_minutes, name_id, name_en, blurb_id, blurb_en,
  activities, includes, excludes, tiers, highlights, sort_order, is_active
)
select
  'private-dolphin-snorkeling', 'private', 120, 180,
  'Dolphin Watching & Snorkeling', 'Dolphin Watching & Snorkeling',
  'Menyaksikan kawanan lumba-lumba dari dekat, lalu lanjut snorkeling di karang Lovina, dengan kapal pribadi untuk rombongan Anda.',
  'Watch the dolphin pods up close, then snorkel over Lovina''s reef, on a private boat for your group.',
  array['dolphins', 'snorkeling'],
  -- Same lists as the full experience: ticket, snorkel gear and the private-boat comforts.
  includes, excludes,
  '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":500000},{"minPax":2,"maxPax":2,"pricePerPersonIdr":300000},{"minPax":3,"maxPax":3,"pricePerPersonIdr":250000},{"minPax":4,"maxPax":4,"pricePerPersonIdr":225000},{"minPax":5,"maxPax":null,"pricePerPersonIdr":200000}]',
  highlights, 40, true
from public.packages where id = 'private-all'
on conflict (id) do nothing;

update public.packages set
  duration_minutes = 120, duration_max_minutes = 180, sort_order = 50,
  name_id = 'Full Experience — Dolphin, Swimming & Snorkeling',
  name_en = 'Full Experience — Dolphin, Swimming & Snorkeling',
  tiers = '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":550000},{"minPax":2,"maxPax":2,"pricePerPersonIdr":350000},{"minPax":3,"maxPax":3,"pricePerPersonIdr":300000},{"minPax":4,"maxPax":4,"pricePerPersonIdr":275000},{"minPax":5,"maxPax":null,"pricePerPersonIdr":250000}]'
where id = 'private-all';

-- Extras ---------------------------------------------------------------------

-- Snorkelling is now sold as its own package, and the new sheet lists only
-- pickup, breakfast and the camera. Hidden rather than deleted.
update public.add_ons set is_active = false where id = 'snorkeling';

update public.add_ons set
  name_id = 'Sewa Kamera GoPro', name_en = 'GoPro Camera Rental',
  pricing = '{"kind":"flat","priceIdr":250000}', sort_order = 20
where id = 'underwater-camera';

update public.add_ons set
  name_id = 'Sarapan', name_en = 'Breakfast',
  pricing = '{"kind":"perPerson","priceIdr":25000}', sort_order = 30
where id = 'breakfast';

-- Pickup areas: lead = minutes before the 05.45 meeting time -----------------

insert into public.pickup_areas (id, name, lead_minutes, surcharge_idr, estimated, on_request, sort_order, is_active)
values
  ('kalibukbuk', 'Kalibukbuk',           25, 100000, true, false,  10, true),
  ('lovina',     'Lovina',               30, 100000, true, false,  20, true),
  ('singaraja',  'Singaraja',            45, 150000, true, false,  30, true),
  ('seririt',    'Seririt',              45, 250000, true, false,  40, true),
  ('munduk',     'Munduk',               90, 400000, true, false,  50, true),
  ('bedugul',    'Bedugul',              90, 400000, true, false,  60, true),
  ('pemuteran',  'Pemuteran',            90, 500000, true, false,  70, true),
  ('kintamani',  'Kintamani',           135, 600000, true, false,  80, true),
  ('ubud',       'Ubud',                180, 650000, true, false,  90, true),
  ('amed',       'Amed & Tulamben',     195, 700000, true, false, 100, true),
  ('sanur',      'Sanur',               210, 650000, true, false, 110, true),
  ('canggu',     'Canggu & Seminyak',   210, 650000, true, false, 120, true),
  ('kuta',       'Kuta & Bandara',      225, 650000, true, false, 130, true),
  ('nusa-dua',   'Nusa Dua & Jimbaran', 240, 800000, true, false, 140, true),
  ('uluwatu',    'Uluwatu',             255, 800000, true, false, 150, true),
  ('lainnya',    'Area Lainnya',          0,      0, true, true,  160, true)
on conflict (id) do update set
  name = excluded.name,
  lead_minutes = excluded.lead_minutes,
  surcharge_idr = excluded.surcharge_idr,
  estimated = excluded.estimated,
  on_request = excluded.on_request,
  sort_order = excluded.sort_order;
