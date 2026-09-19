export const id = {
  /*
    Judul dan deskripsi untuk mesin pencari, satu set per halaman.

    Ditulis terpisah dari salinan di layar karena dua pekerjaannya berbeda:
    judul di layar adalah sapaan, judul di hasil pencarian harus memuat kata
    yang benar-benar diketik orang, yaitu tempat dan jenis tripnya: "tour
    lumba-lumba", "Lovina", "harga". Judul dijaga paling panjang 60 karakter
    setelah nama merek ditambahkan dan deskripsi 160, supaya tidak terpotong.
    lib/seo.test.ts memeriksa keduanya, jadi naskah yang kepanjangan gagal di
    test, bukan diam-diam terpotong di Google.

    {from} diganti dengan harga termurah yang dihitung langsung dari
    content/packages.ts, jadi angka di hasil pencarian tidak pernah basi.
  */
  meta: {
    home: {
      title: "Tour Lumba-Lumba Lovina, Bali Utara",
      description:
        "Tour lumba-lumba di Pantai Lovina, Bali Utara, saat matahari terbit. Open trip mulai {from}/orang, private trip, snorkeling, dan layanan antar-jemput.",
    },
    about: {
      title: "Tentang Kami, Nelayan Lokal Lovina",
      description:
        "Operator tour lumba-lumba di Kalibukbuk, Lovina, milik keluarga nelayan setempat. Kapal dan kapten sendiri, tanpa perantara, dan kami tidak mengejar kawanan.",
    },
    packages: {
      title: "Harga Paket Tour Lumba-Lumba Lovina",
      description:
        "Harga tour lumba-lumba Lovina mulai {from}/orang: open trip, private trip, berenang bersama lumba-lumba, dan snorkeling di karang. Anak 0–5 tahun gratis.",
    },
    documentation: {
      title: "Foto Trip Lumba-Lumba di Lovina",
      description:
        "Foto asli dari perjalanan kami di perairan Lovina: kawanan lumba-lumba, terumbu karang, dan kapal yang akan kamu naiki. Bukan foto stok.",
    },
    booking: {
      title: "Pesan Tour Lumba-Lumba Lovina",
      description:
        "Pesan tour lumba-lumba Lovina: pilih tanggal, paket, dan jumlah orang, lalu kirim rinciannya ke WhatsApp. Pembayaran di hari keberangkatan.",
    },
    links: {
      title: "Semua Tautan Kami",
      description:
        "Satu halaman berisi semua cara menghubungi dan memesan trip Dolphin Lovina Dewata: WhatsApp, harga, foto trip, titik kumpul, dan ulasan Google.",
    },
  },
  /*
    Baris di bawah judul pada gambar yang muncul saat tautan situs ini
    dibagikan di WhatsApp, Facebook atau X. Judul gambarnya diambil dari
    `meta`, dan {from} diganti harga termurah seperti di deskripsi.
  */
  share: {
    tagline: "Mulai {from}/orang · Pantai Lovina, Bali Utara",
  },
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    packages: "Paket",
    documentation: "Dokumentasi",
    booking: "Pesan",
    cta: "Hitung Harga",
    menu: "Menu",
    close: "Tutup",
  },
  prefs: {
    language: "Bahasa",
    currency: "Mata Uang",
    domestic: "Domestik",
    international: "Mancanegara",
  },
  hero: {
    heading: "Empat jam pertama di laut Lovina.",
    lede: "Kapal berangkat pukul 06.00. Pilih area penginapanmu, dan kami akan menghitung perkiraan waktu penjemputan agar kamu tidak perlu menebak kapan harus bangun.",
    /*
      Tiga babak, masing-masing menjawab pertanyaan yang berbeda: seperti apa
      pengalamannya, bagaimana paginya berjalan, dan apa yang membedakan kami
      dari kapal lain di pantai yang sama. Judul, foto dan kedua tombolnya
      berganti bersama setiap sepuluh detik, jadi tombol di babak perjalanan
      mengantar ke itinerary, bukan ke halaman pemesanan.

      Tidak ada label di atas judul: yang pertama dibaca di layar pertama adalah
      judulnya sendiri.

      Sapaannya "kamu", sama seperti seluruh isi situs. Naskah revisi dari klien
      memakai "Anda", tapi mencampur keduanya membuat halaman ini terdengar
      seperti ditulis dua orang yang berbeda.
    */
    slides: [
      {
        heading: "Nikmati pesona laut Lovina.",
        lede: "Jelajahi perairan Lovina dengan perahu lokal, saksikan kehidupan laut dari dekat, lanjut snorkeling, lalu sarapan setelah kembali ke darat.",
        primaryCta: "Hitung Harga Trip",
        secondaryCta: "Lihat Semua Paket",
      },
      {
        heading: "Pagi dimulai lebih awal di laut.",
        lede: "Perjalanan dimulai pukul 06.00. Kamu tiba di titik kumpul pukul 05.45, naik ke perahu, dan pagimu dimulai dari sana.",
        primaryCta: "Lihat Semua Paket",
        secondaryCta: "Lihat Itinerary",
      },
      {
        heading: "Kami tidak mengejar, kami menunggu.",
        lede: "Begitu lumba-lumba muncul, mesin kapal kami matikan dan kami menjaga jarak. Kamu bisa menikmati momen yang alami tanpa perlu mengganggu mereka.",
        primaryCta: "Kenali Pengalaman Kami",
        secondaryCta: "Pesan Sekarang",
      },
    ],
    pickupTitle: "Jam Berapa Kamu Harus Bangun? Kami Hitungkan.",
    pickupLabel: "Kamu menginap di area mana?",
    pickupPlaceholder: "Pilih area penginapan",
    pickupResultLead: "Sopir menjemput pukul",
    pickupResultTrail: "dari",
    pickupIdle: "Pilih area penginapan untuk melihat perkiraan waktu penjemputanmu.",
    surcharge: "Biaya antar-jemput",
    /* Dikenakan sekali per kendaraan, bukan per orang. */
    surchargeUnit: "/kendaraan",
    surchargeFree: "Tanpa biaya antar-jemput",
    slideLabel: "Gambar",
    factFrom: "Mulai dari",
    /*
      Empat fasilitas yang dibaca paling awal, tepat di bawah tombol.

      Daftar dan urutannya ditentukan klien: antar-jemput, coffee break,
      breakfast/lunch, lalu kamar mandi. Ditulis Title Case supaya sebaris
      dengan judul item di section lain, dan tanpa syarat di dalam label —
      rincian area penjemputan dan biaya tambahan tetap dibaca di
      `pickups.ts` serta di halaman harga.
    */
    highlights: {
      pickup: "Layanan Antar-Jemput Tersedia",
      coffeeBreak: "Coffee Break Sebelum & Sesudah Trip",
      meal: "Breakfast / Lunch Tersedia",
      shower: "Kamar Mandi & Shower",
    },
  },
  schedule: {
    caption: "Urutan acara pagi itu",
    pickup: "Dijemput",
    meeting: "Tiba di titik kumpul",
    departure: "Kapal berangkat",
    back: "Kembali ke darat",
  },
  trust: {
    heading: "Yang sudah pasti",
    items: [
      { value: "05.45", label: "Waktu Tiba di Titik Kumpul" },
      { value: "10 orang", label: "Kapasitas Maksimal per Kapal" },
      { value: "Gratis", label: "Untuk Anak 0–5 Tahun" },
    ],
  },
  packages: {
    title: "Pilih Pengalamanmu",
    lede: "Pilih pengalaman yang paling sesuai untuk perjalananmu. Nikmati open trip bersama wisatawan lain atau pilih private trip untuk pengalaman yang lebih leluasa bersama rombonganmu.",
    boatFilterLabel: "Pilih jenis kapal",
    sharingTab: "Open Trip",
    privateTab: "Private Trip",
    sharingNote: "Semua tamu membayar harga yang sama—datang sendiri pun tetap tanpa biaya tambahan. Kamu akan berbagi kapal dengan tamu lain (total 8 sampai 10 orang), berangkat dan selesai bersama dengan durasi ±2 jam.",
    privateNote: "Kapal khusus untuk rombonganmu, dan harga per orang makin hemat seiring bertambahnya jumlah rombongan. Kamu bebas memilih jam berangkat antara pukul 06.00 hingga 08.00, begitu juga durasi tripnya.",
    perPerson: "/orang",
    from: "Mulai dari",
    flatRate: "Harga tetap, berapa pun jumlah peserta",
    tierHeadPax: "Jumlah orang",
    tierHeadPrice: "Harga per orang",
    includesTitle: "SUDAH TERMASUK",
    excludesTitle: "BELUM TERMASUK",
    activitiesTitle: "Isi Trip",
    duration: "Durasi",
    select: "Pilih Paket",
    person: "orang",
    people: "orang",
    rangeTo: "sampai",
    personPlus: "orang ke atas",
  },
  packageNames: {
    "sharing-sunrise": "Dolphin Watching & Sunrise",
    "private-sunrise": "Dolphin Watching & Sunrise",
    "private-all": "All Activities",
    "private-swim": "Swimming with Dolphins",
    "private-snorkeling": "Snorkeling at the Coral Reef",
  },
  packageBlurbs: {
    "sharing-sunrise": "Pilihan hemat untuk menikmati pengalaman dolphin watching dan matahari terbit bersama wisatawan lainnya. Cocok untuk kamu yang bepergian sendiri maupun bersama teman.",
    "private-sunrise": "Kapal khusus untuk rombonganmu, dengan rangkaian trip serupa open trip: menikmati matahari terbit dan kawanan lumba-lumba.",
    "private-all": "Paket paling lengkap. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, dengan kapal pribadi untuk rombonganmu.",
    "private-swim": "Kapten mendekat perlahan, lalu kamu bisa turun ke air saat kawanan sudah tenang. Langsung menuju lumba-lumba dengan kapal pribadi.",
    "private-snorkeling": "Satu jam di karang terbaik Lovina, perlengkapan snorkeling sudah termasuk. Trip santai bersama rombonganmu.",
  },
  includes: {
    ticket: "Tiket Dolphin Watching Lovina",
    privateBoat: "Kapal pribadi untuk rombonganmu",
    captain: "Kapten lokal berpengalaman",
    lifeJacket: "Pelampung untuk setiap penumpang",
    snorkelGear: "Perlengkapan snorkeling",
    coffeeBreak: "Kopi atau teh sebelum dan sesudah perjalanan",
    meal: "Sarapan atau makan siang di restoran",
    hammock: "Kapal dengan hammock",
    toilet: "Toilet di basecamp",
    shower: "Shower & kamar mandi",
    parking: "Area parkir luas",
    flexibleDeparture: "Jam berangkat bebas kamu tentukan",
  },
  activities: {
    sunrise: "Matahari terbit di laut",
    dolphins: "Melihat kawanan lumba-lumba",
    swim: "Berenang bersama lumba-lumba",
    snorkeling: "Snorkeling di karang",
    meal: "Sarapan setelah trip",
  },
  addOns: {
    title: "Tambahan",
    lede: "Centang yang kamu perlukan. Harganya langsung masuk ke ringkasan.",
    perBooking: "per rombongan",
    perPerson: "per orang",
    estimated: "Harga perkiraan, kami konfirmasi lewat WhatsApp",
    unavailable: "Tidak tersedia di open trip",
    names: {
      snorkeling: "Snorkeling di Karang",
      underwaterCamera: "Sewa Kamera Underwater atau GoPro",
      breakfast: "Paket Sarapan",
    },
    blurbs: {
      snorkeling: "Satu jam di karang terbaik Lovina, alat sudah termasuk.",
      underwaterCamera: "Satu kamera untuk satu kapal. Hasil fotonya kami kirim setelah trip.",
      breakfast: "Nasi goreng atau pancake di restoran setelah trip.",
    },
  },
  itinerary: {
    title: "Rangkaian Trip Pagimu",
    lede: "Waktu di bawah merupakan perkiraan untuk rombongan empat orang, dan dapat menyesuaikan dengan kondisi di laut.",
    /*
      Judul tiap tahap memakai Title Case atas permintaan klien, jadi kolom jam
      dan kolom judulnya terbaca sebagai satu daftar acara, bukan sebagai tujuh
      kalimat. Isinya tetap kalimat biasa.
    */
    beats: {
      meet: { title: "Tiba di Titik Kumpul", body: "Kopi atau teh sambil menunggu kapal disiapkan." },
      depart: { title: "Kapal Berangkat", body: "Berangkat dari Pantai Lovina." },
      sunrise: { title: "Matahari Terbit", body: "Saksikan matahari terbit sambil menikmati momen melihat lumba-lumba di laut Lovina." },
      swim: { title: "Berenang Bersama Lumba-Lumba", body: "Rasakan sensasi berenang lebih dekat bersama lumba-lumba di perairan Lovina." },
      snorkel: { title: "Snorkeling di Terumbu Karang", body: "Jelajahi keindahan bawah laut Lovina dengan kedalaman sekitar 3–5 meter." },
      /* Sarapan tidak termasuk paket, jadi statusnya dibawa di barisnya sendiri. */
      meal: { title: "Kembali ke Darat", body: "Sarapan atau makan siang di restoran — add-on." },
      hotel: { title: "Kembali ke Hotel", body: "Mandi, berganti pakaian, lalu kembali ke hotel." },
    },
    footnote: "Jamnya bisa bergeser mengikuti cuaca dan ramainya kapal di laut. Kapten yang memutuskan.",
  },
  facilities: {
    title: "Fasilitas Trip Anda",
    lede: "Nikmati perjalanan dengan fasilitas yang telah kami siapkan untuk kenyamanan Anda.",
    safetyTitle: "Keamanan & Kenyamanan",
    safetyLede: "Kami mengutamakan keamanan dan kenyamananmu selama menikmati perjalanan di laut Lovina.",
    /*
      Delapan kartu, bukan enam. Kamar mandi dan makan di restoran sudah lama
      jadi bagian dari paginya, tapi selama ini hanya muncul di daftar isi
      paket, jadi tamu yang berhenti membaca di band ini tidak pernah tahu.
    */
    items: {
      privateBoat: { title: "Kapal Besar", body: "Kapasitas hingga 10 orang, dilengkapi hammock untuk bersantai." },
      captain: { title: "Kapten Lokal", body: "Kapten lokal berpengalaman yang mengenal perairan Lovina." },
      lifeJacket: { title: "Pelampung", body: "Tersedia untuk setiap penumpang dan diperiksa sebelum keberangkatan." },
      snorkelGear: { title: "Alat Snorkeling", body: "Masker, snorkel, dan fin untuk pengalaman snorkeling yang nyaman." },
      hammock: { title: "Hammock", body: "Tempat bersantai sambil menikmati suasana laut Lovina." },
      coffeeBreak: { title: "Kopi dan Teh", body: "Disediakan sebelum dan setelah trip." },
      shower: { title: "Kamar Mandi & Shower", body: "Tersedia untuk membersihkan diri dan berganti pakaian." },
      meal: { title: "Sarapan / Makan Siang", body: "Nikmati hidangan sebelum/setelah perjalanan di restoran." },
    },
    safetyItems: {
      jacketEveryone: { title: "Pelampung untuk Semua", body: "Pelampung tersedia untuk setiap penumpang selama perjalanan." },
      capacityLimit: { title: "Kapasitas Dibatasi", body: "Kapasitas kapal dibatasi hingga 10 orang untuk perjalanan yang lebih nyaman." },
      weatherCall: { title: "Cuaca yang Menentukan", body: "Jika kondisi laut tidak memungkinkan, jadwal trip dapat disesuaikan demi keamananmu." },
      distanceRule: { title: "Kami Menjaga Jarak", body: "Kami menjaga jarak dan tidak mengejar lumba-lumba agar kamu dapat menikmati momen dengan lebih nyaman." },
    },
  },
  policies: {
    title: "Yang Perlu Diketahui Sebelum Memesan",
    items: [
      { title: "Pembayaran di Hari Keberangkatan", body: "Pembayaran dilakukan pada hari keberangkatan melalui metode yang tersedia." },
      { title: "Anak Usia 0 sampai 5 Tahun Gratis", body: "Anak usia 0–5 tahun gratis. Mulai usia 6 tahun dikenakan harga normal." },
      { title: "Titik Kumpul Kami Kirim lewat WhatsApp", body: "Lokasi titik kumpul akan dikirim melalui WhatsApp sehari sebelum keberangkatan." },
      { title: "Cuaca Bisa Menggeser Jadwal", body: "Jika kondisi cuaca atau laut tidak memungkinkan, jadwal dapat disesuaikan demi keamanan." },
    ],
  },
  gallery: {
    title: "Dokumentasi Perjalanan",
    lede: "Abadikan momen bersama lumba-lumba, keindahan laut, dan pengalamanmu selama trip di Lovina.",
    cta: "Lihat Dokumentasi",
    filters: {
      all: "Semua",
      watching: "Melihat Lumba-Lumba",
      swimming: "Berenang",
      snorkeling: "Snorkeling",
    },
    empty: "Belum ada foto untuk kategori ini.",
    open: "Perbesar foto",
    close: "Tutup",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    counter: "Foto",
    alt: {
      pod: "Kawanan lumba-lumba muncul di dekat kapal",
      towed: "Tamu ditarik kapal sambil melihat lumba-lumba",
      sunriseBoat: "Kapal tradisional saat matahari terbit di Lovina",
      reef: "Terumbu karang di perairan dangkal Lovina",
      swimmer: "Tamu berenang di laut terbuka",
      fish: "Ikan karang berwarna di sekitar terumbu",
      horizon: "Garis cakrawala Laut Bali dari atas kapal",
      surface: "Permukaan laut jernih dilihat dari atas kapal",
      coral: "Formasi karang di kedalaman sekitar empat meter",
      hammock: "Hammock di kapal menghadap laut lepas",
      leap: "Lumba-lumba melompat di depan perahu saat matahari terbit di Lovina",
      morningBoat: "Perahu jukung di laut yang tenang pada pagi hari",
      shallows: "Perairan dangkal tempat snorkeling dimulai",
      portrait: "Seekor lumba-lumba berenang dekat permukaan di perairan Lovina",
      dawnDeparture: "Kapal meninggalkan Pantai Lovina saat langit masih gelap",
    },
  },
  reviews: {
    title: "Kata Tamu Kami",
    basedOn: "Berdasarkan 21 Ulasan Google",
    rating: "Sangat Baik",
    viewAll: "Lihat Semua Ulasan di Google",
  },
  links: {
    title: "Semua Tautan Kami",
    lede: "Satu halaman berisi semua cara menghubungi dan memesan. Simpan halaman ini kalau kamu ingin membukanya lagi nanti.",
    whatsapp: "Chat WhatsApp",
    whatsappSub: "Balasan paling cepat, biasanya kurang dari satu jam",
    booking: "Hitung Harga Trip",
    bookingSub: "Susun rinciannya, lalu kirim ke WhatsApp",
    packages: "Daftar Harga Lengkap",
    packagesSub: "Open trip dan private trip",
    gallery: "Foto Trip",
    gallerySub: "Foto asli dari trip kami sendiri",
    maps: "Titik Kumpul di Google Maps",
    mapsSub: "Pantai Kalibukbuk, Lovina",
    instagram: "Instagram",
    instagramSub: "Foto-foto terbaru dari laut",
    tiktok: "TikTok",
    tiktokSub: "Video pendek dari trip pagi kami",
    reviewUs: "Tulis Ulasan di Google",
    reviewUsSub: "Kalau pagimu menyenangkan, ulasanmu sangat membantu kami",
  },
  about: {
    title: "Tentang Kami",
    lede: "Operator kecil di Pantai Kalibukbuk, Lovina. Kapal sendiri, kapten sendiri, tanpa perantara.",
    storyTitle: "Kapten dan Kapalnya",
    story: "Dolphin Lovina Dewata dijalankan oleh keluarga nelayan Lovina. Kapal yang kamu naiki adalah kapal yang sama yang kami pakai melaut mencari ikan, dan kapten yang menemanimu sudah keluar masuk perairan ini sejak sebelum ada turis di pantai ini. Itu sebabnya kami tahu di mana kawanan biasanya lewat, dan tahu kapan sebaiknya tidak dipaksakan.",
    whyTitle: "Kenapa di Lovina",
    why: "Lovina menghadap ke utara, ke Laut Bali yang jauh lebih tenang daripada pantai selatan. Kawanan lumba-lumba hidung botol, spinner, dan paus pilot melintas dekat pantai hampir setiap pagi, cukup dekat sehingga kapal kecil bisa sampai dalam setengah jam.",
    ethicsTitle: "Cara Kami Mendekati Kawanan",
    ethics: "Mesin kami matikan begitu kawanan muncul, dan kami tidak mengejar. Kapal tidak memotong jalur kawanan, tidak memisahkan induk dari anaknya, dan tidak menyalakan mesin keras-keras di dekat mereka. Kalau kawanannya terlihat terganggu, kami mundur. Kadang itu berarti kamu melihat mereka dari jarak yang lebih jauh, dan kami memang memilih begitu.",
    ethicsPoints: [
      "Mesin dimatikan saat mendekat",
      "Tidak mengejar dan tidak memotong jalur kawanan",
      "Kami mundur kalau kawanan terlihat terganggu",
      "Maksimal 10 orang per kapal",
    ],
  },
  booking: {
    title: "Hitung Harga Tripmu",
    lede: "Tidak ada pembayaran di halaman ini. Kamu tinggal menyusun rinciannya, lalu mengirimkannya ke WhatsApp kami.",
    pickupModeQuestion: "Cara Kamu Menuju Titik Kumpul",
    pickupModePickup: "Dijemput di Penginapan",
    pickupModeSelf: "Datang Sendiri",
    pickupSelfNote: "Kamu datang sendiri ke Pantai Kalibukbuk, Lovina, paling lambat pukul 05.45. Tidak ada biaya penjemputan.",
    pickupSelfAnswer: "Datang Sendiri ke Titik Kumpul",
    stepDate: "Pilih Tanggal",
    stepPickup: "Daerah Penjemputan",
    stepPackage: "Pilih Paket",
    stepPax: "Jumlah Orang",
    stepAddOns: "Tambahan",
    /*
      Empat langkah, satu per layar. Rel di atas panel yang menyebut nomor dan
      jawaban tiap langkah, jadi tamu tahu apa yang sudah dia isi tanpa harus
      menggulir balik ke atas.
    */
    back: "Kembali",
    next: "Lanjut",
    notChosen: "Belum dipilih",
    /*
      Balasan untuk langkah yang jawabannya bisa lebih dari satu. Menyebut
      semuanya membuat chip itu jadi balon empat baris, padahal namanya sudah
      tercentang di baris bawahnya dan dirinci harganya di ringkasan, jadi
      chip cukup menyebut berapa banyak. Ditulis untuk didahului angka.
    */
    chosenCount: "dipilih",
    stepDateHint: "Pilih tanggal keberangkatan pagimu. Tur lumba-lumba berangkat setiap pagi saat matahari terbit.",
    stepPickupHint: "Jam jemput dan biaya antarnya kami hitung dari sini.",
    stepPackageHint: "Open trip paling hemat dan tetap bisa dipesan walau kamu datang sendiri. Private trip bebas menentukan jam berangkat dan lama tripnya.",
    stepPaxHint: "Harga per orang makin hemat seiring bertambahnya jumlah rombongan.",
    stepPaxHintFlat: "Harga per orangnya tetap sama, jadi datang sendiri pun tidak ada biaya tambahan.",
    stepAddOnsHint: "Centang jika ada yang kamu perlukan. Langkah ini boleh dilewati.",
    summaryTitle: "Ringkasan",
    summaryEmpty: "Pilih paket dulu untuk melihat perhitungannya.",
    total: "Total",
    estimatedNote: "Ada beberapa harga perkiraan di rincian ini. Angka pastinya kami konfirmasi lewat WhatsApp sebelum kamu menyetujui apa pun.",
    usdNote: "Kurs indikatif. Pembayaran tetap dalam rupiah.",
    adults: "Usia 6 tahun ke atas",
    children: "Anak usia 0 sampai 5 tahun",
    childrenFree: "gratis",
    datePresetsLabel: "Pilihan Cepat",
    datePresetTomorrow: "Besok",
    datePresetInTwoDays: "Lusa",
    datePresetWeekend: "Akhir Pekan",
    dateDepartureNote: "Keberangkatan Pagi Hari (05.30–06.00 WITA)",
    dateSelected: "Tanggal Tur",
    prevMonth: "Bulan Sebelumnya",
    nextMonth: "Bulan Berikutnya",
    whatsappCta: "Kirim Rincian Ini ke WhatsApp",
    whatsappHint: "WhatsApp akan terbuka dengan pesan yang sudah tersusun. Kamu masih bisa menyesuaikannya sebelum mengirim.",
    meetingTitle: "Titik Kumpul",
    meetingBody: "Harap tiba paling lambat pukul 05.45.",
    openMaps: "Buka di Google Maps",
    pickupTimeNote: "Sopir menjemput pukul",
    /*
      Pesan galat. Ditulis sebagai instruksi, bukan sebagai tuduhan: yang
      dibutuhkan tamu adalah tahu langkah mana yang harus dia isi, bukan tahu
      bahwa dia salah.
    */
    errorTitle: "Masih ada satu langkah yang belum diisi",
    errorDate: "Pilih tanggal tur terlebih dahulu.",
    errorPickup: "Pilih daerah penginapanmu terlebih dahulu agar perkiraan jam jemput di pesan WhatsApp sudah sesuai.",
  },
  whatsapp: {
    greeting: "Halo Dolphin Lovina Dewata, saya mau tanya soal trip berikut.",
    dateLine: "Tanggal Tur",
    packageLine: "Paket",
    paxLine: "Jumlah Orang",
    childrenLine: "Anak Usia 0 sampai 5 Tahun",
    pickupLine: "Penjemputan",
    pickupTimeLine: "Perkiraan Jam Jemput",
    addOnsLine: "Tambahan",
    totalLine: "Perkiraan Total",
    closing: "Apakah pada tanggal tersebut masih tersedia?",
  },
  /*
    Plat penutup di bawah setiap halaman. Naskahnya dipisahkan dari `booking`
    supaya judul halaman /booking tidak ikut berubah. Sapaannya tetap "kamu"
    seperti seluruh isi situs, walau naskah revisi klien menulis "Anda".
  */
  closingCta: {
    title: "Siap Menikmati Trip di Lovina?",
    lede: "Pilih paket dan jumlah peserta, lalu kirim detail perjalananmu melalui WhatsApp.",
    primaryCta: "Hitung Harga Trip",
  },
  footer: {
    tagline:
      "Trip lumba-lumba dan aktivitas laut saat matahari terbit di Lovina, Bali Utara.",
    contactTitle: "Hubungi Kami",
    exploreTitle: "Jelajahi",
    whatsapp: "Chat WhatsApp",
    linktree: "Semua Tautan Kami",
    instagram: "Instagram",
    tiktok: "TikTok",
    meetingPointTitle: "Titik Kumpul",
    rights: "Semua hak dilindungi.",
  },
  common: {
    from: "Mulai dari",
    hours: "jam",
    people: "orang",
    skipToContent: "Lompat ke konten utama",
    loading: "Memuat halaman",
    imageLoading: "Memuat foto",
    notFoundCode: "404",
    notFoundTitle: "Halaman ini tidak ada",
    notFoundBody:
      "Tautan yang kamu buka mungkin salah ketik, atau sudah kami pindahkan. Tiga tautan di bawah ini masih berfungsi.",
    notFoundDeparture: "Kapal berikutnya tetap berangkat pukul",
  },
} as const;

/**
 * The Indonesian dictionary is the shape of record. Widen keeps the key
 * structure and array lengths enforced while letting each translation supply
 * its own strings, so a missing or misspelled key still fails the build.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { -readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof id>;
