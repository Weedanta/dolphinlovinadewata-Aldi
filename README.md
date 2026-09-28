<div align="center">

<img src="public/brand/logo.png" alt="Dolphin Lovina Dewata" width="120" />

# Dolphin Lovina Dewata

**Website resmi tur lumba-lumba saat matahari terbit di Pantai Lovina, Bali Utara.**

Pengunjung bisa melihat paket, menghitung harga sendiri, lalu mengirim pesanan langsung lewat WhatsApp, dalam Bahasa Indonesia maupun Inggris.

[🌐 dolphinlovinadewata.com](https://dolphinlovinadewata.com) ·
[📸 Instagram](https://www.instagram.com/dolphinlovinadewata/) ·
[🎵 TikTok](https://www.tiktok.com/@dolphinlovinadewata)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-catalog-3ECF8E?logo=supabase&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-tested-6E9F18?logo=vitest&logoColor=white)

</div>

---

## Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Halaman](#️-halaman)
- [Teknologi](#-teknologi)
- [Mulai Cepat](#-mulai-cepat)
- [Variabel Lingkungan](#-variabel-lingkungan)
- [Perintah](#-perintah)
- [Struktur Proyek](#️-struktur-proyek)
- [Panel Admin & Katalog](#️-panel-admin--katalog)
- [Aturan Desain](#-aturan-desain)
- [Performa](#-performa)
- [Deploy](#️-deploy)
- [Dokumentasi Lanjutan](#-dokumentasi-lanjutan)

---

## ✨ Fitur Utama

| | Fitur | Keterangan |
|---|---|---|
| 🌅 | **Hero carousel** | Tiga bab cerita (pengalaman, perjalanan, keunikan), masing-masing dengan foto, judul, dan tombol sendiri. Slide berganti setiap 10 detik. |
| 🧮 | **Kalkulator harga** | Pilih paket, jumlah orang, add-on, dan area jemput. Total dihitung langsung di browser. |
| 💬 | **Booking via WhatsApp** | Ringkasan pesanan lengkap langsung terkirim ke WhatsApp operator, tanpa form atau akun. |
| 🌏 | **Dua bahasa, dua mata uang** | Bahasa Indonesia dan Inggris. Harga dolar memakai kurs live yang diperbarui tiap 12 jam, dengan kurs cadangan kalau sumbernya gagal. |
| 🛠️ | **Panel admin** | Pemilik bisa mengubah paket, harga, add-on, area jemput, dan foto sendiri di `/admin`, tanpa perlu developer. |
| 🔍 | **SEO lengkap** | Metadata per halaman, hreflang, sitemap, robots, data terstruktur (JSON-LD), dan gambar OG dinamis. |
| ♿ | **Aksesibel** | Kontras warna lolos WCAG AA, skip link, label ARIA, dan animasi yang menghormati `prefers-reduced-motion`. |

---

## 🗺️ Halaman

Semua halaman publik ada di bawah prefix bahasa: `/id/...` atau `/en/...`.

| Rute | Isi |
|---|---|
| `/[locale]` | Beranda: hero, jemput, paket, itinerary, fasilitas & keselamatan, galeri, ulasan, kebijakan |
| `/[locale]/package` | Semua paket (open trip & private) beserta detailnya |
| `/[locale]/booking` | Pembuat pesanan dan ringkasan harga, lalu kirim ke WhatsApp |
| `/[locale]/about` | Cerita dan cara kerja operator |
| `/[locale]/documentation` | Galeri foto perjalanan |
| `/[locale]/links` | Halaman tautan untuk bio media sosial |
| `/admin` | Panel admin (Bahasa Indonesia saja, `noindex`, login email + password) |

Pengalihan bahasa diatur di [`proxy.ts`](proxy.ts) (pengganti middleware di Next.js 16).

---

## 🧰 Teknologi

| Lapisan | Pilihan |
|---|---|
| Framework | **Next.js 16** (App Router, halaman statis / SSG) |
| UI | **React 19**, TypeScript mode strict |
| Styling | **Tailwind CSS v4**: token di `@theme` dalam [`app/globals.css`](app/globals.css), tanpa `tailwind.config.js` |
| Animasi | **Motion** (Framer Motion) lewat `LazyMotion` + komponen `m` |
| Ikon | `lucide-react` |
| Data & auth | **Supabase** (Postgres + Row Level Security + Storage) |
| Gambar | `next/image` dengan AVIF/WebP, `sharp` |
| Tes | **Vitest** |
| Hosting | Vercel |

---

## 🚀 Mulai Cepat

**Prasyarat:** Node.js 20+ dan npm.

```bash
# 1. Clone repositori
git clone https://github.com/Weedanta/dolphinlovinadewata-Aldi.git
cd dolphinlovinadewata-Aldi

# 2. Pasang dependensi
npm install

# 3. Siapkan variabel lingkungan
cp .env.example .env.local   # lalu isi nilainya

# 4. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Kamu akan diarahkan ke `/id` atau `/en`.

> **Tanpa Supabase pun situs tetap jalan.** Kalau katalog tidak bisa dibaca, situs memakai [`lib/catalog/seed.ts`](lib/catalog/seed.ts) sebagai cadangan dan mencatat `[catalog] Supabase read failed` di log.

---

## 🔐 Variabel Lingkungan

| Variabel | Wajib | Kegunaan |
|---|:---:|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | URL proyek Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Kunci publik (anon). Aman di browser karena akses diatur oleh RLS |
| `NEXT_PUBLIC_SITE_URL` | ➖ | Origin kanonik untuk metadata, hreflang, dan sitemap |
| `NEXT_PUBLIC_USD_RATE` | ➖ | Kurs IDR→USD cadangan kalau kurs live gagal diambil |
| `GOOGLE_SITE_VERIFICATION` | ➖ | Token verifikasi Google Search Console |

Proyek ini **tidak** memakai service-role key. Semua penulisan dari admin berjalan sebagai admin yang sedang login, jadi Row Level Security yang menentukan izinnya.

---

## 📜 Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |
| `npm test` | Menjalankan seluruh tes Vitest |
| `npm run test:watch` | Tes dalam mode watch |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Cek tipe TypeScript |

---

## 🗂️ Struktur Proyek

```
app/
├── [locale]/            # Situs publik (id / en)
│   ├── (site)/          # Beranda, package, booking, about, documentation
│   ├── links/           # Halaman link-in-bio
│   └── og/              # Gambar Open Graph dinamis
├── admin/               # Panel admin (root layout sendiri)
└── globals.css          # Token desain & utilitas

components/              # Arsitektur atomic, 5 lapis
├── ui/                  # Primitif dasar
├── atoms/               # Stack, Cluster, Container, Section, Price, Reveal, …
├── molecules/           # NavLink, PriceTierRow, FacilityCard, PolicyItem, …
├── organisms/           # HeroCarousel, PickupPicker, PackageCard, QuoteSummary, …
├── sections/            # Satu bagian halaman utuh
└── providers/           # Preferences, Catalog, Quote, Motion

content/                 # Konten statis: itinerary, galeri, fasilitas, ulasan, kamus id/en
lib/                     # Logika murni: pricing, catalog, rates, i18n, seo, whatsapp
supabase/migrations/     # Skema database & kebijakan RLS
docs/                    # Arsitektur, sistem desain, panduan admin
```

> **Aturan penting:** file halaman (`app/**/page.tsx`) dan section (`components/sections/*`) tidak boleh berisi `<div>` mentah atau `className` layout mentah. Semuanya disusun dari atom dan komponen yang sudah ada.

---

## 🛠️ Panel Admin & Katalog

Harga dan paket adalah **data, bukan kode**. Tabel `packages`, `add_ons`, dan `pickup_areas` di Supabase menyimpan nama dan deskripsi dalam dua bahasa, tingkatan harga, daftar yang termasuk dan tidak termasuk, foto, urutan, dan status tampil.

```
Admin menyimpan  →  Server Action (sebagai admin)  →  RLS mengizinkan
                 →  updateTag("catalog")  →  cache katalog kedaluwarsa
                 →  kunjungan berikutnya membaca data baru dari Supabase
```

- Foto paket dikompres di browser sampai **maksimal 2 MB**, lalu diunggah ke bucket `package-photos`.
- Logika harga (`resolveTier`, `quote`, `chargeablePax`) ada di [`lib/pricing.ts`](lib/pricing.ts) dan diuji dengan Vitest.
- Panduan lengkap: [docs/ADMIN.md](docs/ADMIN.md).

---

## 🎨 Aturan Desain

Palet diambil dari laut, dengan warna yang tegas (tidak pastel):

| Warna | Hex | Dipakai untuk |
|---|---|---|
| 🟦 Midnight | `#04182E` | Bagian gelap, footer, kartu terpilih |
| 🔵 Current | `#0B6BD4` | Satu-satunya warna isi, artinya "aksi" |
| 🩵 Aqua | `#12B5C9` | Centang, tanda, dan aksen di latar gelap |
| ⬜ Paper | `#F5F2EA` | Latar halaman (dengan `#E8E1D1` sand sebagai latar kedua) |

- Font **Plus Jakarta Sans** untuk semua teks. **Geist Mono** hanya untuk jam dan kode mata uang.
- Tanpa efek kaca (glassy) dan tanpa tepi putih transparan. Panel dibedakan dengan warna solid dan bayangan.
- Hanya **satu hero** (di beranda). Halaman lain dibuka dengan `PageIntro`.
- Animasi hanya pada `transform` dan `opacity`. Konten di atas lipatan (above the fold) tidak boleh disembunyikan saat halaman pertama dimuat.

Detail lengkap: [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).

---

## ⚡ Performa

Beberapa keputusan untuk menjaga Lighthouse tetap tinggi:

- **Halaman statis (SSG)** untuk semua rute publik, tanpa skeleton loading yang menggeser layout.
- **Gambar AVIF → WebP** lewat `next/image`. Foto hero memakai kualitas 90 tapi tetap lebih ringan dari WebP kualitas 75.
- **`sizes` yang sadar `object-cover`**, supaya ponsel tegak mendapat resolusi yang cukup tajam.
- **CSS inline** (`experimental.inlineCss`), jadi tidak ada request CSS yang menahan render.
- **Mesin animasi dimuat setelah hidrasi** (`LazyMotion`), sehingga sekitar 130 KB JavaScript keluar dari jalur kritis.
- **Kurs live di-cache 12 jam** oleh Next, jadi hanya satu request per periode.

> Saat menguji dengan Lighthouse, gunakan jendela **Incognito** atau [PageSpeed Insights](https://pagespeed.web.dev). Ekstensi browser ikut terhitung dan bisa menurunkan skor.

---

## ☁️ Deploy

Proyek ini dirancang untuk **Vercel**:

1. Impor repositori ke Vercel.
2. Isi variabel lingkungan dari tabel di atas pada **Project Settings → Environment Variables**.
3. Jalankan migrasi di [`supabase/migrations/`](supabase/migrations) pada proyek Supabase.
4. Deploy. Setiap push ke branch produksi akan membangun ulang situs.

---

## 📚 Dokumentasi Lanjutan

| Dokumen | Isi |
|---|---|
| [docs/README.md](docs/README.md) | Indeks dokumentasi |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Arsitektur sistem |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Sistem desain "The Dawn Window" |
| [docs/ADMIN.md](docs/ADMIN.md) | Panel admin & katalog Supabase |
| [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md) | Rencana implementasi |
| [CLAUDE.md](CLAUDE.md) · [AGENTS.md](AGENTS.md) | Aturan untuk AI agent & konvensi Next.js 16 |

---

<div align="center">

Dibuat dengan 🐬 untuk pagi yang tenang di Lovina, Buleleng, Bali.

</div>
