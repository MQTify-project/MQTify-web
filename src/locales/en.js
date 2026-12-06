export default {
  nav: {
    products: "Products",
    solutions: "Solutions",
    pricing: "Pricing",
    about: "About",
    cta: "Technical Chat"
  },
  hero: {
    badge: "Hassle-Free MQTT IoT Dashboard",
    headline: "Monitor & Control Your IoT Devices in Minutes",
    subheadline:
      "Connect your ESP32, Arduino, or industrial PLC gateway over standard MQTT. Deploy production-ready dashboards in minutes—complete with 24/7 background alarms and historical telemetry storage without writing mobile app code from scratch.",
    ctaPrimary: "Start Free Now",
    ctaSecondary: "Technical Chat",
    hardwareLabel: "Connects Directly With",
    hardwareBadges: ["ESP32 / ESP8266", "Arduino", "Modbus RS485", "Industrial PLC", "Raspberry Pi", "LoRaWAN"],
    videoBadges: {
      productDemo: "APP DEMO",
      playVideo: "Watch Demo Video",
      comingSoon: "Demo Video Coming Soon",
      walkthrough: "Live Mobile Walkthrough"
    },
    preview: {
      badge: "Live Telemetry",
      title: "Control Node · Main Plant",
      liveStatus: "LIVE · 10Hz",
      bufferLabel: "Buffer State",
      bufferValue: "Optimal",
      brokerStatus: "Broker Connected",
      metrics: [
        { label: "Cold Room Temp", value: "-4.2°C", trend: "Stable" },
        { label: "Dissolved Oxygen (DO)", value: "6.8 mg/L", trend: "+0.3" },
        { label: "Conveyor Motor Load", value: "14.2 A", trend: "Normal" }
      ],
      actuatorLabel: "Main Circulation Pump",
      actuatorState: "ACTIVE"
    }
  },
  architecture: {
    eyebrow: "How MQTify Fits In",
    title: "The Practical Bridge Between Your Hardware and Your Phone",
    subtitle:
      "Connect standard MQTT hardware directly to MQTify—no dedicated server installation, Docker maintenance, or custom mobile app coding required.",
    flows: {
      telemetry: "MQTT Telemetry",
      commands: "MQTT Commands",
      alerts: "Live Views & 24/7 Alerts",
      actions: "Operator Actions"
    },
    protocols: ["MQTT", "Modbus Gateway", "PLC", "ESP32", "LoRaWAN"],
    layers: {
      hardware: {
        title: "Your Field Hardware",
        items: [
          {
            icon: "memory",
            title: "Microcontrollers & Sensors",
            desc: "ESP32, Arduino, and Raspberry Pi publishing JSON over MQTT."
          },
          {
            icon: "router",
            title: "Industrial Gateways",
            desc: "Modbus RS485, PLC, or LoRaWAN gateways bridged to MQTT."
          },
          {
            icon: "settings_remote",
            title: "Relays & Actuators",
            desc: "Pumps, pond aerators, valves, and motor control panels."
          }
        ]
      },
      platform: {
        title: "MQTify Platform",
        subtitle: "Your ready-to-use MQTT broker, rules engine & mobile UI",
        badge: "Zero Server Setup",
        footerNote: "Works with your own broker (BYOB) or MQTify Managed Cloud",
        pillars: [
          {
            icon: "hub",
            title: "Connect",
            points: ["Managed TLS Broker", "Bring Your Own Broker", "Standard MQTT JSON"]
          },
          {
            icon: "monitoring",
            title: "Monitor",
            points: ["10Hz Live Stream", "Field Gauges & Radar", "365-Day History"]
          },
          {
            icon: "notifications_active",
            title: "Alert",
            points: ["24/7 Cloud Rules", "Push Notifications", "Depletion Forecast"]
          },
          {
            icon: "swipe_right",
            title: "Control",
            points: ["Slide-to-Confirm", "PIN Protection", "Instant Relays"]
          }
        ]
      },
      users: {
        title: "Your Team & Clients",
        items: [
          {
            icon: "engineering",
            title: "Field Operators",
            desc: "Receive 24/7 alarms and toggle pumps safely from their phones."
          },
          {
            icon: "storefront",
            title: "Integrators & Clients",
            desc: "Deliver branded white-label dashboards without a dev team."
          },
          {
            icon: "school",
            title: "Makers & Researchers",
            desc: "Demo clean 10Hz live telemetry straight from the lab bench."
          }
        ],
        footer: "Ready on Android & Web—no frontend code to maintain."
      }
    },
    insight: {
      eyebrow: "Telemetry Pipeline & Rules",
      title: "From Raw MQTT Payloads to Actionable Field Decisions",
      subtitle:
        "Don't just stare at scrolling JSON logs. MQTify parses incoming telemetry, flags real anomalies against your thresholds, and triggers instant alerts on your phone.",
      tabs: [
        { id: "ingest", icon: "data_object", label: "1. Ingest" },
        { id: "alert", icon: "warning", label: "2. Alert" },
        { id: "action", icon: "touch_app", label: "3. Action" }
      ],
      views: {
        ingest: {
          title: "Zero-Code JSON Parsing",
          desc: "Publish standard JSON from any ESP32 or PLC gateway. MQTify automatically maps keys to live gauges and time-series charts at up to 10Hz.",
          topic: "mqtify/v1/subang-pond-04/telemetry",
          status: "Parsed · 10Hz Stream"
        },
        alert: {
          title: "Pond Subang 04 · Low DO Alert",
          desc: "Server-side rules watch your telemetry 24/7. The moment Dissolved Oxygen drops below your safe limit, a critical push alert fires—even when your phone is locked.",
          threshold: "Min: 4.0 mg/L",
          badge: "CRITICAL",
          alertTitle: "Dissolved Oxygen Below 4.0 mg/L",
          originator: "Originator: Pond Subang 04",
          status: "Active · Push Sent to 3 Operators"
        },
        action: {
          title: "Safe Remote Intervention",
          desc: "Respond immediately from anywhere. Use slide-to-confirm switches and PIN locks to activate pond aerators or backup pumps without accidental taps.",
          cmdTopic: "tambak/subang_04/cmd",
          cmdPayload: '{"aerator_kincir_1": 1}',
          sliderText: "Slide to activate Pond Aerator 1",
          ackText: "ACK received in 48ms"
        }
      }
    },
    positioning: {
      eyebrow: "Why MQTify?",
      title: "The Sweet Spot Between Heavy Enterprise Platforms and Consumer IoT Apps",
      subtitle:
        "You shouldn't have to manage a Linux server just to monitor sensors—or overpay for restrictive hobby apps when scaling.",
      cards: [
        {
          id: "enterprise",
          tag: "Heavy Self-Hosted",
          icon: "dns",
          highlighted: false,
          title: "Enterprise Platforms",
          description:
            "Powerful for large IT departments, but overkill when you just want to get field devices online fast.",
          points: [
            "Needs a dedicated server/VPS & database tuning",
            "Steep IT infrastructure & DevOps learning curve",
            "Over-engineered for small-to-mid field deployments"
          ]
        },
        {
          id: "mqtify",
          tag: "The Sweet Spot",
          icon: "bolt",
          highlighted: true,
          title: "MQTify (Simple, Field-Ready & Affordable)",
          description:
            "Built for engineers, panel builders, farmers, and makers who want industrial reliability without server headaches.",
          points: [
            "Zero server setup—or plug into your existing MQTT broker",
            "Industrial safeguards: 24/7 alarms & slide-to-confirm",
            "Simple pricing that scales fairly from 1 to 75+ devices"
          ]
        },
        {
          id: "consumer",
          tag: "Hobbyist Builders",
          icon: "widgets",
          highlighted: false,
          title: "Consumer IoT Apps",
          description:
            "Quick for a first LED blink, but restrictive and expensive once you deploy real commercial hardware.",
          points: [
            "Proprietary libraries & vendor lock-in",
            "Higher subscription costs as device counts grow",
            "Less suited for open MQTT & industrial PLC gateways"
          ]
        }
      ]
    }
  },
  features: {
    eyebrow: "FIELD-TESTED FEATURES",
    title: "Solving Practical Headaches of IoT Monitoring",
    subtitle:
      "Standard client apps stop working when your phone screen turns off. MQTify is architected for continuous 24/7 field operations.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "24/7 Background Alarms",
        description:
          "Push notifications alert your phone immediately even when the app is closed or locked. The moment sensor telemetry breaches threshold limits, you get notified on site."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Accidental Tap Protection",
        description:
          "Accidental screen taps can shut down critical conveyor motors or pond aerators. MQTify uses slide-to-confirm triggers and PIN lockouts to protect commands."
      },
      {
        id: "stream",
        icon: "speed",
        title: "Smooth 10Hz Streaming",
        description:
          "High-frequency sensor updates stream smoothly without causing chart lag or crashing mobile browsers. Numeric readouts and gauges stay snappy."
      }
    ],
    comparison: {
      title: "Local Client Mode vs. MQTify Cloud",
      subtitle:
        "Use free local mode for lab prototyping and bench checks. Upgrade to Cloud when devices operate around the clock.",
      columns: {
        feature: "REQUIREMENT",
        local: "LOCAL CLIENT MODE (BYOB)",
        cloud: "MQTIFY CLOUD SERVICE"
      },
      rows: [
        {
          feature: "MQTT Broker",
          local: "Bring your own broker (LAN / self-hosted)",
          cloud: "Managed, zero-config TLS broker cluster"
        },
        {
          feature: "Remote Access",
          local: "Local network only or complex VPN",
          cloud: "Accessible anywhere over secure HTTPS/WSS"
        },
        {
          feature: "Historical Retention",
          local: "Volatile RAM buffer (lost upon closing)",
          cloud: "Up to 365-day time-series data retention"
        },
        {
          feature: "Background Alarms",
          local: "Stops when the phone locks",
          cloud: "24/7 server-side rules push instant alarms"
        },
        {
          feature: "Team Collaboration",
          local: "Isolated to a single phone",
          cloud: "Multi-device layout sync with role controls"
        }
      ]
    },
    cloudPillars: {
      title: "4 Pillars of MQTify Cloud Infrastructure",
      subtitle:
        "Focus on calibrating field sensors and hardware reliability while we handle server uptime and security.",
      items: [
        {
          id: "managed-broker",
          icon: "cloud_done",
          title: "Managed Broker",
          description:
            "EMQX cluster with dynamic ACL isolation and automated TLS certificates. No server maintenance required."
        },
        {
          id: "historical-analytics",
          icon: "timeline",
          title: "Historical Logs & Export",
          description:
            "Telemetry is logged continuously into time-series databases. Review operational trends and export CSV/PDF reports anytime."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Depletion Forecast",
          description:
            "Runway projections for feed silos and storage tanks based on real-world consumption curves before stock depletes."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Predictive Anomaly Warnings",
          description:
            "Detect motor vibration anomalies or thermal drift before equipment suffers costly breakdowns in the field."
        }
      ]
    }
  },
  solutions: {
    eyebrow: "Field Solutions",
    title: "Tailored for the Demands of Your Sector",
    subtitle: "From rural aquaculture ponds and industrial control panels to university engineering benches.",
    situationLabel: "Field Challenge",
    solutionLabel: "MQTify Workflow",
    benefitLabel: "Direct ROI",
    items: [
      {
        id: "b2b",
        badge: "Integrators & Panel Builders",
        tag: "B2B White-Label",
        title: "Branded Monitoring Portals Without Hiring a Mobile Dev Team",
        description: "When integrating factory automation or assembling control panels, clients demand phone access. Deliver an app under your brand name without writing server code from scratch.",
        situation: "Factory clients request phone monitoring for power meters and breakers, but your team specializes in electrical and PLC hardware rather than app development.",
        solution: "Install an industrial Modbus-to-MQTT gateway inside the panel. Clients monitor machines via a branded app equipped with slide-to-confirm protection.",
        benefit: "Deliver a polished digital interface to clients with zero dedicated app developers.",
        features: [
          {
            title: "Your Brand and Domain",
            description: "Custom-branded mobile APK and web portal using your corporate identity and domain",
            code: "iot.yourcompany.com"
          },
          {
            title: "Strict Multi-Client Isolation",
            description: "Every factory client is provisioned in a dedicated workspace so telemetry and controls never mix.",
            code: null
          },
          {
            title: "Industrial-Grade Safeguards",
            description: "Equipped with slide-to-confirm switches, PIN authorization, extended history, and custom widget SLAs.",
            code: null
          }
        ],
        mockup: {
          plantName: "Karawang Plant - Line 2",
          motorLabel: "Conveyor Motor Status",
          motorStatus: "Running Normal",
          tempLabel: "Bearing Temp",
          vibLabel: "RMS Vibration",
          sliderLabel: "Slide to confirm control"
        }
      },
      {
        id: "agri",
        badge: "Aquaculture & Agriculture",
        tag: "Precision Farming",
        title: "Protect Water Quality & Silo Stock Without Midnight Rounds",
        description: "Dissolved oxygen (DO) or greenhouse climate parameters can collapse within an hour. Monitor vital signs 24/7 and receive wake-up alerts before livestock or crops are lost.",
        situation: "Sensors are installed in the ponds, but operators still perform manual night checks because standard apps drop connections and fail to sound alarms when phones are locked.",
        solution: "The cloud server evaluates telemetry 24/7. When DO drops below safe thresholds, operators' phones ring with loud alarms while estimating silo feed runway.",
        benefit: "Prevent catastrophic die-offs and reduce nighttime labor with reliable automated supervision.",
        features: [
          {
            title: "Instant Push Notifications",
            description: "Alarms sound on operator phones the moment DO, pH, or temperatures cross safe thresholds.",
            code: null
          },
          {
            title: "Field-Specific Widgets",
            description: "Built-in components for water radars, soil moisture profiles, and feed silo depletion runways.",
            code: null
          },
          {
            title: "Remote Actuator Control",
            description: "Track water trends and safely toggle paddlewheel aerators or irrigation pumps from one dashboard.",
            code: null
          }
        ]
      },
      {
        id: "makers",
        badge: "Students, Labs & Makers",
        tag: "Prototyping & R&D",
        title: "Focus on Perfecting Hardware—Let MQTify Handle the UI",
        description: "Research stalls when weeks are wasted building throwaway Android apps and custom WebSocket servers. Connect your microcontrollers to MQTify for immediate visual telemetry.",
        situation: "Valuable engineering weeks are lost designing mobile UIs and configuring cloud VPS instances instead of tuning sensor accuracy and firmware.",
        solution: "Stream JSON from an ESP32 to MQTT, arrange widgets in the MQTify app within minutes, and test devices reliably.",
        benefit: "Deliver smooth project presentations and defenses with professional dashboards and zero server maintenance.",
        features: [
          {
            title: "Bring Your Own Broker (BYOB)",
            description: "Start free using self-hosted Mosquitto on your local network or public brokers during bench testing.",
            code: null
          },
          {
            title: "Seamless Cloud Upgrade",
            description: "Need TLS security or cross-device sync? Upgrade to Cloud tiers without modifying microcontroller firmware.",
            code: null
          },
          {
            title: "Clean Presentation Layouts",
            description: "Polished, responsive widget grids ready for defense presentations, competitions, and user trials.",
            code: null
          }
        ]
      }
    ]
  },
  pricing: {
    swipeHint: "Swipe horizontally to compare all plans",
    eyebrow: "Plans & Pricing",
    title: "Start Free, Upgrade as Your Device Fleet Grows",
    subtitle: "Transparent pricing with no hidden charges. Choose from free local modes to dedicated enterprise infrastructure.",
    billing: {
      monthly: "Monthly",
      yearly: "Yearly (Save 2 Months)",
      perMonth: "/month",
      perYear: "/year",
      billedYearly: "Billed annually"
    },
    row1: [
      {
        id: "maker-pro",
        name: "Maker / Pro",
        badge: "",
        highlighted: false,
        contactOnly: false,
        description: "For advanced makers, university research, and early field deployments needing remote connectivity.",
        monthlyPrice: "$6",
        yearlyPrice: "$60",
        limits: {
          devices: "Up to 15 active devices",
          retention: "90-day data retention"
        },
        features: [
          "Managed Cloud MQTT Broker (Secure TLS)",
          "24/7 background in-app alarms and push alerts",
          "Slide-to-confirm actuators and 10Hz stream",
          "Historical CSV log downloads"
        ],
        cta: "Choose Maker / Pro"
      },
      {
        id: "business-core",
        name: "Business Core",
        badge: "Most Popular",
        highlighted: true,
        contactOnly: false,
        description: "For commercial shrimp farms, greenhouses, and mid-sized industrial factory lines.",
        monthlyPrice: "$19",
        yearlyPrice: "$190",
        limits: {
          devices: "Up to 75 active devices",
          retention: "365-day data retention"
        },
        features: [
          "Everything in Maker / Pro",
          "Depletion Forecast for silos & tanks",
          "Multi-user team access and role permissions",
          "Webhook integration and priority emergency alerts"
        ],
        cta: "Choose Business Core"
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        badge: "",
        highlighted: false,
        contactOnly: true,
        description: "For system integrators, panel builders, and industrial IoT OEM solution providers.",
        monthlyPrice: "Custom",
        yearlyPrice: "Custom",
        limits: {
          devices: "Unlimited device capacity",
          retention: "Custom retention and tailored SLA"
        },
        features: [
          "Branded APK and web portal under your domain",
          "Isolated tenant management per client",
          "Dedicated private broker cluster",
          "Direct priority engineering support"
        ],
        cta: "Discuss Requirements"
      }
    ],
    row2: [
      {
        id: "free-community",
        name: "Free / Community",
        description: "Use the local client app free forever with your own self-hosted or LAN MQTT broker.",
        price: "$0",
        limits: "Up to 3 devices · No cloud retention",
        features: [
          "Runs offline on local networks without internet",
          "Standard dashboard widgets and live topic inspector"
        ],
        cta: "Start Free Now"
      },
      {
        id: "broker-only",
        name: "Standalone Cloud Broker",
        description: "Headless, secure TLS MQTT broker pipe without our visual dashboard for external integrations.",
        monthlyPrice: "$3",
        yearlyPrice: "$30",
        limits: "Up to 50 active connections · 99.9% Uptime SLA",
        features: [
          "Private topic namespace and token authentication",
          "Compatible with MQTT v3.1.1 and v5.0"
        ],
        cta: "Choose Broker Only"
      }
    ]
  },
  consultation: {
    eyebrow: "Technical Inquiry",
    title: "Need to Confirm Your Hardware Setup with MQTify?",
    description:
      "Tell us what sensors, microcontrollers, or PLCs you are using. Our engineering team will outline the cleanest and most efficient MQTT schema for your setup.",
    whatsappMessage:
      "Hi MQTify team, I would like to discuss technical compatibility for our IoT hardware with the MQTify dashboard.",
    cta: "Chat on WhatsApp",
    note: "Direct reply from our technical engineering team—no automated marketing bots."
  },
  footer: {
    tagline:
      "MQTT-based IoT dashboard app for real-time monitoring and remote field device control.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. All rights reserved."
  }
};