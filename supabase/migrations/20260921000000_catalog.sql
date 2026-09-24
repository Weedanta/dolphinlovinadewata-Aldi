-- Catalog: packages, add-ons, pickup areas, admins, photo bucket.
-- Migrations 20260921000100 and 20260921000200 amend the admin check and the
-- write policies defined here; apply all three in order.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "admins read self" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create table public.packages (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 60),
  boat text not null check (boat in ('sharing', 'private')),
  duration_minutes integer not null check (duration_minutes between 15 and 600),
  name_id text not null check (length(btrim(name_id)) > 0),
  name_en text not null check (length(btrim(name_en)) > 0),
  blurb_id text not null check (length(btrim(blurb_id)) > 0),
  blurb_en text not null check (length(btrim(blurb_en)) > 0),
  activities text[] not null default '{}'
    check (activities <@ array['sunrise', 'dolphins', 'swim', 'snorkeling']),
  includes jsonb not null default '[]',
  excludes jsonb not null default '[]',
  tiers jsonb not null check (jsonb_typeof(tiers) = 'array' and jsonb_array_length(tiers) >= 1),
  photo_path text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.add_ons (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 60),
  name_id text not null check (length(btrim(name_id)) > 0),
  name_en text not null check (length(btrim(name_en)) > 0),
  blurb_id text not null check (length(btrim(blurb_id)) > 0),
  blurb_en text not null check (length(btrim(blurb_en)) > 0),
  pricing jsonb not null,
  estimated boolean not null default false,
  boats text[] not null check (cardinality(boats) >= 1 and boats <@ array['sharing', 'private']),
  covers_activity text check (covers_activity in ('sunrise', 'dolphins', 'swim', 'snorkeling')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pickup_areas (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 60),
  name text not null check (length(btrim(name)) > 0),
  lead_minutes integer not null check (lead_minutes between 0 and 600),
  surcharge_idr integer not null check (surcharge_idr >= 0),
  estimated boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger packages_touch before update on public.packages
  for each row execute function public.touch_updated_at();
create trigger add_ons_touch before update on public.add_ons
  for each row execute function public.touch_updated_at();
create trigger pickup_areas_touch before update on public.pickup_areas
  for each row execute function public.touch_updated_at();

alter table public.packages enable row level security;
alter table public.add_ons enable row level security;
alter table public.pickup_areas enable row level security;

-- Public reads see active rows only; an admin sees everything.
create policy "packages read" on public.packages
  for select to anon, authenticated using (is_active or public.is_admin());
create policy "add_ons read" on public.add_ons
  for select to anon, authenticated using (is_active or public.is_admin());
create policy "pickup_areas read" on public.pickup_areas
  for select to anon, authenticated using (is_active or public.is_admin());

create policy "packages write" on public.packages
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "add_ons write" on public.add_ons
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "pickup_areas write" on public.pickup_areas
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Photos: public read, admin write, 2 MB and image types enforced by the bucket itself.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('package-photos', 'package-photos', true, 2097152,
        array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "package photos admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'package-photos' and public.is_admin());
create policy "package photos admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'package-photos' and public.is_admin());
create policy "package photos admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'package-photos' and public.is_admin());

-- Seed: identical to content/packages.ts, addons.ts, pickups.ts and the dictionaries today.

insert into public.packages
  (id, boat, duration_minutes, name_id, name_en, blurb_id, blurb_en, activities, includes, excludes, tiers, sort_order)
values
  ('sharing-sunrise', 'sharing', 120,
   'Dolphin Watching & Sunrise', 'Dolphin Watching & Sunrise',
   'Pilihan hemat untuk menikmati pengalaman dolphin watching dan matahari terbit bersama wisatawan lainnya. Cocok untuk kamu yang bepergian sendiri maupun bersama teman.',
   'A great value choice to enjoy dolphin watching and sunrise together with fellow travellers. Perfect whether you travel solo or with friends.',
   array['sunrise','dolphins'],
   '[{"id":"Tiket Dolphin Watching Lovina","en":"Lovina Dolphin Watching Ticket"},
     {"id":"Kapten lokal berpengalaman","en":"Experienced local captain"},
     {"id":"Pelampung untuk setiap penumpang","en":"Life jacket for each passenger"},
     {"id":"Kopi atau teh sebelum dan sesudah perjalanan","en":"Coffee or tea before and after the trip"}]',
   '[]',
   '[{"minPax":1,"maxPax":null,"pricePerPersonIdr":75000}]', 10),
  ('private-sunrise', 'private', 120,
   'Dolphin Watching & Sunrise', 'Dolphin Watching & Sunrise',
   'Kapal khusus untuk rombonganmu, dengan rangkaian trip serupa open trip: menikmati matahari terbit dan kawanan lumba-lumba.',
   'A private boat dedicated to your group, following the same morning trip: sunrise and wild dolphins.',
   array['sunrise','dolphins'],
   '[{"id":"Tiket Dolphin Watching Lovina","en":"Lovina Dolphin Watching Ticket"},
     {"id":"Kapal pribadi untuk rombonganmu","en":"Private boat for your group"},
     {"id":"Kapten lokal berpengalaman","en":"Experienced local captain"},
     {"id":"Pelampung untuk setiap penumpang","en":"Life jacket for each passenger"},
     {"id":"Kopi atau teh sebelum dan sesudah perjalanan","en":"Coffee or tea before and after the trip"},
     {"id":"Shower & kamar mandi","en":"Shower & clean bathroom"},
     {"id":"Kapal dengan hammock","en":"Boat with hammock"},
     {"id":"Toilet di basecamp","en":"Toilet at basecamp"},
     {"id":"Area parkir luas","en":"Spacious parking area"}]',
   '[{"id":"Sarapan atau makan siang di restoran","en":"Breakfast or lunch at restaurant"}]',
   '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":350000},
     {"minPax":2,"maxPax":2,"pricePerPersonIdr":250000},
     {"minPax":3,"maxPax":3,"pricePerPersonIdr":200000},
     {"minPax":4,"maxPax":4,"pricePerPersonIdr":175000},
     {"minPax":5,"maxPax":null,"pricePerPersonIdr":150000}]', 20),
  ('private-all', 'private', 180,
   'All Activities', 'All Activities',
   'Paket paling lengkap. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, dengan kapal pribadi untuk rombonganmu.',
   'The complete morning package: sunrise, dolphins, swimming, snorkelling over the reef, with a private boat for your group.',
   array['sunrise','dolphins','swim','snorkeling'],
   '[{"id":"Tiket Dolphin Watching Lovina","en":"Lovina Dolphin Watching Ticket"},
     {"id":"Perlengkapan snorkeling","en":"Snorkelling equipment"},
     {"id":"Kapal pribadi untuk rombonganmu","en":"Private boat for your group"},
     {"id":"Kapten lokal berpengalaman","en":"Experienced local captain"},
     {"id":"Pelampung untuk setiap penumpang","en":"Life jacket for each passenger"},
     {"id":"Kopi atau teh sebelum dan sesudah perjalanan","en":"Coffee or tea before and after the trip"},
     {"id":"Shower & kamar mandi","en":"Shower & clean bathroom"},
     {"id":"Kapal dengan hammock","en":"Boat with hammock"},
     {"id":"Toilet di basecamp","en":"Toilet at basecamp"},
     {"id":"Area parkir luas","en":"Spacious parking area"}]',
   '[{"id":"Sarapan atau makan siang di restoran","en":"Breakfast or lunch at restaurant"}]',
   '[{"minPax":1,"maxPax":1,"pricePerPersonIdr":550000},
     {"minPax":2,"maxPax":2,"pricePerPersonIdr":400000},
     {"minPax":3,"maxPax":3,"pricePerPersonIdr":350000},
     {"minPax":4,"maxPax":4,"pricePerPersonIdr":300000},
     {"minPax":5,"maxPax":null,"pricePerPersonIdr":275000}]', 30),
  ('private-swim', 'private', 120,
   'Swimming with Dolphins', 'Swimming with Dolphins',
   'Kapten mendekat perlahan, lalu kamu bisa turun ke air saat kawanan sudah tenang. Langsung menuju lumba-lumba dengan kapal pribadi.',
   'The captain approaches gently so you can enter the water once the pod settles. Straight to the dolphins on your private boat.',
   array['dolphins','swim'],
   '[{"id":"Tiket Dolphin Watching Lovina","en":"Lovina Dolphin Watching Ticket"},
     {"id":"Kapal pribadi untuk rombonganmu","en":"Private boat for your group"},
     {"id":"Kapten lokal berpengalaman","en":"Experienced local captain"},
     {"id":"Pelampung untuk setiap penumpang","en":"Life jacket for each passenger"},
     {"id":"Kopi atau teh sebelum dan sesudah perjalanan","en":"Coffee or tea before and after the trip"},
     {"id":"Shower & kamar mandi","en":"Shower & clean bathroom"},
     {"id":"Kapal dengan hammock","en":"Boat with hammock"},
     {"id":"Toilet di basecamp","en":"Toilet at basecamp"},
     {"id":"Area parkir luas","en":"Spacious parking area"}]',
   '[{"id":"Sarapan atau makan siang di restoran","en":"Breakfast or lunch at restaurant"}]',
   '[{"minPax":1,"maxPax":2,"pricePerPersonIdr":125000},
     {"minPax":3,"maxPax":null,"pricePerPersonIdr":100000}]', 40),
  ('private-snorkeling', 'private', 60,
   'Snorkeling at the Coral Reef', 'Snorkeling at the Coral Reef',
   'Satu jam di karang terbaik Lovina, perlengkapan snorkeling sudah termasuk. Trip santai bersama rombonganmu.',
   'An hour over Lovina''s best coral reef, with snorkelling equipment included. A relaxed private trip for your group.',
   array['snorkeling'],
   '[{"id":"Tiket Dolphin Watching Lovina","en":"Lovina Dolphin Watching Ticket"},
     {"id":"Perlengkapan snorkeling","en":"Snorkelling equipment"},
     {"id":"Kapal pribadi untuk rombonganmu","en":"Private boat for your group"},
     {"id":"Kapten lokal berpengalaman","en":"Experienced local captain"},
     {"id":"Pelampung untuk setiap penumpang","en":"Life jacket for each passenger"},
     {"id":"Kopi atau teh sebelum dan sesudah perjalanan","en":"Coffee or tea before and after the trip"},
     {"id":"Shower & kamar mandi","en":"Shower & clean bathroom"},
     {"id":"Kapal dengan hammock","en":"Boat with hammock"},
     {"id":"Toilet di basecamp","en":"Toilet at basecamp"},
     {"id":"Area parkir luas","en":"Spacious parking area"}]',
   '[{"id":"Sarapan atau makan siang di restoran","en":"Breakfast or lunch at restaurant"}]',
   '[{"minPax":1,"maxPax":2,"pricePerPersonIdr":150000},
     {"minPax":3,"maxPax":null,"pricePerPersonIdr":100000}]', 50);

insert into public.add_ons
  (id, name_id, name_en, blurb_id, blurb_en, pricing, estimated, boats, covers_activity, sort_order)
values
  ('snorkeling', 'Snorkeling di Karang', 'Snorkelling over the Reef',
   'Satu jam di karang terbaik Lovina, alat sudah termasuk.',
   'One hour over Lovina''s best reef, equipment included.',
   '{"kind":"tiered","tiers":[{"minPax":1,"maxPax":2,"pricePerPersonIdr":150000},{"minPax":3,"maxPax":null,"pricePerPersonIdr":100000}]}',
   false, array['private'], 'snorkeling', 10),
  ('underwater-camera', 'Sewa Kamera Underwater atau GoPro', 'Underwater Camera or GoPro Rental',
   'Satu kamera untuk satu kapal. Hasil fotonya kami kirim setelah trip.',
   'One camera per boat. We send you the files after the trip.',
   '{"kind":"flat","priceIdr":150000}',
   true, array['sharing','private'], null, 20),
  ('breakfast', 'Paket Sarapan', 'Breakfast Package',
   'Nasi goreng atau pancake di restoran setelah trip.',
   'Fried rice or pancakes at the restaurant afterwards.',
   '{"kind":"perPerson","priceIdr":25000}',
   true, array['sharing','private'], null, 30);

insert into public.pickup_areas (id, name, lead_minutes, surcharge_idr, estimated, sort_order) values
  ('lovina', 'Lovina', 15, 0, false, 10),
  ('kalibukbuk', 'Kalibukbuk', 15, 0, false, 20),
  ('singaraja', 'Singaraja', 30, 0, false, 30),
  ('seririt', 'Seririt', 35, 100000, true, 40),
  ('munduk', 'Munduk', 60, 200000, true, 50),
  ('bedugul', 'Bedugul', 90, 300000, true, 60),
  ('ubud', 'Ubud', 180, 600000, true, 70),
  ('canggu', 'Canggu & Seminyak', 210, 700000, true, 80),
  ('kuta', 'Kuta & Bandara', 225, 750000, true, 90);
