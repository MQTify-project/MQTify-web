export default {
  nav: {
    products: "Produk",
    solutions: "Solusi",
    pricing: "Harga",
    about: "Tentang",
    cta: "Bicara dengan Kami!"
  },
  hero: {
    badge: "Dasbor MQTT + Alarm 24/7",
    headline: "Alarm MQTT Anda Tetap Berbunyi, Meski Ponsel Terkunci",
    subheadline:
      "Hubungkan ESP32, Arduino, atau gateway PLC Anda lewat MQTT standar. Dapatkan dasbor live, alarm push 24/7, dan riwayat data hingga 365 hari—tanpa perlu mengelola server dan tanpa membuat aplikasi sendiri.",
    ctaPrimary: "Mulai Gratis",
    ctaSecondary: "Bicara dengan Teknisi",
    hardwareLabel: "Kompatibel Dengan",
    hardwareBadges: ["ESP32 / ESP8266", "Arduino", "Modbus RS485", "PLC Industri", "Raspberry Pi", "LoRaWAN"],
    videoBadges: {
      productDemo: "DEMO APLIKASI",
      playVideo: "Tonton Video Demo",
      comingSoon: "Video Demo Segera Hadir",
      walkthrough: "Demo Langsung di Ponsel"
    },
    preview: {
      badge: "Telemetri Live",
      title: "Node Kontrol · Pabrik Utama",
      liveStatus: "LIVE · 10Hz",
      bufferLabel: "Status Buffer",
      bufferValue: "Optimal",
      brokerStatus: "Broker Terhubung",
      metrics: [
        { label: "Suhu Cold Room", value: "-4.2°C", trend: "Stabil" },
        { label: "Oksigen Terlarut (DO)", value: "6.8 mg/L", trend: "+0.3" },
        { label: "Beban Motor Konveyor", value: "14.2 A", trend: "Normal" }
      ],
      actuatorLabel: "Pompa Sirkulasi Utama",
      actuatorState: "AKTIF"
    }
  },
  architecture: {
    eyebrow: "Posisi MQTify",
    title: "Jembatan Praktis antara Perangkat Keras dan Ponsel Anda",
    subtitle:
      "Hubungkan perangkat MQTT standar ke MQTify—tanpa instalasi server, tanpa repot memelihara Docker, dan tanpa membuat aplikasi mobile sendiri.",
    flows: {
      telemetry: "Telemetri MQTT",
      commands: "Perintah MQTT",
      alerts: "Tampilan Live & Peringatan 24/7",
      actions: "Tindakan Operator"
    },
    protocols: ["MQTT", "Gateway Modbus", "PLC", "ESP32", "LoRaWAN"],
    layers: {
      hardware: {
        title: "Perangkat Lapangan Anda",
        items: [
          {
            icon: "memory",
            title: "Mikrokontroler & Sensor",
            desc: "ESP32, Arduino, dan Raspberry Pi yang mengirim JSON lewat MQTT."
          },
          {
            icon: "router",
            title: "Gateway Industri",
            desc: "Gateway Modbus RS485, PLC, atau LoRaWAN yang dijembatani ke MQTT."
          },
          {
            icon: "settings_remote",
            title: "Relay & Aktuator",
            desc: "Pompa, kincir air tambak, katup, dan panel kontrol motor."
          }
        ]
      },
      platform: {
        title: "Platform MQTify",
        subtitle: "Broker MQTT, rules engine & UI mobile siap pakai",
        badge: "Tanpa Setup Server",
        footerNote: "Bisa dengan broker sendiri (BYOB) atau MQTify Managed Cloud",
        pillars: [
          {
            icon: "hub",
            title: "Hubungkan",
            points: ["Broker TLS Terkelola", "Gunakan Broker Sendiri", "JSON MQTT Standar"]
          },
          {
            icon: "monitoring",
            title: "Pantau",
            points: ["Stream Live 10Hz", "Gauge & Radar Lapangan", "Riwayat 365 Hari"]
          },
          {
            icon: "notifications_active",
            title: "Peringatan",
            points: ["Aturan Cloud 24/7", "Notifikasi Push", "Prakiraan Stok Habis"]
          },
          {
            icon: "swipe_right",
            title: "Kendali",
            points: ["Geser untuk Konfirmasi", "Proteksi PIN", "Relay Instan"]
          }
        ]
      },
      users: {
        title: "Tim & Klien Anda",
        items: [
          {
            icon: "engineering",
            title: "Operator Lapangan",
            desc: "Menerima alarm sepanjang waktu dan menyalakan pompa dengan aman dari ponsel."
          },
          {
            icon: "storefront",
            title: "Integrator & Klien",
            desc: "Berikan dasbor white-label bermerek sendiri tanpa tim developer."
          },
          {
            icon: "school",
            title: "Maker & Peneliti",
            desc: "Tampilkan telemetri live 10Hz yang rapi langsung dari meja lab."
          }
        ],
        footer: "Tersedia di Android & Web—tanpa kode frontend yang perlu Anda rawat."
      }
    },
    insight: {
      eyebrow: "Pipeline Telemetri & Aturan",
      title: "Dari Payload MQTT Mentah Menjadi Keputusan Lapangan",
      subtitle:
        "Jangan hanya memandangi log JSON yang terus bergulir. MQTify mem-parsing telemetri masuk, menandai anomali nyata berdasarkan batas Anda, dan mengirim peringatan instan ke ponsel.",
      tabs: [
        { id: "ingest", icon: "data_object", label: "1. Terima" },
        { id: "alert", icon: "warning", label: "2. Peringatan" },
        { id: "action", icon: "touch_app", label: "3. Tindakan" }
      ],
      views: {
        ingest: {
          title: "Parsing JSON Tanpa Kode",
          desc: "Kirim JSON standar dari ESP32 atau gateway PLC mana pun. MQTify otomatis memetakan key ke gauge live dan grafik time-series hingga 10Hz.",
          topic: "mqtify/v1/subang-pond-04/telemetry",
          status: "Ter-parse · Stream 10Hz"
        },
        alert: {
          title: "Tambak Subang 04 · Peringatan DO Rendah",
          desc: "Aturan di sisi server memantau telemetri Anda sepanjang waktu. Begitu oksigen terlarut turun di bawah batas aman, peringatan push kritis langsung terkirim—bahkan saat ponsel terkunci.",
          threshold: "Min: 4.0 mg/L",
          badge: "KRITIS",
          alertTitle: "Oksigen Terlarut di Bawah 4.0 mg/L",
          originator: "Sumber: Tambak Subang 04",
          status: "Aktif · Push Terkirim ke 3 Operator"
        },
        action: {
          title: "Intervensi Jarak Jauh yang Aman",
          desc: "Tanggapi seketika dari mana saja. Switch geser-untuk-konfirmasi dan kunci PIN memungkinkan Anda menyalakan kincir air atau pompa cadangan tanpa risiko salah sentuh.",
          cmdTopic: "mqtify/v1/subang-pond-04/cmd",
          cmdPayload: '{"aerator_1": 1}',
          sliderText: "Geser untuk mengaktifkan Kincir Air 1",
          ackText: "ACK diterima dalam 48ms"
        }
      }
    },
    positioning: {
      eyebrow: "Mengapa MQTify?",
      title: "Titik Tengah antara Platform Enterprise yang Berat dan Aplikasi IoT Konsumen",
      subtitle:
        "Anda tidak seharusnya mengurus server Linux hanya untuk memantau sensor—atau membayar mahal untuk aplikasi hobi yang terbatas saat skala bertambah.",
      cards: [
        {
          id: "enterprise",
          tag: "Enterprise Self-Hosted",
          icon: "dns",
          highlighted: false,
          title: "Platform Enterprise",
          description:
            "Andal untuk departemen IT besar, tetapi berlebihan jika Anda hanya ingin perangkat lapangan cepat online.",
          points: [
            "Butuh server/VPS khusus & tuning database",
            "Kurva belajar infrastruktur IT & DevOps yang curam",
            "Dibuat untuk tim IT besar, bukan deployment lapangan kecil-menengah"
          ]
        },
        {
          id: "mqtify",
          tag: "Titik Tengah yang Pas",
          icon: "bolt",
          highlighted: true,
          title: "MQTify (Sederhana, Siap Lapangan & Terjangkau)",
          description:
            "Dibuat untuk insinyur, panel builder, petani, dan maker yang menginginkan keandalan industri tanpa pusing urusan server.",
          points: [
            "Tanpa setup server—atau sambungkan ke broker MQTT yang sudah ada",
            "Pengaman industri: alarm sepanjang waktu & geser-untuk-konfirmasi",
            "Harga sederhana yang adil, dari 3 hingga 75+ perangkat"
          ]
        },
        {
          id: "consumer",
          tag: "Aplikasi Hobi",
          icon: "widgets",
          highlighted: false,
          title: "Aplikasi IoT Konsumen",
          description:
            "Cepat untuk percobaan LED pertama, tetapi terbatas dan mahal saat Anda memasang perangkat komersial sungguhan.",
          points: [
            "Library proprietary & vendor lock-in",
            "Biaya langganan naik seiring jumlah perangkat",
            "Kurang cocok untuk MQTT terbuka & gateway PLC industri"
          ]
        }
      ]
    }
  },
  features: {
    eyebrow: "Dibuat untuk Operasi Lapangan",
    title: "Mengatasi Masalah Nyata dalam Pemantauan IoT",
    subtitle:
      "Aplikasi klien biasa berhenti bekerja saat layar ponsel mati. MQTify dirancang untuk operasi lapangan yang berjalan terus sepanjang waktu.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "Alarm Latar Belakang 24/7",
        description:
          "Notifikasi push sampai ke ponsel Anda meski aplikasi ditutup atau terkunci. Begitu telemetri melewati batas, Anda langsung tahu—di mana pun berada."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Proteksi Salah Sentuh",
        description:
          "Satu sentuhan tak sengaja bisa mematikan motor konveyor atau kincir air tambak yang kritis. MQTify melindungi perintah dengan geser-untuk-konfirmasi dan kunci PIN."
      },
      {
        id: "stream",
        icon: "speed",
        title: "Streaming 10Hz yang Mulus",
        description:
          "Update sensor frekuensi tinggi mengalir mulus tanpa grafik lag atau browser mobile crash. Angka dan gauge tetap responsif."
      }
    ],
    comparison: {
      title: "Mode Klien Lokal vs. MQTify Cloud",
      subtitle:
        "Gunakan mode lokal gratis untuk prototipe lab dan pengecekan di meja kerja. Pindah ke Cloud saat perangkat harus berjalan sepanjang waktu.",
      columns: {
        feature: "KEBUTUHAN",
        local: "MODE KLIEN LOKAL (BYOB)",
        cloud: "LAYANAN MQTIFY CLOUD"
      },
      rows: [
        {
          feature: "Broker MQTT",
          local: "Gunakan broker sendiri (LAN / self-hosted)",
          cloud: "Cluster broker TLS terkelola, tanpa konfigurasi"
        },
        {
          feature: "Akses Jarak Jauh",
          local: "Hanya jaringan lokal, atau VPN yang rumit",
          cloud: "Bisa diakses dari mana saja lewat HTTPS/WSS aman"
        },
        {
          feature: "Retensi Riwayat",
          local: "Buffer RAM sementara (hilang saat aplikasi ditutup)",
          cloud: "Data time-series hingga 365 hari"
        },
        {
          feature: "Alarm Latar Belakang",
          local: "Berhenti saat ponsel terkunci",
          cloud: "Aturan di sisi server mengirim alarm instan"
        },
        {
          feature: "Kolaborasi Tim",
          local: "Terbatas pada satu ponsel",
          cloud: "Sinkronisasi layout multi-perangkat, dengan peran tim di Business Core"
        }
      ]
    },
    cloudPillars: {
      title: "Empat Andalan MQTify Cloud",
      subtitle:
        "Fokus pada kalibrasi sensor dan keandalan perangkat; urusan uptime dan keamanan server kami yang tangani.",
      items: [
        {
          id: "managed-broker",
          icon: "cloud_done",
          title: "Broker Terkelola",
          description:
            "Cluster EMQX dengan isolasi ACL dinamis dan sertifikat TLS otomatis. Tanpa perawatan server."
        },
        {
          id: "historical-analytics",
          icon: "timeline",
          title: "Log Historis & Ekspor",
          description:
            "Telemetri dicatat terus-menerus ke database time-series. Tinjau tren operasional dan ekspor laporan CSV kapan saja."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Prakiraan Stok Habis",
          description:
            "Lihat berapa hari pakan atau stok tersisa di silo dan tangki, diproyeksikan dari kurva konsumsi nyata, sebelum kehabisan."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Peringatan Batas Cerdas",
          description:
            "Atur batas untuk getaran motor, suhu bearing, atau metrik apa pun, dan dapatkan peringatan saat ada pergeseran sebelum peralatan rusak di lapangan."
        }
      ]
    }
  },
  solutions: {
    eyebrow: "Solusi Lapangan",
    title: "Disesuaikan dengan Tantangan Sektor Anda",
    subtitle: "Dari tambak akuakultur di pedesaan dan panel kontrol industri hingga meja praktik teknik di kampus.",
    situationLabel: "Tantangan Lapangan",
    solutionLabel: "Alur Kerja MQTify",
    benefitLabel: "Hasil",
    items: [
      {
        id: "b2b",
        badge: "Integrator & Panel Builder",
        tag: "B2B White-Label",
        title: "Portal Monitoring Bermerek Tanpa Perlu Merekrut Developer Mobile",
        description: "Saat Anda mengintegrasikan otomasi pabrik atau merakit panel kontrol, klien mengharapkan akses dari ponsel. Hadirkan aplikasi dengan merek Anda sendiri tanpa menulis kode server dari nol.",
        situation: "Klien pabrik meminta pemantauan power meter dan breaker lewat ponsel, tetapi tim Anda ahli di bidang kelistrikan dan PLC, bukan pengembangan aplikasi.",
        solution: "Pasang gateway Modbus-ke-MQTT industri di dalam panel. Klien memantau mesin lewat aplikasi bermerek dengan proteksi geser-untuk-konfirmasi.",
        benefit: "Berikan antarmuka digital yang rapi kepada klien tanpa satu pun developer aplikasi.",
        features: [
          {
            title: "Merek dan Domain Anda",
            description: "APK mobile dan portal web bermerek sesuai identitas dan domain perusahaan Anda.",
            code: "iot.yourcompany.com"
          },
          {
            title: "Isolasi Multi-Klien yang Ketat",
            description: "Setiap klien pabrik disiapkan di workspace tersendiri sehingga telemetri dan kontrol tidak pernah tercampur.",
            code: null
          },
          {
            title: "Pengaman Kelas Industri",
            description: "Switch geser-untuk-konfirmasi, otorisasi PIN, riwayat diperpanjang, dan pengembangan widget khusus.",
            code: null
          }
        ],
        mockup: {
          plantName: "Pabrik Karawang - Line 2",
          motorLabel: "Status Motor Konveyor",
          motorStatus: "Berjalan Normal",
          tempLabel: "Suhu Bearing",
          vibLabel: "Getaran RMS",
          sliderLabel: "Geser untuk konfirmasi kontrol"
        }
      },
      {
        id: "agri",
        badge: "Akuakultur & Pertanian",
        tag: "Pertanian Presisi",
        title: "Jaga Kualitas Air & Stok Pakan Tanpa Keliling Tengah Malam",
        description: "Oksigen terlarut (DO) atau kondisi greenhouse bisa anjlok hanya dalam satu jam. Pantau parameter vital sepanjang waktu dan dibangunkan oleh peringatan sebelum ternak atau tanaman hilang.",
        situation: "Sensor sudah terpasang di tambak, tetapi operator masih harus cek malam secara manual karena aplikasi biasa sering putus koneksi dan tidak membunyikan alarm saat ponsel terkunci.",
        solution: "Server cloud mengevaluasi telemetri sepanjang waktu. Saat DO turun di bawah batas aman, ponsel operator berbunyi keras, dan dasbor menunjukkan berapa hari pakan tersisa di silo.",
        benefit: "Tangkap masalah sebelum jadi kerugian, dan kurangi tenaga kerja malam hari dengan pengawasan otomatis yang andal.",
        features: [
          {
            title: "Notifikasi Push Instan",
            description: "Alarm berbunyi di ponsel operator begitu DO, pH, atau suhu melewati batas aman.",
            code: null
          },
          {
            title: "Widget Khusus Lapangan",
            description: "Komponen bawaan untuk radar kualitas air, profil kelembapan tanah, dan prakiraan stok silo pakan.",
            code: null
          },
          {
            title: "Kontrol Aktuator Jarak Jauh",
            description: "Pantau tren kualitas air dan nyalakan kincir air atau pompa irigasi dengan aman dari satu dasbor.",
            code: null
          }
        ]
      },
      {
        id: "makers",
        badge: "Mahasiswa, Lab & Maker",
        tag: "Prototipe & R&D",
        title: "Fokus Menyempurnakan Perangkat—Biar MQTify yang Urus UI",
        description: "Riset sering macet karena berminggu-minggu habis untuk membuat aplikasi Android sekali pakai dan server WebSocket buatan sendiri. Hubungkan mikrokontroler Anda ke MQTify dan langsung lihat telemetrinya.",
        situation: "Berminggu-minggu waktu berharga habis untuk mendesain UI mobile dan mengonfigurasi VPS cloud, alih-alih menyetel akurasi sensor dan firmware.",
        solution: "Kirim JSON dari ESP32 ke MQTT, susun widget di aplikasi MQTify dalam hitungan menit, dan uji perangkat Anda dengan andal.",
        benefit: "Presentasi proyek dan sidang yang mulus dengan dasbor profesional dan tanpa perawatan server.",
        features: [
          {
            title: "Gunakan Broker Sendiri (BYOB)",
            description: "Mulai gratis dengan Mosquitto self-hosted di jaringan lokal, atau broker publik saat pengujian di meja kerja.",
            code: null
          },
          {
            title: "Upgrade ke Cloud Tanpa Repot",
            description: "Butuh keamanan TLS atau sinkronisasi antar-perangkat? Naik ke paket Cloud tanpa menyentuh firmware mikrokontroler.",
            code: null
          },
          {
            title: "Layout Presentasi yang Rapi",
            description: "Grid widget responsif yang rapi, siap untuk sidang, lomba, dan uji coba pengguna.",
            code: null
          }
        ]
      }
    ]
  },
  pricing: {
    swipeHint: "Geser ke samping untuk membandingkan semua paket",
    eyebrow: "Paket & Harga",
    title: "Mulai Gratis, Naik Paket Seiring Bertambahnya Perangkat",
    subtitle: "Harga sederhana, dari mode lokal gratis hingga deployment white-label khusus. Upgrade hanya saat Anda butuh cloud.",
    billing: {
      monthly: "Bulanan",
      yearly: "Tahunan (Hemat 2 Bulan)",
      perMonth: "/bulan",
      perYear: "/tahun",
      billedYearly: "Ditagih tahunan"
    },
    row1: [
      {
        id: "maker-pro",
        name: "Maker / Pro",
        badge: "",
        highlighted: false,
        contactOnly: false,
        description: "Untuk maker tingkat lanjut, riset kampus, dan deployment lapangan awal yang butuh konektivitas jarak jauh.",
        monthlyPrice: "Rp 99.000",
        yearlyPrice: "Rp 990.000",
        limits: {
          devices: "Hingga 15 perangkat aktif",
          retention: "Retensi data 90 hari"
        },
        features: [
          "Broker MQTT Cloud Terkelola (TLS Aman)",
          "Alarm latar belakang 24/7 dan peringatan push",
          "Aktuator geser-untuk-konfirmasi dan stream 10Hz",
          "Unduh log historis CSV"
        ],
        cta: "Mulai dengan Maker / Pro"
      },
      {
        id: "business-core",
        name: "Business Core",
        badge: "Paling Populer",
        highlighted: true,
        contactOnly: false,
        description: "Untuk tambak udang komersial, greenhouse, dan lini produksi pabrik skala menengah.",
        monthlyPrice: "Rp299.000",
        yearlyPrice: "Rp 2.990.000",  
        limits: {
          devices: "Hingga 75 perangkat aktif",
          retention: "Retensi data 365 hari"
        },
        features: [
          "Semua fitur Maker / Pro",
          "Prakiraan Stok Habis untuk silo & tangki",
          "Akses multi-pengguna dan izin berbasis peran",
          "Integrasi webhook dan peringatan darurat prioritas"
        ],
        cta: "Mulai dengan Business Core"
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        badge: "",
        highlighted: false,
        contactOnly: true,
        description: "Untuk system integrator, panel builder, dan penyedia solusi OEM IoT industri.",
        monthlyPrice: "Custom",
        yearlyPrice: "Custom",
        limits: {
          devices: "Kapasitas perangkat tanpa batas",
          retention: "Retensi dan SLA sesuai kebutuhan"
        },
        features: [
          "APK dan portal web bermerek di domain Anda",
          "Manajemen tenant terisolasi per klien",
          "Cluster broker privat khusus",
          "Dukungan engineering prioritas langsung"
        ],
        cta: "Diskusikan Kebutuhan"
      }
    ],
    row2: [
      {
        id: "free-community",
        name: "Free / Community",
        description: "Gunakan aplikasi klien lokal gratis selamanya, hingga 3 perangkat, dengan broker MQTT self-hosted atau LAN milik Anda.",
        price: "Rp 0",
        limits: "Hingga 3 perangkat · Tanpa retensi cloud",
        features: [
          "Berjalan offline di jaringan lokal tanpa internet",
          "Widget dasbor standar dan topic inspector live"
        ],
        cta: "Mulai Gratis"
      },
      {
        id: "broker-only",
        name: "Cloud Broker Mandiri",
        description: "Broker MQTT TLS aman tanpa dasbor visual kami, untuk kebutuhan integrasi eksternal.",
        monthlyPrice: "Rp 49.000",
        yearlyPrice: "Rp 490.000",
        limits: "Hingga 50 koneksi aktif · SLA Uptime 99,9%",
        features: [
          "Namespace topic privat dan autentikasi token",
          "Kompatibel dengan MQTT v3.1.1 dan v5.0"
        ],
        cta: "Pilih Broker Saja"
      }
    ]
  },
  pricingPage: {
    eyebrow: "Harga",
    title: "Harga Transparan Sesuai Skala IoT Anda",
    subtitle: "Tanpa kontrak mengikat. Tanpa biaya tersembunyi.",
    billing: {
      annual: "Hemat 2 Bulan Tahunan",
      monthly: "Tagihan Bulanan",
      toggle: "Tagihan Bulanan",
      perMonth: "/ bulan",
      perYear: "/ tahun",
      forever: "selamanya",
      save: "Hemat",
      effectivePerMonth: "efektif / bulan"
    },
    plans: [
      {
        id: "free-community",
        name: "Free / Community",
        monthlyPrice: "Rp 0",
        yearlyPrice: "Rp 0",
        free: true,
        contactOnly: false,
        highlighted: false,
        badge: "",
        cta: "Mulai Gratis",
        summary: "Untuk pengguna lokal dengan broker MQTT self-hosted atau LAN sendiri.",
        features: [
          "Aplikasi klien lokal gratis (HP, tablet, desktop)",
          "Hingga 3 perangkat",
          "Gunakan broker self-hosted atau LAN sendiri"
        ]
      },
      {
        id: "broker-only",
        name: "Cloud Broker Mandiri",
        monthlyPrice: "Rp 49.000",
        yearlyPrice: "Rp 490.000",
        annualSavings: "Rp 98.000",
        effectiveMonthly: "Rp 40.833",
        free: false,
        contactOnly: false,
        highlighted: false,
        badge: "",
        cta: "Pilih Broker Saja",
        summary: "Untuk integrasi eksternal yang membutuhkan broker MQTT TLS tanpa dasbor visual.",
        features: [
          "Hingga 50 koneksi aktif",
          "Broker cloud MQTT TLS headless",
          "Namespace topic privat dan autentikasi token"
        ]
      },
      {
        id: "maker-pro",
        name: "Maker / Pro",
        monthlyPrice: "Rp 99.000",
        yearlyPrice: "Rp 990.000",
        annualSavings: "Rp 198.000",
        effectiveMonthly: "Rp 82.500",
        free: false,
        contactOnly: false,
        highlighted: false,
        badge: "",
        cta: "Mulai dengan Maker / Pro",
        summary: "Untuk maker tingkat lanjut, riset kampus, dan deployment lapangan awal.",
        features: [
          "Hingga 15 perangkat aktif",
          "Retensi data cloud 90 hari",
          "Broker terkelola, alarm 24/7, dan log CSV"
        ]
      },
      {
        id: "business-core",
        name: "Business Core",
        monthlyPrice: "Rp 299.000",
        yearlyPrice: "Rp 2.990.000",
        annualSavings: "Rp 598.000",
        effectiveMonthly: "Rp 249.167",
        free: false,
        contactOnly: false,
        highlighted: true,
        badge: "Paling Populer",
        cta: "Mulai dengan Business Core",
        summary: "Untuk tambak komersial, greenhouse, dan lini produksi industri skala menengah.",
        features: [
          "Hingga 75 perangkat aktif",
          "Retensi data cloud 365 hari",
          "Fitur Maker / Pro plus tim dan peringatan prioritas"
        ]
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        monthlyPrice: "Custom",
        yearlyPrice: "Custom",
        annualSavings: "",
        effectiveMonthly: "",
        free: false,
        contactOnly: true,
        contactLabel: "Custom",
        highlighted: false,
        badge: "",
        cta: "Diskusikan Kebutuhan",
        summary: "Untuk system integrator, panel builder, dan penyedia solusi OEM IoT industri.",
        features: [
          "APK dan portal web bermerek di domain Anda",
          "Broker privat khusus dan tenant terisolasi",
          "SLA kustom dan dukungan engineering prioritas"
        ]
      }
    ],
    comparisonTitle: "Matriks Perbandingan Fitur Lengkap",
    comparisonHint: "Di layar kecil, geser ke samping untuk membandingkan kelima paket.",
    featureColumn: "Aspek / Fitur",
    included: "Termasuk",
    comparisonGroups: [
      {
        title: "Kapasitas Perangkat & Visualisasi",
        rows: [
          { label: "Kapasitas Perangkat / Koneksi", values: ["Hingga 3 perangkat", "Hingga 50 koneksi aktif", "Hingga 15 perangkat aktif", "Hingga 75 perangkat aktif", "Kapasitas perangkat tanpa batas"] },
          { label: "Aplikasi Klien & Dasbor Visual", values: ["Aplikasi klien lokal (HP, tablet, desktop)", "— (headless tanpa dasbor visual)", "Aplikasi klien & dasbor cloud", "Aplikasi klien & dasbor cloud", "APK & portal web bermerek di domain Anda"] },
          { label: "Widget Dasbor & Streaming", values: ["Widget standar & topic inspector live", "—", "Widget lanjutan & stream 10Hz", "Semua fitur Maker / Pro & stream 10Hz", "Semua widget + kustomisasi sesuai kebutuhan"] },
          { label: "Kontrol Keamanan Aktuator", values: ["Kontrol standar", "—", true, true, true] },
          { label: "Operasi Offline Jaringan Lokal", values: [true, "—", "Konektivitas jarak jauh via Cloud", "Konektivitas jarak jauh via Cloud", "Konektivitas jarak jauh / privat"] }
        ]
      },
      {
        title: "Infrastruktur MQTT & Retensi Data",
        rows: [
          { label: "Tipe MQTT Broker", values: ["Broker MQTT self-hosted / LAN milik Anda", "Broker MQTT Cloud TLS (Headless)", "Broker MQTT Cloud Terkelola (TLS Aman)", "Broker MQTT Cloud Terkelola (TLS Aman)", "Cluster broker privat khusus"] },
          { label: "Kompatibilitas Protokol & Keamanan", values: ["Sesuai broker lokal / self-hosted", "MQTT v3.1.1 & v5.0, namespace privat & token", "MQTT v3.1.1 & v5.0 (TLS Aman)", "MQTT v3.1.1 & v5.0 (TLS Aman)", "Dedicated TLS & isolasi per tenant"] },
          { label: "Retensi Log Data Historis", values: ["— (tanpa retensi cloud)", "— (tanpa retensi cloud)", "90 Hari", "365 Hari", "Sesuai kebutuhan (Custom)"] },
          { label: "Unduh Log Historis CSV", values: ["—", "—", true, true, true] },
          { label: "Prakiraan Stok Habis (Silo & Tangki)", values: ["—", "—", "—", true, true] }
        ]
      },
      {
        title: "Alarm, Kolaborasi & Dukungan",
        rows: [
          { label: "Alarm Latar Belakang 24/7 & Push", values: ["—", "—", "Alarm 24/7 & peringatan push", "Alarm 24/7 + peringatan darurat prioritas", "Alarm 24/7 + peringatan darurat prioritas"] },
          { label: "Integrasi Webhook", values: ["—", "Integrasi eksternal via MQTT", "—", true, "Integrasi webhook & kebutuhan kustom"] },
          { label: "Akses Multi-Pengguna & Peran", values: ["1 pengguna (lokal)", "Autentikasi token", "1 pengguna", true, "Manajemen tenant terisolasi per klien"] },
          { label: "B2B White-Label (APK & Domain)", values: ["—", "—", "—", "—", true] },
          { label: "SLA Uptime & Dukungan Teknis", values: ["Komunitas", "SLA uptime 99,9%", "Dukungan standar", "Peringatan darurat prioritas", "SLA sesuai kebutuhan & dukungan engineering prioritas langsung"] }
        ]
      }
    ],
    coverageTitle: "Ringkasan Cakupan Fitur",
    coverageRows: [
      { label: "Jumlah Fitur Aktif (dari 15 Aspek)", values: ["9 / 15", "7 / 15", "12 / 15", "14 / 15", "15 / 15"] },
      { label: "Persentase Kelengkapan Fitur", values: ["60,0%", "46,7%", "80,0%", "93,3%", "100,0%"] }
    ]
  },
  consultation: {
    eyebrow: "Konsultasi Teknis",
    title: "Belum yakin perangkat Anda cocok dengan MQTify?",
    description:
      "Beri tahu kami sensor, mikrokontroler, atau PLC yang Anda gunakan. Tim engineering kami akan menyusun skema MQTT yang paling rapi dan efisien untuk setup Anda.",
    whatsappMessage:
      "Halo tim MQTify, saya ingin berdiskusi soal kompatibilitas teknis perangkat IoT kami dengan dasbor MQTify.",
    cta: "Chat via WhatsApp",
    note: "Dibalas langsung oleh tim teknis kami—bukan bot pemasaran otomatis."
  },
  footer: {
    tagline:
      "Aplikasi dasbor IoT berbasis MQTT untuk pemantauan real-time dan kendali perangkat lapangan jarak jauh.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. Hak cipta dilindungi."
  }
};