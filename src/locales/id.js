export default {
  nav: {
    features: "Fitur",
    useCases: "Penerapan",
    scenarios: "Skenario",
    pricing: "Harga",
    cta: "Diskusi Teknis"
  },
  hero: {
    badge: "Dashboard IoT Berbasis MQTT",
    headline: "Pantau & Kendalikan Perangkat IoT Anda dalam 30 Detik",
    subheadline:
      "Hubungkan broker MQTT lokal maupun MQTify Cloud untuk memvisualisasikan telemetri sensor secara real-time, mengatur automasi, dan mengelola armada perangkat tanpa membangun dashboard dari nol.",
    ctaPrimary: "Mulai Gratis",
    ctaSecondary: "Diskusi Teknis",
    hardwareLabel: "Ekosistem Perangkat Keras",
    hardwareBadges: ["ESP32", "Arduino", "Modbus", "PLC", "Raspberry Pi"],
    preview: {
      badge: "Pratinjau 30 Detik",
      title: "Node Produksi · Plant A",
      liveStatus: "LIVE · 10Hz",
      bufferLabel: "Ring Buffer",
      bufferValue: "98% Optimal",
      brokerStatus: "Broker Terhubung",
      metrics: [
        { label: "Suhu Chiller", value: "-4.2°C", trend: "Stabil" },
        { label: "Oksigen Terlarut", value: "6.8 mg/L", trend: "+0.3" },
        { label: "Beban Panel", value: "14.2 A", trend: "Normal" }
      ],
      actuatorLabel: "Katup Pompa Utama",
      actuatorState: "AKTIF"
    }
  },
  features: {
    eyebrow: "Fitur Utama",
    title: "Dirancang untuk Kecepatan Deploy & Keandalan Lapangan",
    subtitle:
      "Mulai dari prototipe lokal hingga operasional skala produksi dengan arsitektur MQTT yang ringan dan fleksibel.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "Alarm In-App 24/7",
        description:
          "Deteksi anomali suhu, tegangan, atau perangkat offline secara otomatis dengan peringatan instan di aplikasi kapan pun terjadi."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Aktuator Slide-to-Confirm",
        description:
          "Cegah salah tekan saat mengendalikan pompa, katup, atau relay industri berkat mekanisme geser konfirmasi dua langkah."
      },
      {
        id: "stream",
        icon: "speed",
        title: "Streaming Data 10Hz",
        description:
          "Visualisasikan telemetri sensor berkecepatan tinggi hingga 10 pembaruan per detik secara mulus tanpa membebani perangkat."
      }
    ],
    comparison: {
      title: "Mode Aplikasi Lokal vs. MQTify Cloud",
      subtitle:
        "Pilih arsitektur yang paling sesuai dengan tahap pengembangan dan kebutuhan infrastruktur Anda.",
      columns: {
        feature: "Kapabilitas",
        local: "Mode Aplikasi Lokal",
        cloud: "MQTify Cloud"
      },
      rows: [
        {
          feature: "Broker MQTT",
          local: "Broker sendiri (LAN / VPS)",
          cloud: "Managed Cloud Broker (TLS)"
        },
        {
          feature: "Akses Jarak Jauh",
          local: "Jaringan lokal / VPN",
          cloud: "Dari mana saja via internet"
        },
        {
          feature: "Retensi Histori Data",
          local: "Real-time (tanpa penyimpanan cloud)",
          cloud: "Hingga 365 hari time-series"
        },
        {
          feature: "Notifikasi & Alerting",
          local: "Alarm in-app lokal",
          cloud: "Push, Webhook & WhatsApp alert"
        },
        {
          feature: "Kolaborasi Tim",
          local: "Perangkat tunggal",
          cloud: "Multi-user & kontrol akses peran"
        }
      ]
    },
    cloudPillars: {
      title: "4 Pilar Kapabilitas MQTify Cloud",
      subtitle:
        "Infrastruktur terkelola agar tim Anda fokus pada perangkat keras dan logika bisnis.",
      items: [
        {
          id: "managed-broker",
          icon: "cloud_done",
          title: "Managed Broker",
          description:
            "Broker MQTT terenkripsi TLS/SSL dengan autentikasi token per perangkat dan uptime terkelola."
        },
        {
          id: "historical-analytics",
          icon: "timeline",
          title: "Historical Analytics",
          description:
            "Rekam data time-series otomatis, bandingkan tren harian hingga tahunan, dan ekspor CSV kapan saja."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Depletion Forecast",
          description:
            "Proyeksikan laju konsumsi bahan bakar, pakan, atau kapasitas tangki sebelum stok benar-benar habis."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Actionable Insights",
          description:
            "Ubah ribuan titik data mentah menjadi rekomendasi tindakan operasional dan pemeliharaan preventif."
        }
      ]
    }
  },
useCases: {
    eyebrow: "Penerapan Lintas Kebutuhan",
    title: "Satu Aplikasi yang Menyesuaikan Skala Proyek Anda",
    subtitle: "Mulai dari pengujian satu perangkat mikrokontroler di laboratorium hingga pemantauan puluhan titik operasional milik klien perusahaan.",
    items: [
      {
        badge: "B2B, Panel Maker & Integrator",
        title: "Sediakan Aplikasi Monitoring Berlogo Perusahaan Anda Tanpa Rekrut Tim Mobile Developer",
        description: "Saat Anda merakit panel kontrol atau mengintegrasikan sistem otomasi pabrik, klien sering meminta akses pantauan lewat HP. Dengan opsi white-label MQTify, Anda dapat menyerahkan aplikasi beridentitas brand sendiri tanpa harus membangun dan merawat server dari awal.",
        features: [
          "<strong>Identitas dan Domain Sendiri:</strong> Aplikasi mobile (APK) dan akses web menggunakan logo perusahaan serta domain khusus Anda (<code class='font-mono text-xs bg-surface-container px-1.5 py-0.5 rounded'>iot.perusahaananda.co.id</code>).",
          "<strong>Pemisahan Ruang Kerja Klien:</strong> Data setiap pabrik atau proyek klien diisolasi dalam akun terpisah dengan instansi broker EMQX privat sehingga tidak saling tercampur.",
          "<strong>Keamanan & Pengembangan Khusus:</strong> Dilengkapi pengaman kontrol <em>slide-to-confirm</em>, kunci PIN, penyimpanan data hingga 365 hari, serta SLA pengembangan widget sesuai proyek."
        ]
      },
      {
        badge: "Pertanian, Tambak & Lini Pabrik Kecil",
        title: "Pantau Kondisi Air, Kelembaban Tanah, dan Stok Tangki Tanpa Harus Cek Manual Terus-Menerus",
        description: "Perubahan kondisi air, kelembaban tanah, atau isi tangki pakan dapat terjadi di luar jam kerja. Dengan widget khusus lapangan dan alarm notifikasi langsung dari aplikasi, Anda dapat mengetahui anomali lebih awal dan mengambil tindakan dari jarak jauh.",
        features: [
          "<strong>Notifikasi Alarm Langsung di Aplikasi:</strong> Peringatan <em>push</em> masuk otomatis ke HP pengelola begitu nilai sensor keluar dari batas yang ditentukan, meski aplikasi ditutup.",
          "<strong>Widget Khusus & Proyeksi Stok:</strong> Tersedia komponen visual untuk radar ketinggian air, profil kelembaban tanah, monitor isi silo, serta <em>depletion forecast</em> untuk memperkirakan kapan pakan atau tangki habis.",
          "<strong>Riwayat Data, Laporan & Kontrol Jarak Jauh:</strong> Lihat tren harian, terima laporan CSV/PDF otomatis, dan aktifkan pompa atau aerator langsung dari dashboard yang sama."
        ]
      },
      {
        badge: "Mahasiswa, Riset & Pengembang Hardware",
        title: "Fokus Menyempurnakan Hardware dan Sensor, Bukan Membuat Tampilan Aplikasi dari Awal",
        description: "Saat mengerjakan tugas akhir, penelitian laboratorium, atau purwarupa produk baru, membuat antarmuka Android dan web sendiri sering menyita banyak waktu. MQTify bisa langsung dihubungkan ke broker MQTT Anda sendiri maupun broker cloud kami.",
        features: [
          "<strong>Mendukung Bring Your Own Broker (BYOB):</strong> Mulai secara gratis dengan broker MQTT <em>self-hosted</em> atau publik milik Anda sendiri untuk tahap pengembangan awal.",
          "<strong>Opsi Broker Terkelola & Cloud Sync:</strong> Gunakan paket <em>Broker Only</em> jika hanya butuh pipa MQTT TLS aman dan REST API token, atau <em>Maker / Pro</em> untuk retensi data 7 hari dan sinkronisasi lintas HP.",
          "<strong>Antarmuka Rapi untuk Demo:</strong> Tata letak widget yang terstruktur dan stabil hingga 10Hz membantu Anda mempresentasikan alat secara jelas saat sidang, lomba, maupun uji coba ke pengguna."
        ]
      }
    ]
  },
scenarios: {
    eyebrow: "Skenario Penggunaan",
    title: "Bagaimana MQTify Dipakai di Tiga Kondisi Nyata",
    subtitle: "Gambaran alur kerja dari perangkat di lapangan hingga tampilan monitoring di HP untuk masing-masing kebutuhan pengguna.",
    situationLabel: "Kondisi di Lapangan",
    solutionLabel: "Alur dengan MQTify",
    benefitLabel: "Manfaat Utama",
    items: [
      {
        id: "b2b",
        tag: "B2B & Integrator",
        icon: "precision_manufacturing",
        title: "Panel Maker & Integrator PLC",
        situation: "Klien pabrik meminta akses pantauan mesin lewat HP, sementara tim integrator hanya menangani panel dan PLC sehingga belum memiliki aplikasi mobile sendiri.",
        solution: "Gateway Modbus/PLC mengirim data ke broker MQTT privat. Klien memantau kondisi panel dan mesin melalui aplikasi berlogo perusahaan Anda yang dilengkapi pengaman <em>slide-to-confirm</em>.",
        benefit: "Anda dapat menyerahkan aplikasi monitoring yang rapi ke klien tanpa harus membangun backend dan aplikasi Android dari awal."
      },
      {
        id: "agri",
        tag: "Pertanian & Tambak",
        icon: "water_drop",
        title: "Tambak Udang & Greenhouse",
        situation: "Sensor ketinggian air, kelembaban tanah, atau isi silo pakan sudah terpasang, tetapi pengelola tetap harus sering mengecek manual karena alarm tidak muncul saat aplikasi ditutup.",
        solution: "Data sensor dipantau terus-menerus di server. Ketika parameter melewati ambang batas, aplikasi MQTify langsung membunyikan notifikasi alarm di HP serta memproyeksikan sisa pakan silo.",
        benefit: "Pengelola mengetahui perubahan kondisi air atau stok tangki lebih cepat tanpa perlu memantau layar sepanjang waktu."
      },
      {
        id: "makers",
        tag: "Kampus & Purwarupa",
        icon: "memory",
        title: "Tugas Akhir & Startup Hardware",
        situation: "Pengerjaan alat sering tersendat karena terlalu banyak waktu dihabiskan untuk membuat aplikasi dashboard dan merawat broker sendiri hanya demi menampilkan grafik dan menguji kontrol.",
        solution: "Hubungkan ESP32 atau Arduino ke broker MQTT (BYOB maupun broker MQTify), atur widget tampilan langsung di aplikasi, lalu tingkatkan ke Cloud bila membutuhkan cadangan dan penyimpanan riwayat data.",
        benefit: "Waktu pengerjaan bisa difokuskan pada kalibrasi sensor dan keandalan hardware, sementara antarmuka monitoring sudah siap pakai."
      }
    ]
  },
  pricing: {
    eyebrow: "Paket & Harga",
    title: "Mulai Gratis, Tingkatkan Saat Armada Anda Bertumbuh",
    subtitle:
      "Transparan tanpa biaya tersembunyi. Pilih Mode Lokal gratis atau paket Cloud sesuai skala proyek Anda.",
    billing: {
      monthly: "Bulanan",
      yearly: "Tahunan (Hemat 2 Bulan)",
      perMonth: "/bulan",
      perYear: "/tahun",
      billedYearly: "Ditagih per tahun"
    },
    row1: [
      {
        id: "maker-pro",
        name: "Maker / Pro",
        badge: "",
        highlighted: false,
        contactOnly: false,
        description:
          "Untuk maker, peneliti, dan proyek komersial awal yang membutuhkan akses jarak jauh.",
        monthlyPrice: "Rp 99.000",
        yearlyPrice: "Rp 990.000",
        limits: {
          devices: "Hingga 15 perangkat",
          retention: "Retensi data 90 hari"
        },
        features: [
          "Managed MQTT Cloud Broker (TLS)",
          "Alarm in-app 24/7 & notifikasi push",
          "Aktuator slide-to-confirm & streaming 10Hz",
          "Ekspor data historis CSV"
        ],
        cta: "Pilih Maker / Pro"
      },
      {
        id: "business-core",
        name: "Business Core",
        badge: "Populer",
        highlighted: true,
        contactOnly: false,
        description:
          "Untuk tambak, pabrik, dan tim operasional yang mengandalkan analitik serta kolaborasi tim.",
        monthlyPrice: "Rp 299.000",
        yearlyPrice: "Rp 2.990.000",
        limits: {
          devices: "Hingga 75 perangkat",
          retention: "Retensi data 365 hari"
        },
        features: [
          "Semua fitur Maker / Pro",
          "Depletion Forecast & Actionable Insights",
          "Akses tim multi-user & kontrol peran",
          "Webhook & alert WhatsApp"
        ],
        cta: "Pilih Business Core"
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        badge: "",
        highlighted: false,
        contactOnly: true,
        description:
          "Untuk integrator sistem dan penyedia solusi IoT dengan domain dan branding klien sendiri.",
        monthlyPrice: "Custom",
        yearlyPrice: "Custom",
        limits: {
          devices: "Perangkat tak terbatas",
          retention: "Retensi kustom & SLA"
        },
        features: [
          "Custom domain & branding white-label",
          "Isolasi tenant per klien",
          "Dedicated broker cluster & API",
          "Dukungan engineering prioritas"
        ],
        cta: "Hubungi Kami"
      }
    ],
    row2: [
      {
        id: "free-community",
        name: "Free / Community",
        description:
          "Gunakan Mode Aplikasi Lokal gratis selamanya dengan broker MQTT Anda sendiri di LAN atau VPS.",
        price: "Gratis",
        limits: "Hingga 3 perangkat · Tanpa retensi cloud",
        features: [
          "Koneksi broker lokal tanpa internet",
          "Widget dasar & inspeksi topic langsung"
        ],
        cta: "Mulai Gratis"
      },
      {
        id: "broker-only",
        name: "Standalone Broker Only",
        description:
          "Butuh broker MQTT terkelola dengan TLS tanpa UI dashboard untuk integrasi sistem eksternal Anda.",
        monthlyPrice: "Rp 49.000",
        yearlyPrice: "Rp 490.000",
        limits: "Hingga 50 koneksi · Uptime 99.9%",
        features: [
          "Dedicated namespace & autentikasi token",
          "Kompatibel MQTT v3.1.1 & v5.0"
        ],
        cta: "Pilih Broker Only"
      }
    ]
  },
  consultation: {
    eyebrow: "Konsultasi Arsitektur IoT",
    title: "Butuh Diskusi Teknis untuk Proyek IoT Anda?",
    description:
      "Ceritakan jenis sensor, mikrokontroler, protokol, atau target jumlah perangkat Anda. Tim engineering kami siap membantu merancang integrasi MQTT yang paling efisien.",
    whatsappMessage:
      "Halo tim MQTify, saya ingin berdiskusi teknis mengenai integrasi dashboard IoT untuk proyek kami.",
    cta: "Diskusi via WhatsApp",
    note: "Respon langsung dari tim teknis — tanpa skrip sales yang berbelit."
  },
  footer: {
    tagline:
      "Platform dashboard IoT berbasis MQTT untuk pemantauan real-time dan kendali perangkat jarak jauh.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. Hak cipta dilindungi."
  }
};
