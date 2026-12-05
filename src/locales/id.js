export default {
  nav: {
    architecture: "Arsitektur",
    features: "Fitur",
    useCases: "Penerapan",
    scenarios: "Studi Kasus",
    pricing: "Pilihan Paket",
    cta: "Tanya Tim Teknis"
  },
  hero: {
    badge: "Aplikasi Dashboard IoT Bebas Ribet",
    headline: "Pantau & Kontrol Alat IoT Langsung dari HP",
    subheadline:
      "Tinggal sambungkan ESP32, Arduino, atau gateway PLC lewat protokol MQTT. Bangun dashboard monitoring siap pakai dalam hitungan menit—lengkap dengan notifikasi alarm otomatis dan penyimpanan histori data tanpa perlu coding aplikasi mobile dari nol.",
    ctaPrimary: "Coba Gratis Sekarang",
    ctaSecondary: "Konsultasi Teknis",
    hardwareLabel: "Bisa Terhubung Langsung Dengan",
    hardwareBadges: ["ESP32 / ESP8266", "Arduino", "Modbus RS485", "PLC Industri", "Raspberry Pi", "LoRaWAN"],
    videoBadges: {
      productDemo: "DEMO APLIKASI",
      playVideo: "Putar Video Demo",
      comingSoon: "Video Demo Segera Hadir",
      walkthrough: "Cuplikan Langsung di HP"
    },
    preview: {
      badge: "Pratinjau Live",
      title: "Panel Kontrol · Pabrik Utama",
      liveStatus: "LIVE · 10Hz",
      bufferLabel: "Kondisi Buffer",
      bufferValue: "Optimal",
      brokerStatus: "Broker Aktif",
      metrics: [
        { label: "Suhu Ruang Pendingin", value: "-4.2°C", trend: "Stabil" },
        { label: "Oksigen Terlarut (DO)", value: "6.8 mg/L", trend: "+0.3" },
        { label: "Arus Motor Konveyor", value: "14.2 A", trend: "Normal" }
      ],
      actuatorLabel: "Pompa Sirkulasi Utama",
      actuatorState: "MENYALA"
    }
  },
  architecture: {
    eyebrow: "Posisi MQTify di Layer IoT",
    title: "Jembatan Praktis Antara Alat Lapangan & Layar HP Anda",
    subtitle:
      "Sambungkan perangkat MQTT Anda langsung ke MQTify—tanpa harus beli server sendiri, pusing urus instalasi Docker, atau coding aplikasi Android dari nol.",
    flows: {
      telemetry: "Data Sensor (MQTT)",
      commands: "Perintah Kontrol",
      alerts: "Tampilan Live & Alarm 24/7",
      actions: "Aksi Operator"
    },
    protocols: ["MQTT", "Gateway Modbus", "PLC", "ESP32", "LoRaWAN"],
    layers: {
      hardware: {
        title: "Perangkat di Lapangan",
        items: [
          {
            icon: "memory",
            title: "Mikrokontroler & Sensor",
            desc: "ESP32, Arduino, dan Raspberry Pi yang mengirim JSON lewat MQTT."
          },
          {
            icon: "router",
            title: "Gateway Industri",
            desc: "Gateway Modbus RS485, PLC, atau LoRaWAN yang diteruskan ke MQTT."
          },
          {
            icon: "settings_remote",
            title: "Relay & Aktuator",
            desc: "Pompa air, kincir tambak, katup, dan panel kontrol motor."
          }
        ]
      },
      platform: {
        title: "Platform MQTify",
        subtitle: "Broker MQTT, sistem alarm & dashboard HP dalam satu tempat",
        badge: "Tanpa Ribet Server",
        footerNote: "Bisa pakai broker sendiri (BYOB) atau langsung MQTify Cloud",
        pillars: [
          {
            icon: "hub",
            title: "Hubungkan",
            points: ["Broker Cloud TLS", "Pakai Broker Sendiri", "Format JSON Standar"]
          },
          {
            icon: "monitoring",
            title: "Pantau",
            points: ["Stream Live 10Hz", "Widget Radar & Gauge", "Riwayat 365 Hari"]
          },
          {
            icon: "notifications_active",
            title: "Peringatan",
            points: ["Pantauan Server 24/7", "Push Notification", "Prediksi Stok Habis"]
          },
          {
            icon: "swipe_right",
            title: "Kendalikan",
            points: ["Geser Konfirmasi", "Kunci PIN Tombol", "Kontrol Relay Aman"]
          }
        ]
      },
      users: {
        title: "Tim & Klien Anda",
        items: [
          {
            icon: "engineering",
            title: "Operator & Petambak",
            desc: "Terima alarm 24/7 dan nyalakan pompa atau kincir langsung dari HP."
          },
          {
            icon: "storefront",
            title: "Integrator & Klien",
            desc: "Serahkan aplikasi berlogo perusahaan sendiri tanpa bikin tim software."
          },
          {
            icon: "school",
            title: "Mahasiswa & Maker",
            desc: "Langsung punya tampilan rapi 10Hz untuk demo, lomba, atau sidang."
          }
        ],
        footer: "Siap pakai di Android & Web—tidak perlu coding tampilan lagi."
      }
    },
    insight: {
      eyebrow: "Pipeline Telemetri & Aturan",
      title: "Dari Data Mentah MQTT Menjadi Peringatan & Aksi Nyata",
      subtitle:
        "Jangan cuma memandangi log JSON yang terus berjalan. MQTify otomatis membaca payload sensor, mendeteksi anomali, dan langsung mengirim alarm ke HP Anda.",
      tabs: [
        { id: "ingest", icon: "data_object", label: "1. Terima Data" },
        { id: "alert", icon: "warning", label: "2. Peringatan" },
        { id: "action", icon: "touch_app", label: "3. Aksi Kontrol" }
      ],
      views: {
        ingest: {
          title: "Parsing JSON Otomatis Tanpa Coding",
          desc: "Cukup kirim JSON standar dari ESP32 atau gateway PLC. MQTify langsung memetakan setiap nilai sensor ke gauge dan grafik hingga 10Hz.",
          topic: "mqtify/v1/subang-pond-04/telemetry",
          status: "Terbaca · Stream 10Hz"
        },
        alert: {
          title: "Cold Room 3 · Suhu Melewati Batas",
          desc: "Aturan server memantau data 24/7. Begitu suhu melewati batas aman, notifikasi darurat langsung berbunyi meski layar HP terkunci.",
          threshold: "Batas: -2.0°C",
          badge: "KRITIS",
          alertTitle: "Suhu Ruang Pendingin Naik",
          originator: "Sumber: Cold Room 3",
          status: "Aktif · Terkirim ke 3 Operator"
        },
        action: {
          title: "Tindakan Jarak Jauh yang Aman",
          desc: "Ambil tindakan detik itu juga dari mana saja. Gunakan kontrol geser (slide-to-confirm) untuk menyalakan kompresor cadangan atau kincir tanpa takut salah pencet.",
          cmdTopic: "pabrik/coldroom_03/cmd",
          cmdPayload: '{"backup_compressor": "ON"}',
          sliderText: "Geser untuk nyalakan Kompresor Cadangan",
          ackText: "Respons perangkat diterima (48ms)"
        }
      }
    },
    positioning: {
      eyebrow: "Kenapa Pilih MQTify?",
      title: "Jalan Tengah Antara Platform Server Berat & Aplikasi IoT Mahal",
      subtitle:
        "Anda tidak harus paham infrastruktur server Linux hanya untuk memantau sensor—dan tidak perlu bayar mahal saat jumlah alat mulai bertambah.",
      cards: [
        {
          id: "enterprise",
          tag: "Server Berat (Self-Hosted)",
          icon: "dns",
          highlighted: false,
          title: "Platform Enterprise",
          description:
            "Sangat lengkap untuk tim IT besar, tapi terlalu rumit jika Anda cuma ingin alat segera jalan di lapangan.",
          points: [
            "Butuh PC/server khusus & perawatan database sendiri",
            "Kurva belajar infrastruktur IT & Docker cukup tinggi",
            "Terlalu berat untuk proyek lapangan skala kecil-menengah"
          ]
        },
        {
          id: "mqtify",
          tag: "Posisi Paling Pas",
          icon: "bolt",
          highlighted: true,
          title: "MQTify (Simpel, Andal & Terjangkau)",
          description:
            "Dirancang khusus untuk engineer, panel maker, petambak, dan maker yang butuh keandalan tanpa pusing urusan server.",
          points: [
            "Tanpa instalasi server—atau sambung ke broker MQTT Anda",
            "Fitur lapangan lengkap: alarm 24/7 & slide-to-confirm",
            "Harga jauh lebih bersahabat untuk skala 1 sampai 75+ alat"
          ]
        },
        {
          id: "consumer",
          tag: "Builder Berbayar",
          icon: "widgets",
          highlighted: false,
          title: "Aplikasi IoT Umum",
          description:
            "Cepat untuk coba-coba awal, tapi sering terkendala biaya langganan dan keterikatan library saat mulai komersial.",
          points: [
            "Terikat library khusus & sulit pindah platform",
            "Biaya langganan cepat melonjak saat tambah perangkat",
            "Kurang fleksibel untuk standar MQTT & gateway PLC"
          ]
        }
      ]
    }
  },
  features: {
    eyebrow: "Spesifikasi Operasional",
    title: "Dirancang untuk Telemetri 24/7 & Perangkat Lapangan",
    subtitle:
      "Aplikasi gratisan biasanya cuma jalan kalau layar HP nyala. MQTify dibangun khusus untuk operasional 24 jam non-stop.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "Push OS Persisten via FCM/APNs",
        description:
          "Membunyikan alarm di HP operator meski dalam mode hemat baterai saat oksigen terlarut turun di bawah 4.0 mg/L."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Aktuasi Dua Tahap (500ms Debounce)",
        description:
          "Kontrol geser slide-to-confirm dengan debounce 500ms mencegah salah tekan pada kontaktor pompa 3-fasa."
      },
      {
        id: "stream",
        icon: "speed",
        title: "Rendering Canvas Bebas Lag (10Hz)",
        description:
          "Menangani burst 10 pembaruan/detik di HP Android RAM 4GB tanpa memory leak."
      }
    ],
    comparison: {
      title: "Mode Mandiri (Lokal) vs Layanan MQTify Cloud",
      subtitle:
        "Gunakan mode lokal gratis untuk eksperimen dan uji coba meja kerja. Beralih ke Cloud saat alat mulai dipakai operasional terus-menerus.",
      columns: {
        feature: "Kebutuhan",
        local: "Mode Mandiri (BYOB / Lokal)",
        cloud: "Layanan MQTify Cloud"
      },
      rows: [
        {
          feature: "Broker MQTT",
          local: "Pakai broker sendiri (LAN / VPS lokal)",
          cloud: "Tinggal pakai, terkelola & aman (TLS)"
        },
        {
          feature: "Akses Jarak Jauh",
          local: "Hanya jaringan lokal / butuh VPN rumit",
          cloud: "Bisa diakses dari mana saja via internet"
        },
        {
          feature: "Penyimpanan Riwayat Data",
          local: "Hanya tampil saat itu juga (hilang saat ditutup)",
          cloud: "Tersimpan aman hingga 365 hari (Time-Series)"
        },
        {
          feature: "Alarm & Peringatan Dini",
          local: "Mati saat aplikasi ditutup",
          cloud: "Server aktif 24/7 memantau dan kirim notifikasi"
        },
        {
          feature: "Akses Bersama Tim",
          local: "Terkunci di satu HP saja",
          cloud: "Bisa dibagi ke tim dengan hak akses berbeda"
        }
      ]
    },
    cloudPillars: {
      title: "4 Keunggulan Infrastruktur MQTify Cloud",
      subtitle:
        "Biar tim Anda fokus menyempurnakan alat dan sensor di lapangan, urusan server biar kami yang tangani.",
      items: [
        {
          id: "managed-broker",
          icon: "cloud_done",
          title: "Broker Siap Pakai",
          description:
            "Klaster EMQX dengan enkripsi TLS dan sistem token per perangkat. Bebas pusing urusan sertifikat SSL dan maintenance server."
        },
        {
          id: "historical-analytics",
          icon: "timeline",
          title: "Riwayat & Ekspor Laporan",
          description:
            "Data tersimpan otomatis dalam time-series database. Mudah mengecek tren mingguan dan unduh laporan CSV/PDF untuk klien."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Prediksi Habisnya Stok",
          description:
            "Ketahui estimasi sisa hari sebelum pakan silo atau tangki cairan habis berdasarkan pola konsumsi harian."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Pencegahan Kerusakan Dini",
          description:
            "Tangkap tanda-tanda keausan motor atau getaran abnormal sebelum mesin industri benar-benar rusak."
        }
      ]
    }
  },
  useCases: {
    eyebrow: "Solusi Nyata di Lapangan",
    title: "Satu Aplikasi yang Menyesuaikan Skala Proyek Anda",
    subtitle: "Mulai dari pengerjaan tugas akhir di kampus hingga puluhan titik pemantauan pabrik klien.",
    items: [
      {
        badge: "B2B, Integrator & Panel Maker",
        title: "Punya Aplikasi Monitoring Berlogo Sendiri, Tanpa Perlu Bikin Tim Software",
        description: "Saat merakit panel atau instalasi otomasi pabrik, klien sering minta bisa lihat status mesin dari HP. Lewat opsi white-label MQTify, Anda bisa langsung kasih aplikasi berlogo dan domain perusahaan Anda sendiri tanpa modal server jutaan rupiah.",
        features: [
          {
            title: "Brand & Domain Sendiri",
            description: "Aplikasi Android (APK) dan web dashboard pakai logo serta domain khusus Anda",
            code: "iot.perusahaananda.co.id"
          },
          {
            title: "Data Tiap Klien Terpisah Rapi",
            description: "Tiap proyek pabrik atau klien punya ruang kerja terisolasi sehingga data antar klien tidak akan pernah tercampur.",
            code: null
          },
          {
            title: "Aman untuk Mesin Industri",
            description: "Dilengkapi slider konfirmasi, PIN proteksi tombol, riwayat data panjang, dan bantuan kustomisasi widget.",
            code: null
          }
        ],
        mockup: {
          plantName: "Pabrik Karawang - Lini 2",
          motorLabel: "Status Motor Konveyor",
          motorStatus: "Berjalan Normal",
          tempLabel: "Suhu Bearing",
          vibLabel: "Vibrasi RMS",
          sliderLabel: "Geser untuk konfirmasi kontrol"
        }
      },
      {
        badge: "Pertanian, Tambak & Perikanan",
        title: "Pantau Kualitas Air & Stok Tangki Tanpa Capek Ronda Keliling",
        description: "Kondisi air tambak udang atau kelembaban greenhouse bisa drop sewaktu-waktu di tengah malam. Dengan widget khusus lapangan dan alarm otomatis, masalah bisa diketahui lebih awal sebelum terjadi kematian massal.",
        features: [
          {
            title: "Peringatan Otomatis Masuk HP",
            description: "Alarm langsung bunyi di HP pengelola saat oksigen (DO), pH, atau suhu air keluar dari batas aman.",
            code: null
          },
          {
            title: "Widget Khusus Tambak & Tangki",
            description: "Dilengkapi radar level air, grafik kelembaban tanah, dan perkiraan sisa hari persediaan pakan di silo.",
            code: null
          },
          {
            title: "Bisa Kontrol Kincir Jarak Jauh",
            description: "Lihat tren harian kualitas air sekaligus nyalakan kincir atau pompa air langsung dari satu dashboard.",
            code: null
          }
        ]
      },
      {
        badge: "Mahasiswa, Peneliti & Maker",
        title: "Fokus Sempurnakan Alat & Sensor, Tampilan Biar MQTify yang Tangani",
        description: "Mengerjakan tugas akhir atau riset prototipe sering habis waktu cuma gara-gara pusing bikin tampilan aplikasi HP dan backend WebSocket. Hubungkan mikrokontroler Anda ke MQTify dan langsung dapatkan dashboard interaktif.",
        features: [
          {
            title: "Bebas Pakai Broker Sendiri (BYOB)",
            description: "Gunakan broker gratisan atau self-hosted Mosquitto di laptop tanpa biaya sepeser pun.",
            code: null
          },
          {
            title: "Tingkatkan ke Cloud Kapan Saja",
            description: "Butuh pipa MQTT TLS aman atau mau sinkronisasi tampilan ke beberapa HP? Cukup upgrade akun tanpa ganti coding hardware.",
            code: null
          },
          {
            title: "Tampilan Rapi untuk Sidang & Demo",
            description: "Layout widget yang bersih dan responsif siap dipamerkan saat pengujian, pameran produk, atau sidang tugas akhir.",
            code: null
          }
        ]
      }
    ]
  },
  scenarios: {
    eyebrow: "Studi Kasus Lapangan",
    title: "Bagaimana MQTify Membantu di Kondisi Nyata",
    subtitle: "Alur kerja sederhana dari sensor di lapangan sampai muncul rapi di layar HP Anda.",
    situationLabel: "Kendala di Lapangan",
    solutionLabel: "Solusi dengan MQTify",
    benefitLabel: "Manfaat Langsung",
    items: [
      {
        id: "b2b",
        tag: "Integrator & Panel",
        icon: "precision_manufacturing",
        title: "Pembuat Panel & Integrator PLC",
        situation: "Klien pabrik ingin pantau status MCB dan beban motor lewat HP, tapi tim Anda fokusnya di elektrikal dan tidak punya programmer mobile.",
        solution: "Cukup pasang gateway Modbus-ke-MQTT di dalam panel. Klien bisa langsung memantau operasional lewat aplikasi berlogo Anda, lengkap dengan proteksi slide-to-confirm.",
        benefit: "Proyek selesai lebih cepat dan klien puas tanpa Anda perlu keluar modal gaji tim developer baru."
      },
      {
        id: "agri",
        tag: "Tambak & Kebun",
        icon: "water_drop",
        title: "Tambak Udang & Greenhouse",
        situation: "Sensor sudah dipasang di kolam, tapi pengelola tetap harus cek manual karena aplikasi biasa tidak membunyikan alarm kalau HP sedang standby.",
        solution: "Server cloud memantau data 24 jam penuh. Saat kadar oksigen turun, HP pengelola langsung berdering kencang dan memberi tahu sisa pakan yang tersedia.",
        benefit: "Mencegah gagal panen akibat penurunan oksigen mendadak tanpa harus begadang memandangi layar."
      },
      {
        id: "makers",
        tag: "Riset & Tugas Akhir",
        icon: "memory",
        title: "Tugas Akhir & Startup IoT",
        situation: "Berminggu-minggu habis hanya untuk mendesain UI Android dan setting server, padahal fokus utamanya adalah riset hardware dan sensor.",
        solution: "Kirim data JSON dari ESP32 ke MQTT, susun widget di aplikasi MQTify dalam hitungan menit, dan alat siap didemokan dengan tampilan profesional.",
        benefit: "Sidang atau presentasi investor jadi lancar dengan UI yang rapi tanpa drama server mendadak mati."
      }
    ]
  },
  pricing: {
    swipeHint: "Geser ke samping untuk melihat paket lainnya",
    eyebrow: "Pilihan Paket",
    title: "Mulai Gratis, Upgrade Sesuai Skala Alat Anda",
    subtitle: "Biaya transparan tanpa biaya tersembunyi. Mulai dari mode gratis mandiri sampai infrastruktur cloud khusus.",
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
        description: "Cocok untuk penghobi tingkat lanjut, riset kampus, atau instalasi alat skala kecil.",
        monthlyPrice: "Rp 99.000",
        yearlyPrice: "Rp 990.000",
        limits: {
          devices: "Hingga 15 perangkat aktif",
          retention: "Penyimpanan data 90 hari"
        },
        features: [
          "Akses Broker MQTT Cloud (TLS Aman)",
          "Notifikasi alarm in-app 24 jam non-stop",
          "Kontrol geser (slide-to-confirm) & data 10Hz",
          "Ekspor riwayat data ke format CSV"
        ],
        cta: "Pilih Paket Maker / Pro"
      },
      {
        id: "business-core",
        name: "Business Core",
        badge: "Paling Populer",
        highlighted: true,
        contactOnly: false,
        description: "Untuk operasional tambak komersial, greenhouse, dan lini mesin pabrik skala menengah.",
        monthlyPrice: "Rp 299.000",
        yearlyPrice: "Rp 2.990.000",
        limits: {
          devices: "Hingga 75 perangkat aktif",
          retention: "Penyimpanan data 365 hari"
        },
        features: [
          "Semua fitur di paket Maker / Pro",
          "Prediksi habisnya stok (Depletion Forecast)",
          "Akses multi-pengguna & pembagian peran tim",
          "Integrasi Webhook & Push Notification darurat"
        ],
        cta: "Pilih Paket Business Core"
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        badge: "",
        highlighted: false,
        contactOnly: true,
        description: "Untuk integrator sistem, pabrikan panel, dan penyedia solusi IoT industri.",
        monthlyPrice: "Kustom",
        yearlyPrice: "Kustom",
        limits: {
          devices: "Kapasitas alat tanpa batas",
          retention: "Retensi khusus & kesepakatan SLA"
        },
        features: [
          "Aplikasi APK & Web berlogo dan domain sendiri",
          "Isolasi akun terpisah per klien",
          "Klaster broker privat khusus perusahaan",
          "Dukungan teknis prioritas langsung dari engineer"
        ],
        cta: "Konsultasikan Kebutuhan"
      }
    ],
    row2: [
      {
        id: "free-community",
        name: "Gratis / Komunitas",
        description: "Gunakan aplikasi mandiri gratis selamanya dengan menghubungkan ke broker MQTT Anda sendiri (LAN / VPS).",
        price: "Rp 0",
        limits: "Maksimal 3 perangkat · Tanpa penyimpanan cloud",
        features: [
          "Bisa jalan di jaringan lokal tanpa internet",
          "Widget pemantauan standar & inspeksi topik MQTT"
        ],
        cta: "Mulai Gratis Sekarang"
      },
      {
        id: "broker-only",
        name: "Broker Cloud",
        description: "Butuh Broker MQTT TLS aman dan terkelola tanpa perlu menggunakan dashboard visual kami.",
        monthlyPrice: "Rp 49.000",
        yearlyPrice: "Rp 490.000",
        limits: "Hingga 50 koneksi aktif · Jaminan Uptime 99.9%",
        features: [
          "Namespace topik privat & autentikasi token",
          "Mendukung MQTT versi v3.1.1 & v5.0"
        ],
        cta: "Pilih Broker Saja"
      }
    ]
  },
  consultation: {
    eyebrow: "Tanya Tim Teknis",
    title: "Mau Pastikan Alat Anda Cocok dengan MQTify?",
    description:
      "Ceritakan jenis sensor, mikrokontroler, atau protokol yang Anda pakai. Tim engineer kami siap bantu jelaskan cara integrasinya yang paling efisien.",
    whatsappMessage:
      "Halo tim MQTify, saya ingin diskusi teknis mengenai integrasi alat IoT kami dengan dashboard MQTify.",
    cta: "Chat via WhatsApp",
    note: "Langsung terhubung dengan tim teknis kami—tanpa basa-basi marketing."
  },
  footer: {
    tagline:
      "Aplikasi dashboard IoT berbasis MQTT untuk pemantauan real-time dan kendali alat jarak jauh.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. Hak cipta dilindungi."
  }
};