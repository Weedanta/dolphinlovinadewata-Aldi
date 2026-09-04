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
        "Trip lumba-lumba dari Pantai Lovina, Bali Utara. Open trip mulai {from} per orang, private trip dengan jam berangkat sesuai keinginanmu. Kapal dan kapten lokal, pembayaran di hari keberangkatan.",
    },
    about: {
      title: "Tentang Kami",
      description:
        "Operator kecil di Kalibukbuk, Lovina, dikelola langsung oleh keluarga nelayan setempat. Kapal sendiri, kapten sendiri, tanpa perantara, dan kami mendekat tanpa pernah mengejar kawanan.",
    },
    packages: {
      title: "Paket dan Harga Trip",
      description:
        "Daftar harga lengkap open trip dan private trip Lovina, mulai {from} per orang. Sudah termasuk pelampung dan alat snorkeling, dengan rincian biaya tambahan serta antar jemput.",
    },
    documentation: {
      title: "Dokumentasi Foto Trip",
      description:
        "Foto asli dari perjalanan kami di perairan Lovina: kawanan lumba-lumba, terumbu karang, dan kapal yang akan kamu naiki. Bukan foto stok.",
    },
    booking: {
      title: "Hitung Harga dan Pesan Trip",
      description:
        "Susun rincian tripmu, pilih daerah penjemputan dan jumlah orang, lalu langsung kirim ke WhatsApp. Tidak ada pembayaran lewat situs ini.",
    },
    links: {
      title: "Semua Tautan Kami",
      description:
        "Satu halaman berisi semua cara menghubungi dan memesan trip Dolphin Lovina Dewata: WhatsApp, harga, foto trip, titik kumpul, dan ulasan Google.",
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
    lede: "Kapal berangkat pukul 06.00, jadi kita berkumpul di titik kumpul pukul 05.45. Cukup beri tahu daerah penginapanmu, biar kami yang hitungkan jam berapa sopir kami menjemput.",
    /*
      Tiga babak dari pagi yang sama. Judul dan gambarnya berganti setiap
      sepuluh detik, jadi urutannya harus terbaca sebagai satu cerita: berangkat
      saat gelap, kawanan muncul, lalu turun ke air. Tidak ada label di atas
      judul: yang pertama dibaca di layar pertama adalah judulnya sendiri.
    */
    slides: [
      {
        heading: "Empat jam pertama di laut Lovina.",
        lede: "Kapal berangkat pukul 06.00 dan kami tunggu di titik kumpul pukul 05.45. Jam jemputnya biar kami yang hitungkan.",
      },
      {
        heading: "Mereka muncul sebelum matahari naik penuh.",
        lede: "Mesin kami matikan begitu kawanan muncul. Kami tidak pernah mengejar, dan justru karena itu mereka bertahan lebih lama di dekat kapal.",
      },
      {
        heading: "Turun ke air begitu laut mulai tenang.",
        lede: "Di private trip kamu bisa berenang bersama kawanan, lanjut snorkeling di karang terbaik Lovina, lalu sarapan setelah kembali ke darat.",
      },
    ],
    pickupTitle: "Jam berapa kamu harus bangun?",
    pickupLabel: "Kamu menginap di mana?",
    pickupPlaceholder: "Pilih daerah",
    pickupResultLead: "Sopir menjemput pukul",
    pickupResultTrail: "dari",
    pickupIdle: "Pilih daerah penginapan untuk melihat perkiraan jam jemputmu.",
    surcharge: "Biaya antar jemput",
    surchargeFree: "Tanpa biaya antar jemput",
    slideLabel: "Gambar",
    factFrom: "Mulai dari",
    /*
      Empat fasilitas yang dibaca paling awal, tepat di bawah tombol.

      Syaratnya dibawa di dalam kalimatnya sendiri, bukan di catatan kaki.
      "area Lovina, gratis" karena penjemputan dari Seririt ke atas dikenakan
      biaya, dan "di basecamp" karena kamar mandi adalah fasilitas tempat,
      bukan baris di paket 75 ribu. Harga di atasnya jadi tidak perlu dianulir
      oleh siapa pun di titik kumpul.
    */
    highlights: {
      pickup: "Antar jemput area Lovina, gratis",
      shower: "Kamar mandi dan air bersih di basecamp",
      lifeJacket: "Pelampung untuk semua",
      coffeeBreak: "Kopi dan teh hangat sebelum dan sesudah trip",
    },
    primaryCta: "Hitung harga trip",
    secondaryCta: "Lihat semua paket",
  },
  schedule: {
    caption: "Urutan acara pagi itu",
    pickup: "Dijemput",
    meeting: "Titik kumpul",
    departure: "Kapal berangkat",
    back: "Kembali ke darat",
  },
  trust: {
    heading: "Yang sudah pasti",
    items: [
      { value: "05.45", label: "Titik kumpul, setiap pagi" },
      { value: "10", label: "Maksimal penumpang satu kapal" },
      { value: "0 sampai 5", label: "Usia anak yang gratis" },
    ],
  },
  packages: {
    title: "Paket trip",
    lede: "Open trip satu harga untuk semua, baik kamu datang sendiri maupun rombongan. Private trip dihitung per orang, dan harganya turun seiring bertambahnya jumlah rombongan. Semua angka di bawah dalam rupiah, dibayar pada hari keberangkatan.",
    boatFilterLabel: "Pilih jenis kapal",
    sharingTab: "Open Trip",
    privateTab: "Private Trip",
    sharingNote: "Semua tamu membayar harga yang sama—datang sendiri pun tetap tanpa biaya tambahan. Kamu akan berbagi kapal dengan tamu lain (total 8 sampai 10 orang), berangkat dan selesai bersama dengan durasi 2 jam.",
    privateNote: "Kapal khusus untuk rombonganmu, dan harga per orang makin hemat seiring bertambahnya jumlah rombongan. Kamu bebas memilih jam berangkat antara pukul 06.00 hingga 08.00, begitu juga durasi tripnya.",
    perPerson: "per orang",
    from: "Mulai dari",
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
    "sharing-sunrise": "Pilihan paling hemat, dan tetap bisa jalan meski kamu hanya sendiri. Satu kapal diisi beberapa rombongan, berangkat dan selesai bersama.",
    "private-sunrise": "Kapal khusus untuk rombonganmu, dengan rangkaian trip serupa open trip: menikmati matahari terbit dan kawanan lumba-lumba.",
    "private-all": "Paket paling lengkap. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, lalu sarapan setelah kembali ke darat.",
    "private-swim": "Kapten mendekat perlahan, lalu kamu bisa turun ke air saat kawanan sudah tenang. Langsung menuju lumba-lumba tanpa menunggu matahari terbit.",
    "private-snorkeling": "Satu jam di karang terbaik Lovina, alat snorkeling sudah termasuk. Trip santai tanpa perlu bangun terlalu pagi.",
  },
  includes: {
    ticket: "Tiket Dolphin Tour Lovina",
    privateBoat: "Kapal khusus rombonganmu",
    captain: "Kapten lokal berpengalaman",
    lifeJacket: "Pelampung untuk semua penumpang",
    snorkelGear: "Alat snorkeling",
    coffeeBreak: "Kopi atau teh sebelum dan sesudah trip",
    meal: "Sarapan atau makan siang di restoran",
    hammock: "Kapal besar dengan hammock",
    toilet: "Toilet di basecamp",
    shower: "Kamar mandi dan air bersih",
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
      swimWithDolphin: "Berenang bersama lumba-lumba",
      snorkeling: "Snorkeling di karang",
      underwaterCamera: "Sewa kamera underwater atau GoPro",
      privateCar: "Mobil jemputan pribadi",
      breakfast: "Paket sarapan",
    },
    blurbs: {
      swimWithDolphin: "Kapten mendekat perlahan, lalu kamu bisa turun ke air saat kawanan sudah tenang.",
      snorkeling: "Satu jam di karang terbaik Lovina, alat sudah termasuk.",
      underwaterCamera: "Satu kamera untuk satu kapal. Hasil fotonya kami kirim setelah trip.",
      privateCar: "Mobil ber-AC khusus rombonganmu, nyaman tanpa digabung tamu lain.",
      breakfast: "Nasi goreng atau pancake di restoran setelah trip.",
    },
  },
  itinerary: {
    title: "Rangkaian acara pagi itu",
    lede: "Perkiraan waktu di bawah ini dihitung untuk rombongan empat orang. Kalau rombonganmu lebih sedikit atau lebih banyak, kapten akan menyesuaikan.",
    beats: {
      meet: { title: "Tiba di titik kumpul", body: "Kopi atau teh sambil menunggu kapal disiapkan." },
      depart: { title: "Kapal berangkat", body: "Keluar dari Pantai Lovina." },
      sunrise: { title: "Matahari terbit", body: "Mesin dimatikan. Biasanya di titik inilah kawanan mulai terlihat." },
      swim: { title: "Berenang bersama lumba-lumba", body: "Hanya kalau laut dan kawanannya sama-sama tenang." },
      snorkel: { title: "Snorkeling di karang", body: "Titik karang terbaik di Lovina, kedalaman 3 sampai 5 meter." },
      meal: { title: "Kembali ke darat", body: "Sarapan atau makan siang di restoran." },
      hotel: { title: "Kembali ke hotel", body: "Setelah mandi dan berganti pakaian." },
    },
    footnote: "Jamnya bisa bergeser mengikuti cuaca dan ramainya kapal di laut. Kapten yang memutuskan.",
  },
  facilities: {
    title: "Fasilitas",
    lede: "Semua perlengkapan sudah tersedia di kapal. Kamu cukup membawa baju ganti.",
    safetyTitle: "Keamanan",
    safetyLede: "Kapal kayu tradisional, dijalankan oleh kapten yang sudah melaut di perairan ini sejak kecil.",
    items: {
      privateBoat: { title: "Kapal besar", body: "Kapasitas 10 orang, lengkap dengan hammock." },
      captain: { title: "Kapten lokal", body: "Asli Lovina, hafal jalur kawanan lumba-lumba." },
      lifeJacket: { title: "Pelampung", body: "Ukuran dewasa dan anak, dicek sebelum berangkat." },
      snorkelGear: { title: "Alat snorkeling", body: "Masker, snorkel, dan fin, dibilas bersih setiap selesai dipakai." },
      hammock: { title: "Hammock", body: "Supaya kamu bisa menunggu kawanan sambil bersantai, tidak berdiri terus." },
      coffeeBreak: { title: "Kopi dan teh", body: "Sebelum berangkat, dan sekali lagi setelah kembali." },
    },
    safetyItems: {
      jacketEveryone: { title: "Pelampung untuk semua", body: "Tanpa kecuali, termasuk yang tidak turun ke air." },
      capacityLimit: { title: "Kapasitas dibatasi", body: "Maksimal 10 orang per kapal, dan tidak pernah kami lebihkan." },
      weatherCall: { title: "Cuaca yang menentukan", body: "Kalau laut tidak aman, trip kami geser atau uangmu kami kembalikan penuh." },
      distanceRule: { title: "Kami menjaga jarak", body: "Mesin dimatikan saat mendekat, dan kami tidak pernah mengejar kawanan." },
    },
  },
  policies: {
    title: "Yang perlu diketahui sebelum memesan",
    items: [
      { title: "Pembayaran di hari keberangkatan", body: "Tunai di titik kumpul, transfer bank, atau kartu lewat merchant kami. Tidak ada pembayaran lewat situs ini." },
      { title: "Anak usia 0 sampai 5 tahun gratis", body: "Mulai usia 6 tahun dikenakan harga normal." },
      { title: "Titik kumpul kami kirim lewat WhatsApp", body: "Jika kamu datang sendiri (naik taksi atau bersama sopir pribadi), lokasi persisnya kami kirim sehari sebelumnya." },
      { title: "Cuaca bisa menggeser jadwal", body: "Keputusannya ada di kapten, pada pagi hari itu juga." },
    ],
  },
  gallery: {
    title: "Dokumentasi",
    lede: "Lumba-lumba, terumbu karang, dan kapal kami, diambil langsung saat trip di perairan Lovina.",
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
      surface: "Permukaan laut jernih dilihat dari atas kapal",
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
    viewAll: "Baca semua ulasan di Google",
  },
  links: {
    title: "Semua tautan kami",
    lede: "Satu halaman berisi semua cara menghubungi dan memesan. Simpan halaman ini kalau kamu ingin membukanya lagi nanti.",
    whatsapp: "Chat WhatsApp",
    whatsappSub: "Balasan paling cepat, biasanya kurang dari satu jam",
    booking: "Hitung harga trip",
    bookingSub: "Susun rinciannya, lalu kirim ke WhatsApp",
    packages: "Daftar harga lengkap",
    packagesSub: "Open trip dan private trip",
    gallery: "Foto trip",
    gallerySub: "Foto asli dari trip kami sendiri",
    maps: "Titik kumpul di Google Maps",
    mapsSub: "Pantai Kalibukbuk, Lovina",
    instagram: "Instagram",
    instagramSub: "Foto-foto terbaru dari laut",
    tiktok: "TikTok",
    tiktokSub: "Video pendek dari trip pagi kami",
    reviewUs: "Tulis ulasan di Google",
    reviewUsSub: "Kalau pagimu menyenangkan, ulasanmu sangat membantu kami",
  },
  about: {
    title: "Tentang kami",
    lede: "Operator kecil di Pantai Kalibukbuk, Lovina. Kapal sendiri, kapten sendiri, tanpa perantara.",
    storyTitle: "Kapten dan kapalnya",
    story: "Dolphin Lovina Dewata dijalankan oleh keluarga nelayan Lovina. Kapal yang kamu naiki adalah kapal yang sama yang kami pakai melaut mencari ikan, dan kapten yang menemani kamu sudah keluar masuk perairan ini sejak sebelum ada turis di pantai ini. Itu sebabnya kami tahu di mana kawanan biasanya lewat, dan tahu kapan sebaiknya tidak dipaksakan.",
    whyTitle: "Kenapa di Lovina",
    why: "Lovina menghadap ke utara, ke Laut Bali yang jauh lebih tenang daripada pantai selatan. Kawanan lumba-lumba hidung botol, spinner, dan paus pilot melintas dekat pantai hampir setiap pagi, cukup dekat sehingga kapal kecil bisa sampai dalam setengah jam.",
    ethicsTitle: "Cara kami mendekati kawanan",
    ethics: "Mesin kami matikan begitu kawanan muncul, dan kami tidak mengejar. Kapal tidak memotong jalur kawanan, tidak memisahkan induk dari anaknya, dan tidak menyalakan mesin keras-keras di dekat mereka. Kalau kawanannya terlihat terganggu, kami mundur. Kadang itu berarti kamu melihat mereka dari jarak yang lebih jauh, dan kami memang memilih begitu.",
    ethicsPoints: [
      "Mesin dimatikan saat mendekat",
      "Tidak mengejar dan tidak memotong jalur kawanan",
      "Kami mundur kalau kawanan terlihat terganggu",
      "Maksimal 10 orang per kapal",
    ],
  },
  booking: {
    title: "Hitung harga trip kamu",
    lede: "Tidak ada pembayaran di halaman ini. Kamu tinggal menyusun rinciannya, lalu mengirimkannya ke WhatsApp kami.",
    pickupModeQuestion: "Cara kamu menuju titik kumpul",
    pickupModePickup: "Dijemput di penginapan",
    pickupModeSelf: "Datang sendiri",
    pickupSelfNote: "Kamu datang sendiri ke Pantai Kalibukbuk, Lovina, paling lambat pukul 05.45. Tidak ada biaya penjemputan.",
    pickupSelfAnswer: "Datang sendiri ke titik kumpul",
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
    whatsappCta: "Kirim rincian ini ke WhatsApp",
    whatsappHint: "WhatsApp akan terbuka dengan pesan yang sudah tersusun. Kamu masih bisa menyesuaikannya sebelum mengirim.",
    meetingTitle: "Titik kumpul",
    meetingBody: "Jika kamu datang sendiri (naik taksi atau bersama sopir pribadi), lokasi persisnya kami kirim lewat WhatsApp. Harap tiba paling lambat pukul 05.45.",
    openMaps: "Buka di Google Maps",
    pickupTimeNote: "Sopir menjemput pukul",
    /*
      Pesan galat. Ditulis sebagai instruksi, bukan sebagai tuduhan: yang
      dibutuhkan tamu adalah tahu langkah mana yang harus dia isi, bukan tahu
      bahwa dia salah.
    */
    errorTitle: "Masih ada satu langkah yang belum diisi",
    errorPickup: "Pilih daerah penginapanmu terlebih dahulu agar perkiraan jam jemput di pesan WhatsApp sudah sesuai.",
  },
  whatsapp: {
    greeting: "Halo Dolphin Lovina Dewata, saya mau tanya soal trip berikut.",
    packageLine: "Paket",
    paxLine: "Jumlah orang",
    childrenLine: "Anak usia 0 sampai 5 tahun",
    pickupLine: "Penjemputan",
    pickupTimeLine: "Perkiraan jam jemput",
    addOnsLine: "Tambahan",
    totalLine: "Perkiraan total",
    closing: "Apakah tanggalnya masih tersedia?",
  },
  footer: {
    tagline: "Trip lumba-lumba saat matahari terbit di Pantai Lovina, Bali Utara.",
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
