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
        "Foto asli dari perjalanan kami di perairan Lovina: kawanan lumba-lumba, terumbu karang, dan kapal yang akan Anda naiki. Bukan foto stok.",
    },
    booking: {
      title: "Pesan Tour Lumba-Lumba Lovina",
      description:
        "Pesan tour lumba-lumba Lovina: pilih tanggal, paket, dan jumlah orang, lalu kirim rinciannya ke WhatsApp. Pembayaran di hari keberangkatan.",
    },
    stay: {
      title: "Penginapan Tepi Pantai Lovina, Bali",
      description:
        "Penginapan 4 kamar di pinggir Pantai Lovina, langsung di basecamp Dolphin Lovina Dewata. Kamar ber-AC dengan teras dan taman tepi laut. Tanya via WhatsApp.",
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
    /* Halaman penginapan punya baris sendiri, supaya harga trip tidak terbaca sebagai harga kamar. */
    stayTagline: "4 kamar di basecamp Dolphin Lovina Dewata",
  },
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    packages: "Paket",
    stay: "Penginapan",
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
    lede: "Kapal berangkat pukul 06.00 AM. Pilih area penginapan Anda, dan kami akan menghitung perkiraan waktu penjemputan agar Anda tidak perlu menebak kapan harus bangun.",
    /*
      Empat babak, masing-masing menjawab pertanyaan yang berbeda: seperti apa
      pengalamannya, bagaimana paginya berjalan, apa yang membedakan kami dari
      kapal lain di pantai yang sama, dan di mana Anda bisa menginap. Judul, foto dan kedua tombolnya
      berganti bersama setiap sepuluh detik, jadi tombol di babak perjalanan
      mengantar ke itinerary, bukan ke halaman pemesanan.

      Tidak ada label di atas judul: yang pertama dibaca di layar pertama adalah
      judulnya sendiri.

      Sapaannya "Anda", sama seperti seluruh isi situs, dan kalimatnya mengikuti
      naskah revisi klien kata demi kata, termasuk huruf kapitalnya.
    */
    slides: [
      {
        heading: "Nikmati Pesona Laut Lovina.",
        lede: "Jelajahi perairan Lovina dengan perahu lokal, saksikan kehidupan laut dari dekat, lanjutkan dengan snorkeling, lalu nikmati sarapan setelah kembali ke darat.",
        primaryCta: "Hitung Harga Trip",
        secondaryCta: "Lihat Semua Paket",
      },
      {
        heading: "Pagi Dimulai Lebih Awal di Laut.",
        lede: "Perjalanan dimulai pukul 06.00 AM. Tiba di titik kumpul pukul 05.45 AM, naik ke perahu, dan biarkan perjalanan pagi Anda dimulai.",
        primaryCta: "Lihat Semua Paket",
        secondaryCta: "Lihat Itinerary",
      },
      {
        heading: "Kami Tidak Mengejar, Kami Menunggu.",
        lede: "Saat lumba-lumba muncul, mesin kapal kami matikan dan kami menjaga jarak. Anda dapat menikmati momen alami tanpa perlu mengganggu mereka.",
        primaryCta: "Kenali Pengalaman Kami",
        secondaryCta: "Pesan Sekarang",
      },
      {
        heading: "Menginap di Tepi Laut Lovina.",
        lede: "Kami juga punya empat kamar di pinggir pantai, langsung di basecamp kami. Titik kumpul trip ada di tempat Anda menginap, jadi tidak perlu berangkat dini hari.",
        primaryCta: "Lihat Kamar",
        secondaryCta: "Tanya Kamar via WhatsApp",
      },
    ],
    pickupTitle: "Jam Berapa Anda Harus Bangun? Kami Hitungkan.",
    pickupLabel: "ANDA MENGINAP DI AREA MANA?",
    pickupPlaceholder: "Pilih area penginapan",
    pickupResultLead: "Perkiraan penjemputan:",
    pickupResultTrail: "dari",
    pickupIdle: "Pilih area penginapan untuk melihat perkiraan waktu penjemputan Anda.",
    surcharge: "Estimasi biaya antar-jemput:",
    /* Dikenakan sekali per kendaraan, bukan per orang. */
    surchargeUnit: "/kendaraan",
    surchargeFree: "Tanpa biaya antar-jemput",
    /* Catatan di bawah hasil penjemputan, kata demi kata dari revisi klien. */
    pickupNote:
      "Waktu penjemputan dan biaya antar-jemput merupakan perkiraan dan dapat menyesuaikan dengan lokasi hotel/villa Anda.",
    /* Untuk "Area Lainnya", yang tidak punya jam dan biaya tetap. */
    pickupOnRequest: "Waktu penjemputan dan biaya antar-jemput untuk area ini kami konfirmasi via WhatsApp.",
    onRequestShort: "Konfirmasi via WhatsApp",
    slideLabel: "Gambar",
    factFrom: "Mulai dari",
    /*
      Empat fasilitas yang dibaca paling awal, tepat di bawah tombol.

      Daftar dan urutannya ditentukan klien: antar-jemput, coffee break,
      breakfast/lunch, lalu kamar mandi. Ditulis Title Case supaya sebaris
      dengan judul item di section lain, dan tanpa syarat di dalam label:
      rincian area penjemputan dan biaya tambahan tetap dibaca di
      `pickups.ts` serta di halaman harga.
    */
    highlights: {
      pickup: "Layanan Antar-Jemput Tersedia",
      coffeeBreak: "Coffee Break Sebelum & Sesudah Trip",
      meal: "Breakfast / Lunch Tersedia",
      shower: "Kamar Mandi & Shower",
      stayRooms: "4 Kamar di Pinggir Pantai",
      stayBasecamp: "Langsung di Basecamp Trip",
      stayAc: "Kamar Ber-AC",
      stayBathroom: "Kamar Mandi Dalam & Shower",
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
      { label: "Tiba di Titik Kumpul", value: "05.45 AM", note: "Kapal berangkat pukul 06.00 AM" },
      { label: "Kapasitas Maksimal", value: "10 Orang", note: "Per kapal" },
      { label: "Anak Usia 0–5 Tahun", value: "Gratis", note: "Mulai usia 6 tahun harga normal" },
    ],
  },
  packages: {
    title: "Pilih Pengalaman Anda",
    lede: "Pilih pengalaman yang paling sesuai untuk perjalanan Anda. Nikmati open trip bersama wisatawan lain atau pilih private trip untuk pengalaman yang lebih leluasa bersama rombongan Anda.",
    boatFilterLabel: "Pilih jenis kapal",
    sharingTab: "Open Trip",
    privateTab: "Private Trip",
    sharingNote: "Semua tamu membayar harga yang sama, jadi datang sendiri pun tetap tanpa biaya tambahan. Anda akan berbagi kapal dengan tamu lain (total 8 sampai 10 orang), berangkat dan selesai bersama dengan durasi ±2 jam.",
    privateNote: "Kapal khusus untuk rombongan Anda, dan harga per orang makin hemat seiring bertambahnya jumlah rombongan. Anda bebas memilih jam berangkat antara pukul 06.00 AM hingga 08.00 AM, begitu juga durasi tripnya.",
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
    heading: "Paket {boat}",
    sharingLede: "Berbagi kapal dengan wisatawan lain, dipandu kapten lokal berpengalaman.",
    privateLede: "Semua paket menggunakan kapal pribadi dengan kapten lokal berpengalaman.",
    sharingPerks: [
      "Harga hemat, datang sendiri pun bisa",
      "Kapten lokal berpengalaman",
      "Berangkat bersama wisatawan lain",
    ],
    privatePerks: [
      "Kapal pribadi untuk rombongan Anda",
      "Kapten lokal berpengalaman",
      "Perjalanan lebih nyaman dan fleksibel",
    ],
    details: "Lihat Detail",
    closeDetails: "Tutup",
  },
  /*
    Package names, blurbs and include lists used to live here, keyed by package
    id. They now belong to the package itself (in Supabase, edited from /admin),
    so an operator can add a trip without touching this file.
  */
  activities: {
    sunrise: "Matahari terbit di laut",
    dolphins: "Melihat kawanan lumba-lumba",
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
    portions: "Jumlah porsi",
    sectionTitle: "Tambahan untuk Perjalanan Anda",
    sectionLede: "Lengkapi trip Anda dengan layanan tambahan berikut. Harganya langsung masuk ke ringkasan.",
    pickupTitle: "Penjemputan Hotel",
    pickupBlurb: "Layanan antar-jemput dari hotel atau villa Anda ke titik keberangkatan di Lovina.",
    pickupFree: "Gratis di sekitar Lovina",
    unitPerson: "/orang",
    unitBooking: "/rombongan",
    bookWith: "Pesan dengan {name}",
    note: "Harga yang tertera adalah harga mulai dari, dan dapat berbeda tergantung jumlah peserta dan detail permintaan. Untuk informasi lebih lanjut, silakan hubungi kami via WhatsApp.",
    contact: "Hubungi Kami",
  },
  itinerary: {
    title: "Rangkaian Trip Pagi Anda",
    lede: "Waktu di bawah merupakan perkiraan untuk rombongan empat orang dan dapat menyesuaikan dengan kondisi di laut.",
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
      meal: { title: "Kembali ke Darat", body: "Sarapan atau makan siang di restoran - Add-on" },
      hotel: { title: "Kembali ke Hotel", body: "Mandi, berganti pakaian, lalu kembali ke hotel." },
    },
    footnote: "Jamnya bisa bergeser mengikuti cuaca dan ramainya kapal di laut. Kapten yang memutuskan.",
  },
  facilities: {
    title: "Fasilitas Trip Anda",
    lede: "Nikmati perjalanan dengan fasilitas yang telah kami siapkan untuk kenyamanan Anda.",
    safetyTitle: "Keamanan & Kenyamanan",
    safetyLede: "Kami mengutamakan keamanan dan kenyamanan Anda selama menikmati perjalanan di laut Lovina.",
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
      parking: { title: "Parkir Luas", body: "Area parkir luas dan aman untuk kendaraan Anda." },
      coffeeBreak: { title: "Kopi dan Teh", body: "Disediakan sebelum dan setelah trip." },
      shower: { title: "Kamar Mandi & Shower", body: "Tersedia untuk membersihkan diri dan berganti pakaian." },
      meal: { title: "Sarapan / Makan Siang", body: "Nikmati hidangan sebelum/setelah perjalanan di restoran." },
    },
    safetyItems: {
      jacketEveryone: { title: "Pelampung untuk Semua", body: "Pelampung tersedia untuk setiap penumpang selama perjalanan." },
      capacityLimit: { title: "Kapasitas Dibatasi", body: "Kapasitas kapal dibatasi hingga 10 orang untuk perjalanan yang lebih nyaman." },
      weatherCall: { title: "Cuaca yang Menentukan", body: "Jika kondisi laut tidak memungkinkan, jadwal trip dapat disesuaikan demi keamanan Anda." },
      distanceRule: { title: "Kami Menjaga Jarak", body: "Kami menjaga jarak dan tidak mengejar lumba-lumba agar Anda dapat menikmati momen dengan lebih nyaman." },
    },
  },
  policies: {
    title: "Yang Perlu Diketahui Sebelum Memesan",
    items: [
      { title: "Pembayaran di Hari Keberangkatan", body: "Pembayaran dilakukan pada hari keberangkatan melalui metode pembayaran yang tersedia." },
      { title: "Anak Usia 0–5 Tahun Gratis", body: "Anak usia 0–5 tahun gratis. Mulai usia 6 tahun dikenakan harga normal." },
      { title: "Titik Kumpul Mudah Ditemukan", body: "Lokasi titik kumpul tersedia di Google Maps dan dapat diakses langsung melalui website." },
      { title: "Jadwal Menyesuaikan Kondisi Laut", body: "Jika kondisi cuaca atau laut tidak memungkinkan, jadwal dapat disesuaikan demi keamanan." },
    ],
  },
  gallery: {
    title: "Dokumentasi Perjalanan",
    lede: "Abadikan momen bersama lumba-lumba, keindahan laut, dan pengalaman Anda selama trip di Lovina.",
    cta: "Lihat Dokumentasi",
    filters: {
      all: "Semua",
      watching: "Melihat Lumba-Lumba",
      swimming: "Berenang",
      snorkeling: "Snorkeling",
      room: "Kamar",
      bathroom: "Kamar Mandi",
      garden: "Teras & Taman",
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
      dolphinWatchingSwimming: "Tamu berenang sambil melihat lumba-lumba dari dekat",
      snorkelingShallow: "Tamu menikmati snorkeling di perairan jernih Lovina",
      snorkelingReef: "Menjelajahi terumbu karang dan biota laut saat snorkeling",
      watchingSunrise: "Menyaksikan lumba-lumba berenang di perairan saat matahari terbit",
      swimmingOpenSea: "Tamu berenang di laut lepas perairan Lovina",
      swimmingWithDolphin: "Momen berenang di samping lumba-lumba yang melintas",
      dolphin: "Lumba-lumba muncul di permukaan air laut Lovina",
      snorkelingAtCoral: "Pemandangan bawah laut dan karang alami Lovina",
      swimmingDolphinsPod: "Berenang di laut dengan kawanan lumba-lumba di kejauhan",
      starfish: "Bintang laut biru di dasar laut terumbu karang",
      boatAtmosphere: "Suasana santai wisatawan di atas perahu jukung tradisional",
      snorkelingTropical: "Snorkeling menyaksikan ikan-ikan kecil di sekitar terumbu",
      sunriseDolphinsView: "Perahu jukung dan pemandangan lumba-lumba saat fajar",
      photoWithFriends: "Momen kebersamaan bersama teman di atas perahu",
      sunriseDolphinsMorning: "Siluet lumba-lumba dan perahu di pagi hari Lovina",
      sunriseSky: "Fajar keemasan matahari terbit di atas laut Lovina",
      sunriseCoast: "Warna langit pagi yang indah saat perahu berlayar",
      clownfishAnemone: "Ikan badut berenang di antara anemon laut",
      morningCalm: "Ketenangan perairan Lovina di pagi hari",
      soloOnBoat: "Tamu berpose di haluan perahu jukung dengan latar laut",
      jukungBoat: "Perahu jukung tradisional Bali bersiap di perairan",
      familyPhoto: "Momen liburan keluarga di atas perahu di Lovina",
      staySeaView: "Pintu kamar terbuka ke taman dan laut Lovina",
      stayBed: "Tempat tidur besar dengan kepala ranjang kayu ukir",
      stayTerrace: "Teras kamar dengan dua kursi dan meja kayu",
      staySeaGarden: "Pohon kamboja dan gapura di taman yang menghadap laut",
      stayShower: "Kamar mandi dengan shower dan sekat kaca",
      stayTv: "TV, lemari laci, dan lemari pakaian kayu di dalam kamar",
      stayDoor: "Kamar terlihat dari teras lewat pintu yang terbuka",
      stayGarden: "Jalan setapak dan taman di depan deretan kamar",
      stayBasin: "Wastafel, cermin, dan pengering rambut di kamar mandi",
      stayGate: "Gapura masuk ke taman penginapan",
      stayWardrobe: "Lemari pakaian kayu dan AC di dalam kamar",
      stayFrangipani: "Pohon kamboja di taman dengan laut di belakangnya",
      stayBathroom: "Wastafel dan toilet duduk di kamar mandi",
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
    lede: "Satu halaman berisi semua cara menghubungi dan memesan. Simpan halaman ini kalau Anda ingin membukanya lagi nanti.",
    whatsapp: "Chat WhatsApp",
    whatsappSub: "Balasan paling cepat, biasanya kurang dari satu jam",
    recommended: "Rekomendasi",
    exploreMore: "Lihat lainnya",
    booking: "Pesan Sekarang / Tanya",
    bookingSub: "Ceritakan rencana Anda, kami bantu atur semuanya",
    packages: "Lihat Daftar Harga di Website",
    packagesSub: "Semua paket, detail, dan info terbaru",
    stay: "Penginapan Tepi Pantai",
    staySub: "4 kamar, langsung di basecamp kami",
    gallery: "Foto Trip",
    gallerySub: "Momen asli dari trip kami",
    maps: "Titik Kumpul di Google Maps",
    mapsSub: "Pantai Kalibukbuk, Lovina",
    instagram: "Instagram",
    instagramSub: "Foto dan kabar terbaru",
    tiktok: "TikTok",
    tiktokSub: "Video pendek dari trip pagi kami",
    reviewUs: "Tulis Ulasan di Google",
    reviewUsSub: "Kalau pagi Anda menyenangkan, ulasan Anda sangat membantu kami",
  },
  /*
    Halaman Tentang Kami mengikuti mockup dari klien baris demi baris,
    termasuk sapaan "Anda".
  */
  /*
    Penginapan. Faktanya dari klien: di pinggir pantai, langsung di basecamp
    Dolphin Lovina Dewata, tersedia 4 kamar. Selebihnya hanya yang terlihat di
    foto. Harganya sengaja tidak ditulis, karena klien menjawabnya lewat
    WhatsApp.
  */
  stay: {
    title: "Penginapan di Tepi Laut Lovina",
    lede: "Empat kamar di pinggir pantai, langsung di basecamp Dolphin Lovina Dewata. Buka pintu kamar, dan laut sudah ada di depan Anda.",
    storyTitle: "Bangun Pagi Tanpa Perjalanan Jauh",
    story: [
      "Trip lumba-lumba kumpul pukul 05.45 AM. Dari Ubud atau Bali Selatan, itu berarti berangkat saat hari masih gelap. Kalau menginap di sini, Anda sudah berada di titik kumpulnya.",
      "Setelah kembali dari laut, Anda bisa langsung ke kamar untuk mandi dan beristirahat. Sorenya, duduk santai di teras atau berjalan di taman yang menghadap laut.",
    ],
    features: [
      { title: "Di Pinggir Pantai", body: "Laut terlihat langsung dari kamar dan teras Anda." },
      { title: "Langsung di Basecamp", body: "Trip lumba-lumba berkumpul di tempat yang sama." },
      { title: "Tersedia 4 Kamar", body: "Jumlahnya terbatas, jadi tanyakan dulu tanggal yang Anda mau." },
    ],
    facilitiesTitle: "Fasilitas Kamar",
    facilitiesLede: "Semuanya sudah tersedia saat Anda datang.",
    facilities: {
      terrace: { title: "Teras di Depan Kamar", body: "Ada dua kursi dan satu meja untuk duduk santai." },
      bed: { title: "Tempat Tidur Besar", body: "Cukup untuk dua orang, dengan lampu tidur di kedua sisi." },
      ac: { title: "AC", body: "Kamar tetap sejuk, siang maupun malam." },
      tv: { title: "TV", body: "Bisa ditonton langsung dari tempat tidur." },
      wardrobe: { title: "Lemari Pakaian", body: "Ada cermin di pintunya, ditambah meja laci untuk barang Anda." },
      bathroom: { title: "Kamar Mandi Dalam", body: "Ada di dalam kamar, lengkap dengan shower, toilet duduk, dan wastafel." },
      hairDryer: { title: "Pengering Rambut", body: "Tersedia di kamar mandi, praktis setelah berenang di laut." },
      garden: { title: "Taman Tepi Laut", body: "Taman hijau tepat di depan kamar, enak untuk jalan santai sambil melihat laut." },
    },
    galleryTitle: "Lihat Kamarnya Dulu",
    galleryLede: "Foto asli kamar, kamar mandi, dan taman kami. Pilih foto untuk memperbesarnya.",
    ctaTitle: "Mau Menginap Tanggal Berapa?",
    ctaLede: "Kirim tanggal masuk, tanggal keluar, dan jumlah tamu lewat WhatsApp. Kami kabari kamar yang masih kosong beserta harganya.",
    ctaPrimary: "Tanya Kamar & Harga",
    ctaSecondary: "Lihat Paket Trip",
    teaserTitle: "Menginap di Sini, Paginya Langsung ke Kapal",
    teaserLede: "Kami juga menyediakan penginapan di basecamp kami. Anda bangun di tepi laut dan sudah berada di titik kumpul trip.",
    teaserPoints: ["Di pinggir pantai, menghadap laut", "Tersedia 4 kamar ber-AC", "Teras dan kamar mandi dalam"],
    teaserCta: "Lihat Kamar",
    /* Penginapan di halaman pesan dan di daftar tambahan. Harganya dijawab lewat chat. */
    addOnTitle: "Penginapan di Basecamp",
    addOnBlurb: "Kamar ber-AC di pinggir pantai, langsung di titik kumpul trip.",
    addOnPrice: "Tanya Harga",
    addOnPriceVia: "lewat WhatsApp",
    checkInQuestion: "Mau masuk kapan?",
    /* H-1 dan hari H dihitung dari tanggal trip, jadi tamu tidak perlu memilih tanggal lagi. */
    checkIn: {
      before: { label: "H-1", hint: "Malam sebelum trip", message: "Masuk H-1" },
      tripDay: { label: "Hari H", hint: "Di hari trip", message: "Masuk hari H" },
    },
    addOnPickupNote: "Masuk H-1 berarti paginya Anda sudah di titik kumpul. Kalau tidak perlu dijemput, pilih \"Datang Sendiri\" di langkah Daerah Penjemputan supaya biayanya tidak dihitung.",
    addOnLine: "Penginapan",
    addOnPending: "Menyusul",
    addOnPendingDetail: "Harga dikonfirmasi lewat WhatsApp",
    addOnSeeRooms: "Lihat kamar penginapan",
    whatsappMessage:
      "Halo Dolphin Lovina Dewata, apakah masih ada kamar kosong untuk tanggal ini?\n\nTanggal masuk: \nTanggal keluar: \nJumlah tamu: \n\nKalau masih ada, berapa harga per malamnya? Terima kasih.",
  },
  about: {
    title: "Tentang Kami",
    lede: "Dolphin Lovina Dewata menghadirkan pengalaman menjelajahi perairan Lovina bersama kapten lokal yang mengenal laut Bali Utara. Dari melihat lumba-lumba saat matahari terbit hingga snorkeling, kami ingin setiap perjalanan terasa nyaman, personal, dan berkesan.",
    storyTitle: "Kapten Lokal & Perahu Kami",
    story: [
      "Dolphin Lovina Dewata dijalankan oleh keluarga nelayan lokal Lovina yang telah lama mengenal perairan Bali Utara. Setiap perjalanan ditemani kapten lokal berpengalaman yang memahami kondisi laut dan area yang biasa dilalui lumba-lumba.",
      "Kami menggunakan perahu lokal untuk membawa Anda menikmati laut Lovina dari dekat. Dengan jumlah penumpang yang dibatasi, perjalanan terasa lebih nyaman dan memberikan ruang untuk menikmati setiap momen di laut.",
    ],
    storyCta: "Tentang Perjalanan Kami",
    storyCaption: "Perairan Lovina, Bali",
    features: [
      { title: "Kapten Lokal", body: "Berpengalaman di perairan Lovina dan memahami kondisi laut setiap hari." },
      { title: "Perahu Lokal", body: "Menggunakan perahu khas Lovina yang aman dan nyaman." },
      { title: "Maks. 10 Penumpang", body: "Kapasitas dibatasi untuk memberikan pengalaman yang lebih personal dan nyaman." },
    ],
    whyTitle: "Mengapa Lovina?",
    why: [
      "Lovina menawarkan suasana pagi yang berbeda dari kawasan Bali lainnya. Perairan Bali Utara yang tenang, pemandangan matahari terbit, dan kesempatan melihat lumba-lumba di habitat alaminya menjadikan perjalanan pagi di Lovina sebagai pengalaman yang khas.",
      "Perjalanan tidak berhenti setelah melihat lumba-lumba. Anda juga dapat memilih pengalaman berenang bersama lumba-lumba, snorkeling di terumbu karang, atau menikmati semuanya dalam satu perjalanan sesuai paket yang dipilih.",
    ],
    whyPoints: [
      "Suasana laut yang tenang",
      "Pemandangan matahari terbit yang indah",
      "Kesempatan melihat lumba-lumba di habitat alaminya",
    ],
    whyCaption: "Lumba-lumba di Lovina",
    ctaTitle: "Siap Menjelajahi Lovina?",
    ctaLede: "Pilih pengalaman yang sesuai dengan perjalanan Anda dan nikmati pagi yang berbeda di perairan Lovina.",
    ctaPrimary: "Lihat Paket Trip",
    ctaSecondary: "Pesan Sekarang",
  },
  booking: {
    title: "Hitung Harga Trip Anda",
    lede: "Tidak ada pembayaran di halaman ini. Anda tinggal menyusun rinciannya, lalu mengirimkannya ke WhatsApp kami.",
    pickupModeQuestion: "Cara Anda Menuju Titik Kumpul",
    pickupModePickup: "Dijemput di Penginapan",
    pickupModeSelf: "Datang Sendiri",
    pickupSelfNote: "Anda datang sendiri ke Pantai Kalibukbuk, Lovina, paling lambat pukul 05.45 AM. Tidak ada biaya penjemputan.",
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
    stepDateHint: "Pilih tanggal keberangkatan pagi Anda. Tur lumba-lumba berangkat setiap pagi saat matahari terbit.",
    stepPickupHint: "Pilih area penginapan Anda untuk melihat perkiraan jam jemput dan biaya antar-jemput.",
    stepPackageHint: "Pilih paket yang sesuai dengan rencana liburan Anda. Semua paket berangkat setiap pagi saat matahari terbit.",
    stepReview: "Konfirmasi Pesanan",
    stepReviewHint: "Berikut rincian pesanan Anda. Jika sudah sesuai, kirimkan ke WhatsApp kami untuk melanjutkan pemesanan.",
    /* Baris kecil di bawah nomor langkah pada rel, selama langkah itu belum dijawab. */
    trackDate: "Pilih hari keberangkatan",
    trackPackage: "Pilih paket yang Anda inginkan",
    trackPickup: "Pilih lokasi Anda",
    trackAddOns: "Pilih jika ada",
    boatNoteSharing: "Semua paket di sini berbagi kapal dengan tamu lain (open trip).",
    boatNotePrivate: "Semua paket di sini memakai kapal pribadi (private trip).",
    paxTotal: "Total",
    runningTotal: "Total Sementara",
    runningPackage: "Paket",
    runningPickup: "Antar-Jemput",
    runningAddOns: "Tambahan",
    pickupAreaNote: "Sopir menjemput sekitar pukul {time} dari {area}.",
    pickupFreeChip: "Antar-jemput gratis",
    travelTitle: "Perkiraan Waktu Perjalanan",
    travelPickup: "Dijemput di penginapan Anda",
    travelMeeting: "Tiba di titik kumpul Pantai Kalibukbuk, Lovina",
    travelDeparture: "Kapal berangkat menuju area lumba-lumba",
    moreInfoTitle: "Informasi Tambahan",
    moreInfoLede: "Jam jemput bisa sedikit bergeser tergantung lokasi dan kondisi lalu lintas.",
    addOnsSeasonNote: "Harga dapat berubah tergantung musim dan ketersediaan.",
    estimateNote: "Angka ini masih perkiraan. Rincian dan total harganya kami konfirmasi lagi lewat WhatsApp sebelum pemesanan.",
    reviewDate: "Tanggal",
    reviewPackage: "Paket",
    reviewPickup: "Daerah Penjemputan",
    reviewAddOns: "Tambahan",
    reviewEdit: "Ubah",
    reviewNoAddOns: "Tidak ada tambahan",
    reviewAdults: "dewasa",
    reviewChildren: "anak",
    reviewPickedUp: "Dijemput di penginapan",
    reviewSelfTime: "Tiba di titik kumpul pukul",
    timeZone: "WITA",
    priceTitle: "Rincian Harga",
    priceFree: "Gratis",
    reviewNotes: [
      "Rincian ini akan terkirim ke WhatsApp dalam format yang rapi.",
      "Anda masih bisa menambahkan catatan atau pertanyaan sebelum mengirim.",
    ],
    noPayment: "Tidak ada pembayaran di halaman ini.",
    afterSend: "Setelah pesan terkirim, tim kami segera membalas lewat WhatsApp.",
    stepPaxHint: "Harga per orang makin hemat seiring bertambahnya jumlah rombongan.",
    stepPaxHintFlat: "Harga per orangnya tetap sama, jadi datang sendiri pun tidak ada biaya tambahan.",
    stepAddOnsHint: "Centang jika ada yang Anda perlukan. Semuanya opsional, dan harganya otomatis masuk ke total.",
    summaryTitle: "Ringkasan",
    summaryEmpty: "Pilih paket dulu untuk melihat perhitungannya.",
    total: "Total",
    estimatedNote: "Ada beberapa harga perkiraan di rincian ini. Angka pastinya kami konfirmasi lewat WhatsApp sebelum Anda menyetujui apa pun.",
    usdNote: "Kurs indikatif. Pembayaran tetap dalam rupiah.",
    adults: "Usia 6 tahun ke atas",
    children: "Anak usia 0 sampai 5 tahun",
    childrenFree: "gratis",
    datePresetsLabel: "Pilihan Cepat",
    datePresetTomorrow: "Besok",
    datePresetInTwoDays: "Lusa",
    datePresetWeekend: "Akhir Pekan",
    dateDepartureNote: "Keberangkatan Pagi Hari (05.30 AM–06.00 AM WITA)",
    dateSelected: "Tanggal Tur",
    prevMonth: "Bulan Sebelumnya",
    nextMonth: "Bulan Berikutnya",
    whatsappCta: "Kirim Rincian Ini ke WhatsApp",
    whatsappHint: "WhatsApp akan terbuka dengan pesan yang sudah tersusun. Anda masih bisa menyesuaikannya sebelum mengirim.",
    meetingTitle: "Titik Kumpul",
    meetingBody: "Harap tiba paling lambat pukul 05.45 AM.",
    openMaps: "Buka di Google Maps",
    pickupTimeNote: "Sopir menjemput pukul",
    /*
      Pesan galat. Ditulis sebagai instruksi, bukan sebagai tuduhan: yang
      dibutuhkan tamu adalah tahu langkah mana yang harus dia isi, bukan tahu
      bahwa dia salah.
    */
    errorTitle: "Masih ada satu langkah yang belum diisi",
    errorDate: "Pilih tanggal tur terlebih dahulu.",
    errorPickup: "Pilih daerah penginapan Anda terlebih dahulu agar perkiraan jam jemput di pesan WhatsApp sudah sesuai.",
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
    stayLine: "Penginapan",
    stayRequest: "Apakah masih ada kamar kosong, dan berapa harga per malamnya?",
    totalWithoutStay: "belum termasuk penginapan",
  },
  /*
    Plat penutup di bawah setiap halaman. Naskahnya dipisahkan dari `booking`
    supaya judul halaman /booking tidak ikut berubah.
  */
  closingCta: {
    title: "Siap Menikmati Trip di Lovina?",
    lede: "Pilih paket dan jumlah peserta, lalu kirim detail perjalanan Anda melalui WhatsApp.",
    primaryCta: "Hitung Harga Trip",
  },
  footer: {
    tagline:
      "Trip lumba-lumba dan aktivitas laut saat matahari terbit di Lovina, Bali Utara.",
    contactTitle: "HUBUNGI KAMI",
    exploreTitle: "JELAJAHI",
    whatsapp: "Chat WhatsApp",
    linktree: "Semua Tautan Kami",
    instagram: "Instagram",
    tiktok: "TikTok",
    meetingPointTitle: "TITIK KUMPUL",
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
      "Tautan yang Anda buka mungkin salah ketik, atau sudah kami pindahkan. Tiga tautan di bawah ini masih berfungsi.",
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
