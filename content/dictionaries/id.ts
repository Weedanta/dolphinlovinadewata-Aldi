export const id = {
  /*
    Judul dan deskripsi untuk mesin pencari, satu set per halaman.

    Ditulis terpisah dari salinan di layar karena dua pekerjaannya berbeda:
    judul di layar adalah sapaan, judul di hasil pencarian harus memuat kata
    yang benar-benar diketik orang, yaitu tempat dan jenis tripnya. Judul
    dijaga di bawah 60 karakter setelah nama merek ditambahkan, deskripsi di
    bawah 160, supaya tidak terpotong.

    {from} diganti dengan harga termurah yang dihitung langsung dari
    content/packages.ts, jadi angka di hasil pencarian tidak pernah basi.
  */
  meta: {
    home: {
      title: "Tour Lumba-lumba Lovina, Bali Utara",
      description:
        "Trip lumba-lumba dari Pantai Lovina, Bali Utara. Open trip mulai {from} per orang, private trip bebas jam. Kapal dan kapten lokal, bayar di hari keberangkatan.",
    },
    about: {
      title: "Tentang Kami",
      description:
        "Operator kecil di Kalibukbuk, Lovina, dijalankan keluarga nelayan setempat. Kapal sendiri, kapten sendiri, tanpa perantara, dan cara mendekat yang tidak mengejar kawanan.",
    },
    packages: {
      title: "Paket dan Harga Trip",
      description:
        "Daftar harga lengkap open trip dan private trip Lovina, mulai {from} per orang. Termasuk pelampung, alat snorkeling, serta rincian tambahan dan biaya antar jemput.",
    },
    documentation: {
      title: "Dokumentasi Foto Trip",
      description:
        "Foto asli dari perjalanan kami di perairan Lovina: kawanan lumba-lumba, terumbu karang, dan kapal yang Anda naiki. Tanpa foto stok.",
    },
    booking: {
      title: "Hitung Harga dan Pesan Trip",
      description:
        "Susun rincian trip Anda, pilih daerah penjemputan dan jumlah orang, lalu kirim ke WhatsApp dalam satu ketukan. Tidak ada pembayaran di muka lewat situs ini.",
    },
    links: {
      title: "Semua Tautan Kami",
      description:
        "Satu halaman berisi semua cara menghubungi dan memesan Dolphin Lovina Dewata: WhatsApp, harga, foto trip, titik kumpul, dan ulasan Google.",
    },
  },
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    packages: "Paket",
    documentation: "Dokumentasi",
    booking: "Pesan",
    cta: "Hitung harga",
    menu: "Menu",
    close: "Tutup",
  },
  prefs: {
    language: "Bahasa",
    currency: "Mata uang",
    domestic: "Domestik",
    international: "Mancanegara",
  },
  hero: {
    heading: "Empat jam pertama di laut Lovina.",
    lede: "Kapal lepas jam 06.00 dan Anda harus sudah berdiri di titik kumpul jam 05.45. Pilih daerah penginapan Anda, kami hitung jam berapa sopir mengetuk pintu.",
    /*
      Tiga babak dari pagi yang sama. Judul dan gambarnya berganti setiap
      sepuluh detik, jadi urutannya harus terbaca sebagai satu cerita: berangkat
      saat gelap, kawanan muncul, lalu turun ke air. Tidak ada label di atas
      judul: yang pertama dibaca di layar pertama adalah judulnya sendiri.
    */
    slides: [
      {
        heading: "Empat jam pertama di laut Lovina.",
        lede: "Kapal lepas jam 06.00 dan Anda harus sudah berdiri di titik kumpul jam 05.45. Kami hitung jam berapa sopir mengetuk pintu Anda.",
      },
      {
        heading: "Mereka lewat sebelum mataharinya penuh.",
        lede: "Mesin dimatikan begitu kawanan muncul. Kami tidak pernah mengejar, dan justru itu yang membuat mereka bertahan lebih lama di dekat kapal.",
      },
      {
        heading: "Turun ke air begitu lautnya tenang.",
        lede: "Di trip privat Anda bisa berenang bersama kawanan, lalu snorkeling di karang terbaik Lovina, sebelum sarapan di darat.",
      },
    ],
    pickupTitle: "Jam berapa Anda harus bangun?",
    pickupLabel: "Anda menginap di mana?",
    pickupPlaceholder: "Pilih daerah",
    pickupResultLead: "Sopir menjemput pukul",
    pickupResultTrail: "dari",
    pickupIdle: "Pilih daerah untuk melihat jam jemput Anda.",
    surcharge: "Biaya antar jemput",
    surchargeFree: "Tanpa biaya antar jemput",
    slideLabel: "Gambar",
    factFrom: "Mulai dari",
    primaryCta: "Susun harga Anda",
    secondaryCta: "Lihat paket",
  },
  schedule: {
    caption: "Urutan waktu pagi itu",
    pickup: "Jemput",
    meeting: "Titik kumpul",
    departure: "Kapal lepas",
    back: "Kembali",
  },
  trust: {
    heading: "Yang sudah pasti",
    items: [
      { value: "05.45", label: "Titik kumpul, setiap hari" },
      { value: "10", label: "Kapasitas maksimal satu kapal" },
      { value: "0 sampai 5", label: "Umur anak yang gratis" },
    ],
  },
  packages: {
    title: "Paket trip",
    lede: "Open trip satu harga untuk semua, datang sendiri maupun rombongan. Private trip harganya per orang dan turun mengikuti besar rombongan. Semua angka di bawah adalah rupiah, dibayar di hari keberangkatan.",
    boatFilterLabel: "Pilihan jenis kapal",
    sharingTab: "Open Trip",
    privateTab: "Private Trip",
    sharingNote: "Harganya sama untuk semua orang, dan datang sendiri tidak kena tambahan apa pun. Anda berbagi kapal dengan tamu lain, isi 8 sampai 10 orang, berangkat dan pulang bersama, durasi tetap 2 jam.",
    privateNote: "Satu kapal hanya untuk rombongan Anda, dan harga per orang turun mengikuti besar rombongan. Anda yang menentukan jam berangkat antara 06.00 dan 08.00, dan durasinya bebas.",
    perPerson: "per orang",
    from: "Mulai",
    flatRate: "Satu harga, berapa pun jumlah orangnya",
    tierHeadPax: "Jumlah orang",
    tierHeadPrice: "Harga per orang",
    includesTitle: "Sudah termasuk",
    activitiesTitle: "Isi trip",
    duration: "Durasi",
    select: "Pilih paket ini",
    person: "orang",
    people: "orang",
    rangeTo: "sampai",
    personPlus: "orang ke atas",
  },
  packageNames: {
    "sharing-sunrise": "Lumba-lumba dan matahari terbit",
    "private-sunrise": "Lumba-lumba dan matahari terbit, kapal sendiri",
    "private-all": "Semua aktivitas, kapal sendiri",
    "private-swim": "Berenang bersama lumba-lumba, kapal sendiri",
    "private-snorkeling": "Snorkeling di karang, kapal sendiri",
  },
  packageBlurbs: {
    "sharing-sunrise": "Pilihan paling murah, dan boleh dipesan sendirian. Satu kapal berisi beberapa rombongan, berangkat bersama, pulang bersama.",
    "private-sunrise": "Kapal hanya untuk rombongan Anda, tetapi isinya sama dengan open trip: matahari terbit dan lumba-lumba.",
    "private-all": "Trip terpanjang. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, lalu sarapan di darat.",
    "private-swim": "Kapten mendekat pelan, lalu Anda turun ke air saat kawanan sudah tenang. Tanpa matahari terbit, langsung ke lumba-lumbanya.",
    "private-snorkeling": "Satu jam di karang terbaik Lovina, alat sudah termasuk. Trip terpendek dan tidak ada urusan bangun pagi.",
  },
  includes: {
    ticket: "Tiket Dolphin Tour Lovina",
    privateBoat: "Kapal khusus rombongan Anda",
    captain: "Kapten lokal berpengalaman",
    lifeJacket: "Pelampung untuk semua penumpang",
    snorkelGear: "Alat snorkeling",
    coffeeBreak: "Kopi atau teh sebelum dan sesudah trip",
    meal: "Sarapan atau makan siang di restoran",
    hammock: "Kapal besar dengan hammock",
    toilet: "Toilet di basecamp",
    shower: "Kamar mandi dan air bersih",
    flexibleDeparture: "Jam berangkat bisa Anda pilih",
  },
  activities: {
    sunrise: "Matahari terbit",
    dolphins: "Melihat lumba-lumba",
    swim: "Berenang bersama lumba-lumba",
    snorkeling: "Snorkeling di karang",
    meal: "Sarapan setelah trip",
  },
  addOns: {
    title: "Tambahan",
    lede: "Centang yang Anda perlukan. Harganya langsung masuk ke ringkasan.",
    perBooking: "per rombongan",
    perPerson: "per orang",
    estimated: "Harga perkiraan, kami konfirmasi lewat WhatsApp",
    unavailable: "Tidak tersedia untuk open trip",
    names: {
      swimWithDolphin: "Berenang bersama lumba-lumba",
      snorkeling: "Snorkeling di karang",
      underwaterCamera: "Sewa kamera underwater atau GoPro",
      privateCar: "Upgrade mobil jemputan",
      breakfast: "Paket sarapan",
    },
    blurbs: {
      swimWithDolphin: "Kapten mendekat pelan, Anda turun dari kapal saat kawanan tenang.",
      snorkeling: "Satu jam di karang terbaik Lovina, alat sudah termasuk.",
      underwaterCamera: "Satu kamera untuk satu kapal. Hasil foto dikirim setelah trip.",
      privateCar: "Mobil ber-AC untuk rombongan Anda, bukan mobil gabungan.",
      breakfast: "Nasi goreng atau pancake di restoran setelah trip.",
    },
  },
  itinerary: {
    title: "Jadwal harinya",
    lede: "Jam di bawah berlaku untuk rombongan empat orang. Kalau rombongan Anda lebih kecil atau lebih besar, kapten menyesuaikan.",
    beats: {
      meet: { title: "Tiba di titik kumpul", body: "Kopi atau teh sambil kapal disiapkan." },
      depart: { title: "Kapal berangkat", body: "Keluar dari pantai Lovina." },
      sunrise: { title: "Matahari terbit", body: "Mesin dimatikan, kawanan biasanya muncul di sekitar sini." },
      swim: { title: "Berenang bersama lumba-lumba", body: "Hanya kalau kondisi laut dan kawanannya tenang." },
      snorkel: { title: "Snorkeling di karang", body: "Titik karang terbaik di Lovina." },
      meal: { title: "Kembali ke darat", body: "Sarapan atau makan siang di restoran." },
      hotel: { title: "Kembali ke hotel", body: "Setelah mandi dan bersih-bersih." },
    },
    footnote: "Jam bisa bergeser mengikuti cuaca dan padatnya kapal di laut. Kapten yang memutuskan.",
  },
  facilities: {
    title: "Fasilitas",
    lede: "Semua sudah ada di kapal. Anda cukup membawa baju ganti.",
    safetyTitle: "Keamanan",
    safetyLede: "Kapal kayu tradisional dengan kapten yang melaut di perairan ini sejak kecil.",
    items: {
      privateBoat: { title: "Kapal besar", body: "Kapasitas 10 orang, ada hammock untuk bersantai." },
      captain: { title: "Kapten lokal", body: "Warga Lovina, hafal titik kawanan lumba-lumba." },
      lifeJacket: { title: "Pelampung", body: "Ukuran dewasa dan anak, dicek sebelum berangkat." },
      snorkelGear: { title: "Alat snorkeling", body: "Masker, snorkel, dan fin, dibilas setiap selesai dipakai." },
      hammock: { title: "Hammock", body: "Untuk menunggu kawanan lewat tanpa berdiri terus." },
      coffeeBreak: { title: "Kopi dan teh", body: "Sebelum berangkat dan setelah kembali." },
    },
    safetyItems: {
      jacketEveryone: { title: "Pelampung untuk semua", body: "Tanpa kecuali, termasuk yang tidak turun ke air." },
      capacityLimit: { title: "Kapasitas dibatasi", body: "Maksimal 10 orang per kapal, tidak pernah kami lebihkan." },
      weatherCall: { title: "Cuaca menentukan", body: "Kalau laut tidak aman, trip digeser atau dana kembali penuh." },
      distanceRule: { title: "Jaga jarak dengan kawanan", body: "Mesin dimatikan saat mendekat, kapal tidak mengejar." },
    },
  },
  policies: {
    title: "Yang perlu Anda tahu",
    items: [
      { title: "Pembayaran di hari keberangkatan", body: "Tunai di titik kumpul, transfer bank, atau kartu lewat merchant. Tidak ada pembayaran di muka lewat situs ini." },
      { title: "Anak 0 sampai 5 tahun gratis", body: "Mulai umur 6 tahun dihitung harga normal." },
      { title: "Titik kumpul dikirim lewat WhatsApp", body: "Kalau Anda naik taksi atau bawa sopir sendiri, kami kirim lokasinya sehari sebelumnya." },
      { title: "Cuaca bisa menggeser jadwal", body: "Keputusan ada di kapten pada pagi hari itu." },
    ],
  },
  gallery: {
    title: "Dokumentasi",
    lede: "Lumba-lumba, terumbu karang, dan kapal kami, dari perjalanan di perairan Lovina.",
    filters: {
      all: "Semua",
      watching: "Melihat lumba-lumba",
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
      surface: "Permukaan laut jernih dilihat dari kapal",
      coral: "Formasi karang di kedalaman sekitar empat meter",
      hammock: "Hammock di kapal menghadap laut lepas",
      shallows: "Perairan dangkal tempat snorkeling dimulai",
      portrait: "Seekor lumba-lumba berenang dekat permukaan di perairan Lovina",
      dawnDeparture: "Kapal meninggalkan Pantai Lovina saat langit masih gelap",
    },
  },
  reviews: {
    title: "Kata tamu kami",
    basedOn: "Berdasarkan 21 ulasan Google",
    rating: "Sangat baik",
    viewAll: "Lihat semua ulasan di Google",
  },
  links: {
    title: "Semua tautan kami",
    lede: "Satu halaman berisi semua cara menghubungi dan memesan. Simpan tautan ini kalau Anda ingin kembali nanti.",
    whatsapp: "Chat WhatsApp",
    whatsappSub: "Balasan tercepat, biasanya di bawah satu jam",
    booking: "Hitung harga trip",
    bookingSub: "Susun rincian lalu kirim ke WhatsApp",
    packages: "Daftar harga lengkap",
    packagesSub: "Open trip dan private trip",
    gallery: "Foto trip",
    gallerySub: "Dokumentasi asli dari perjalanan kami",
    maps: "Titik kumpul di Google Maps",
    mapsSub: "Pantai Kalibukbuk, Lovina",
    instagram: "Instagram",
    instagramSub: "Foto terbaru dari laut",
    tiktok: "TikTok",
    tiktokSub: "Video pendek dari trip pagi kami",
    reviewUs: "Tulis ulasan di Google",
    reviewUsSub: "Kalau trip Anda menyenangkan, ini sangat membantu kami",
  },
  about: {
    title: "Tentang kami",
    lede: "Operator kecil di Kalibukbuk, Lovina. Kapal sendiri, kapten sendiri, tanpa perantara.",
    storyTitle: "Kapten dan kapalnya",
    story: "Dolphin Lovina Dewata dijalankan keluarga nelayan Lovina. Kapal yang Anda naiki adalah kapal yang sama yang dipakai melaut, dan kapten yang membawa Anda sudah keluar masuk perairan ini sejak sebelum ada turis di pantai ini. Itu sebabnya kami tahu di mana kawanan biasanya lewat, dan tahu kapan sebaiknya tidak memaksa.",
    whyTitle: "Kenapa Lovina",
    why: "Lovina menghadap ke utara, ke Laut Bali yang jauh lebih tenang daripada pantai selatan. Kawanan lumba-lumba hidung botol dan spinner melintas dekat pantai hampir setiap pagi, dan jaraknya cukup dekat sehingga kapal kecil bisa sampai dalam setengah jam.",
    ethicsTitle: "Cara kami mendekat",
    ethics: "Kami mematikan mesin saat kawanan muncul dan tidak mengejar. Kapal tidak memotong jalur kawanan, tidak memisahkan induk dari anaknya, dan tidak menyalakan mesin keras di dekat mereka. Kalau kawanannya terlihat terganggu, kami mundur. Ini kadang berarti Anda melihat mereka dari lebih jauh, dan kami memilih itu.",
    ethicsPoints: [
      "Mesin dimatikan saat mendekat",
      "Tidak mengejar dan tidak memotong jalur kawanan",
      "Mundur kalau kawanan terlihat terganggu",
      "Maksimal 10 orang per kapal",
    ],
  },
  booking: {
    title: "Susun harga Anda",
    lede: "Tidak ada pembayaran di halaman ini. Anda menyusun rinciannya, lalu mengirimkannya ke WhatsApp kami dalam satu ketukan.",
    pickupModeQuestion: "Cara Anda menuju titik kumpul",
    pickupModePickup: "Minta dijemput",
    pickupModeSelf: "Datang sendiri",
    pickupSelfNote: "Anda datang langsung ke Pantai Kalibukbuk, Lovina paling lambat pukul 05.45. Tidak ada biaya penjemputan.",
    pickupSelfAnswer: "Datang langsung ke titik kumpul",
    stepPickup: "Daerah penjemputan",
    stepPackage: "Pilih paket",
    stepPax: "Jumlah orang",
    stepAddOns: "Tambahan",
    /*
      Empat langkah, bernomor. Setiap langkah punya satu kalimat penjelas dan
      satu ringkasan jawaban, supaya tamu tahu apa yang sudah dia isi tanpa
      harus menggulir balik ke atas.
    */
    stepLabel: "Langkah",
    optional: "Opsional",
    notChosen: "Belum dipilih",
    /*
      Balasan untuk langkah yang jawabannya bisa lebih dari satu. Menyebut
      semuanya membuat chip itu jadi balon empat baris, padahal namanya sudah
      tercentang di baris bawahnya dan dirinci harganya di ringkasan, jadi
      chip cukup menyebut berapa banyak. Ditulis untuk didahului angka.
    */
    chosenCount: "dipilih",
    stepPickupHint: "Kami hitung jam jemput dan biaya antarnya dari sini.",
    stepPackageHint: "Open trip paling murah dan boleh dipesan sendirian. Private trip bebas jam dan durasinya.",
    stepPaxHint: "Harga per orang turun mengikuti jumlah rombongan.",
    stepPaxHintFlat: "Harganya tetap sama per orang, jadi datang sendiri pun tidak ada biaya tambahan.",
    stepAddOnsHint: "Centang kalau perlu. Langkah ini boleh dilewati.",
    summaryTitle: "Ringkasan",
    summaryEmpty: "Pilih paket untuk melihat perhitungannya.",
    total: "Total",
    estimatedNote: "Ada harga perkiraan di rincian ini. Kami konfirmasi angka pastinya lewat WhatsApp sebelum Anda setuju.",
    usdNote: "Kurs indikatif. Pembayaran tetap dalam rupiah.",
    adults: "Umur 6 tahun ke atas",
    children: "Anak 0 sampai 5 tahun",
    childrenFree: "gratis",
    whatsappCta: "Kirim rincian ini ke WhatsApp",
    whatsappHint: "Membuka WhatsApp dengan pesan yang sudah terisi. Anda masih bisa mengeditnya sebelum mengirim.",
    meetingTitle: "Titik kumpul",
    meetingBody: "Kalau Anda naik taksi atau bawa sopir sendiri, kami kirim lokasi persisnya lewat WhatsApp. Anda harus tiba paling lambat pukul 05.45.",
    openMaps: "Buka di Google Maps",
    pickupTimeNote: "Sopir menjemput pukul",
    /*
      Pesan galat. Ditulis sebagai instruksi, bukan sebagai tuduhan: yang
      dibutuhkan tamu adalah tahu langkah mana yang harus dia isi, bukan tahu
      bahwa dia salah.
    */
    errorTitle: "Ada satu langkah yang belum diisi",
    errorPickup: "Pilih daerah penginapan Anda dulu, supaya kami bisa mengirim jam jemput yang benar bersama pesan ini.",
  },
  whatsapp: {
    greeting: "Halo Dolphin Lovina Dewata, saya mau tanya trip berikut.",
    packageLine: "Paket",
    paxLine: "Jumlah orang",
    childrenLine: "Anak 0 sampai 5 tahun",
    pickupLine: "Penjemputan",
    pickupTimeLine: "Perkiraan jam jemput",
    addOnsLine: "Tambahan",
    totalLine: "Perkiraan total",
    closing: "Apakah tanggalnya masih tersedia?",
  },
  footer: {
    tagline: "Trip lumba-lumba dari Pantai Lovina, Bali Utara.",
    contactTitle: "Kontak",
    exploreTitle: "Jelajahi",
    whatsapp: "Chat WhatsApp",
    linktree: "Semua tautan kami",
    instagram: "Instagram",
    tiktok: "TikTok",
    meetingPointTitle: "Titik kumpul",
    rights: "Semua hak dilindungi.",
  },
  common: {
    from: "Mulai",
    hours: "jam",
    people: "orang",
    skipToContent: "Lompat ke konten utama",
    loading: "Memuat halaman",
    imageLoading: "Memuat foto",
    notFoundCode: "404",
    notFoundTitle: "Halaman ini tidak ada",
    notFoundBody:
      "Tautan yang Anda buka salah ketik, atau sudah kami pindahkan. Tiga tautan di bawah ini masih benar.",
    notFoundDeparture: "Perahu berikutnya tetap berangkat pukul",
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
