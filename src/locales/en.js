export default {
  nav: {
    products: "Products",
    solutions: "Solutions",
    pricing: "Pricing",
    about: "About",
    cta: "Talk with Us!"
  },
  hero: {
    badge: "MQTT Dashboard + 24/7 Alerts",
    headline: "Your MQTT Alarms, Even When the Phone Is Locked",
    subheadline:
      "Connect your ESP32, Arduino, or PLC gateway over standard MQTT. Get live dashboards on phone, tablet, and desktop, plus 24/7 push alarms and up to 365 days of history—with no server to run and no app to build.",
    ctaPrimary: "Start Free",
    ctaSecondary: "Talk to an Engineer",
    hardwareLabel: "Works With",
    hardwareBadges: ["ESP32 / ESP8266", "Arduino", "Modbus RS485", "Industrial PLC", "Raspberry Pi", "LoRaWAN"],
    videoBadges: {
      productDemo: "APP DEMO",
      playVideo: "Watch Demo Video",
      comingSoon: "Demo Video Coming Soon",
      walkthrough: "Live App Walkthrough"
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
    title: "The Practical Bridge Between Your Hardware and Your Screens",
    subtitle:
      "Connect standard MQTT hardware to MQTify—no server installation, no Docker maintenance, and no custom app to build.",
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
        subtitle: "Your ready-to-use MQTT broker, rules engine & cross-platform app",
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
            desc: "Get alarms around the clock and toggle pumps safely from their phones or tablets."
          },
          {
            icon: "storefront",
            title: "Integrators & Clients",
            desc: "Deliver branded white-label dashboards without a dev team."
          },
          {
            icon: "school",
            title: "Makers & Researchers",
            desc: "Demo clean 10Hz live telemetry on a laptop or tablet, straight from the lab bench."
          }
        ],
        footer: "Ready on Android phones & tablets, web, and desktop (Windows, macOS, Linux)—no frontend code to maintain."
      }
    },
    insight: {
      eyebrow: "Telemetry Pipeline & Rules",
      title: "From Raw MQTT Payloads to Actionable Field Decisions",
      subtitle:
        "Don't just stare at scrolling JSON logs. MQTify parses incoming telemetry, flags real anomalies against your thresholds, and pushes instant alerts to your phone.",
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
          desc: "Server-side rules watch your telemetry around the clock. The moment dissolved oxygen drops below your safe limit, a critical push alert fires—even when your phone is locked.",
          threshold: "Min: 4.0 mg/L",
          badge: "CRITICAL",
          alertTitle: "Dissolved Oxygen Below 4.0 mg/L",
          originator: "Originator: Pond Subang 04",
          status: "Active · Push Sent to 3 Operators"
        },
        action: {
          title: "Safe Remote Intervention",
          desc: "Respond immediately from anywhere. Slide-to-confirm switches and PIN locks let you start pond aerators or backup pumps without accidental taps.",
          cmdTopic: "mqtify/v1/subang-pond-04/cmd",
          cmdPayload: '{"aerator_1": 1}',
          sliderText: "Slide to activate Pond Aerator 1",
          ackText: "ACK received in 48ms"
        }
      }
    },
    positioning: {
      eyebrow: "Why MQTify?",
      title: "The Sweet Spot Between Heavy Enterprise Platforms and Consumer IoT Apps",
      subtitle:
        "You shouldn't have to manage a Linux server just to monitor sensors—or overpay for restrictive hobby apps when you scale.",
      cards: [
        {
          id: "enterprise",
          tag: "Self-Hosted Enterprise",
          icon: "dns",
          highlighted: false,
          title: "Enterprise Platforms",
          description:
            "Powerful for large IT departments, but more than you need when you just want field devices online fast.",
          points: [
            "Needs a dedicated server/VPS & database tuning",
            "Steep IT infrastructure & DevOps learning curve",
            "Built for big IT teams, not small-to-mid field deployments"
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
            "Industrial safeguards: round-the-clock alarms & slide-to-confirm",
            "Simple pricing that scales fairly from 3 to 75+ devices"
          ]
        },
        {
          id: "consumer",
          tag: "Hobbyist Apps",
          icon: "widgets",
          highlighted: false,
          title: "Consumer IoT Apps",
          description:
            "Quick for a first LED blink, but restrictive and costly once you deploy real commercial hardware.",
          points: [
            "Proprietary libraries & vendor lock-in",
            "Subscription costs climb as device counts grow",
            "Less suited for open MQTT & industrial PLC gateways"
          ]
        }
      ]
    }
  },
  features: {
    eyebrow: "Built for Field Operations",
    title: "Solving the Real Headaches of IoT Monitoring",
    subtitle:
      "Standard client apps stop working when your phone screen turns off. MQTify is architected for continuous, around-the-clock field operations.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "24/7 Background Alarms",
        description:
          "Push notifications reach your phone even when the app is closed or locked. The moment telemetry crosses a threshold, you know—wherever you are."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Accidental Tap Protection",
        description:
          "One stray tap can shut down a critical conveyor motor or pond aerator. MQTify protects commands with slide-to-confirm triggers and PIN lockouts."
      },
      {
        id: "stream",
        icon: "speed",
        title: "Smooth 10Hz Streaming",
        description:
          "High-frequency sensor updates stream smoothly without chart lag or crashing mobile browsers. Numeric readouts and gauges stay snappy."
      }
    ],
    comparison: {
      title: "Local Client Mode vs. MQTify Cloud",
      subtitle:
        "Use free local mode for lab prototyping and bench checks. Upgrade to Cloud when devices need to run around the clock.",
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
          local: "Local network only, or a complex VPN",
          cloud: "Accessible anywhere over secure HTTPS/WSS"
        },
        {
          feature: "Historical Retention",
          local: "Volatile RAM buffer (lost when you close the app)",
          cloud: "Up to 365 days of time-series data"
        },
        {
          feature: "Background Alarms",
          local: "Stop when the phone locks",
          cloud: "Server-side rules push instant alarms"
        },
        {
          feature: "Team Collaboration",
          local: "Isolated to a single device",
          cloud: "Layout sync across phone, tablet & desktop, with team roles on Business Core"
        }
      ]
    },
    cloudPillars: {
      title: "Four Essentials of MQTify Cloud",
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
            "Telemetry is logged continuously into time-series databases. Review operational trends and export CSV reports anytime."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Depletion Forecast",
          description:
            "See how many days of feed or stock remain in silos and storage tanks, projected from real consumption curves, before you run out."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Smart Threshold Alerts",
          description:
            "Set limits on motor vibration, bearing temperature, or any metric, and get warned about drift before equipment fails in the field."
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
    benefitLabel: "Result",
    items: [
      {
        id: "b2b",
        badge: "Integrators & Panel Builders",
        tag: "B2B White-Label",
        title: "Branded Monitoring Portals Without Hiring a Mobile Dev Team",
        description: "When you integrate factory automation or assemble control panels, clients expect remote access from their phones and desktops. Deliver an app under your own brand without writing server code from scratch.",
        situation: "Factory clients ask for remote monitoring of power meters and breakers from phones and desktops, but your team specializes in electrical and PLC hardware rather than app development.",
        solution: "Install an industrial Modbus-to-MQTT gateway inside the panel. Clients monitor machines through a branded app with slide-to-confirm protection.",
        benefit: "Deliver a polished digital interface to clients with zero dedicated app developers.",
        features: [
          {
            title: "Your Brand and Domain",
            description: "Custom-branded mobile APK and web portal using your corporate identity and domain.",
            code: "iot.yourcompany.com"
          },
          {
            title: "Strict Multi-Client Isolation",
            description: "Every factory client is provisioned in a dedicated workspace so telemetry and controls never mix.",
            code: null
          },
          {
            title: "Industrial-Grade Safeguards",
            description: "Slide-to-confirm switches, PIN authorization, extended history, and custom widget development.",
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
        description: "Dissolved oxygen (DO) or greenhouse conditions can collapse within an hour. Monitor vital signs around the clock and get woken by an alert before livestock or crops are lost.",
        situation: "Sensors are installed in the ponds, but operators still do manual night checks because standard apps drop connections and fail to sound alarms when phones are locked.",
        solution: "The cloud server evaluates telemetry around the clock. When DO drops below your safe threshold, operators' phones ring with a loud alarm, and the dashboard shows how many days of feed remain in the silo.",
        benefit: "Catch problems before they become losses, and cut nighttime labor with reliable automated supervision.",
        features: [
          {
            title: "Instant Push Notifications",
            description: "Alarms sound on operator phones the moment DO, pH, or temperature crosses a safe threshold.",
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
        description: "Research stalls when weeks go into building throwaway Android apps and custom WebSocket servers. Connect your microcontrollers to MQTify and see your telemetry right away.",
        situation: "Valuable engineering weeks are lost designing mobile UIs and configuring cloud VPS instances instead of tuning sensor accuracy and firmware.",
        solution: "Stream JSON from an ESP32 to MQTT, arrange widgets in the MQTify app within minutes, and test your devices reliably.",
        benefit: "Deliver smooth project presentations and defenses with a professional dashboard and zero server maintenance.",
        features: [
          {
            title: "Bring Your Own Broker (BYOB)",
            description: "Start free using self-hosted Mosquitto on your local network, or a public broker during bench testing.",
            code: null
          },
          {
            title: "Seamless Cloud Upgrade",
            description: "Need TLS security or cross-device sync? Upgrade to a Cloud plan without touching your microcontroller firmware.",
            code: null
          },
          {
            title: "Clean Presentation Layouts",
            description: "Polished, responsive widget grids that look sharp on a laptop, projector, or tablet—ready for defenses, competitions, and user trials.",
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
    subtitle: "Simple pricing, from a free local mode to custom white-label deployments. Upgrade only when you need the cloud.",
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
        description: "For advanced makers, university research, and early field deployments that need remote connectivity.",
        monthlyPrice: "$6",
        yearlyPrice: "$60",
        limits: {
          devices: "Up to 15 active devices",
          retention: "90-day data retention"
        },
        features: [
          "Managed Cloud MQTT Broker (Secure TLS)",
          "24/7 background alarms and push alerts",
          "Slide-to-confirm actuators and 10Hz stream",
          "Historical CSV log downloads"
        ],
        cta: "Start with Maker / Pro"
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
        cta: "Start with Business Core"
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
        description: "Use the local client app on phone, tablet, or desktop, free forever for up to 3 devices, with your own self-hosted or LAN MQTT broker.",
        price: "$0",
        limits: "Up to 3 devices · No cloud retention",
        features: [
          "Runs offline on local networks without internet",
          "Standard dashboard widgets and live topic inspector"
        ],
        cta: "Start Free"
      },
      {
        id: "broker-only",
        name: "Standalone Cloud Broker",
        description: "A headless, secure TLS MQTT broker without our visual dashboard, for external integrations.",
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
  pricingPage: {
    eyebrow: "Pricing",
    title: "Transparent Pricing That Scales With Your IoT",
    subtitle: "No binding contracts. No hidden fees.",
    billing: {
      annual: "Save 2 Months Annually",
      monthly: "Monthly billing",
      toggle: "Monthly billing",
      perMonth: "/ month",
      perYear: "/ year",
      forever: "forever",
      save: "Save",
      effectivePerMonth: "effective / month"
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
        cta: "Start Free",
        summary: "For local users with their own self-hosted or LAN MQTT broker.",
        features: [
          "Free local client app for phone, tablet, and desktop",
          "Up to 3 devices",
          "Use your own self-hosted or LAN broker"
        ]
      },
      {
        id: "broker-only",
        name: "Standalone Cloud Broker",
        monthlyPrice: "Rp 49,000",
        yearlyPrice: "Rp 490,000",
        annualSavings: "Rp 98,000",
        effectiveMonthly: "Rp 40,833",
        free: false,
        contactOnly: false,
        highlighted: false,
        badge: "",
        cta: "Choose Broker Only",
        summary: "For external integrations that need a secure MQTT broker without a visual dashboard.",
        features: [
          "Up to 50 active connections",
          "Headless cloud MQTT TLS broker",
          "Private topic namespace and token authentication"
        ]
      },
      {
        id: "maker-pro",
        name: "Maker / Pro",
        monthlyPrice: "Rp 99,000",
        yearlyPrice: "Rp 990,000",
        annualSavings: "Rp 198,000",
        effectiveMonthly: "Rp 82,500",
        free: false,
        contactOnly: false,
        highlighted: false,
        badge: "",
        cta: "Start with Maker / Pro",
        summary: "For advanced makers, university research, and early field deployments.",
        features: [
          "Up to 15 active devices",
          "90-day cloud data retention",
          "Managed broker, 24/7 alarms, and CSV logs"
        ]
      },
      {
        id: "business-core",
        name: "Business Core",
        monthlyPrice: "Rp 299,000",
        yearlyPrice: "Rp 2,990,000",
        annualSavings: "Rp 598,000",
        effectiveMonthly: "Rp 249,167",
        free: false,
        contactOnly: false,
        highlighted: true,
        badge: "Most Popular",
        cta: "Start with Business Core",
        summary: "For commercial farms, greenhouses, and mid-sized industrial lines.",
        features: [
          "Up to 75 active devices",
          "365-day cloud data retention",
          "Maker / Pro features plus teams and priority alerts"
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
        cta: "Discuss Requirements",
        summary: "For system integrators, panel builders, and industrial IoT OEM providers.",
        features: [
          "Branded APK and web portal on your domain",
          "Dedicated private broker and isolated tenants",
          "Custom SLA and priority engineering support"
        ]
      }
    ],
    comparisonTitle: "Full feature comparison",
    comparisonHint: "On small screens, swipe horizontally to compare all five plans.",
    featureColumn: "Feature",
    included: "Included",
    comparisonGroups: [
      {
        title: "Device capacity & visualization",
        rows: [
          { label: "Device capacity / connections", values: ["Up to 3 devices", "Up to 50 active connections", "Up to 15 active devices", "Up to 75 active devices", "Unlimited device capacity"] },
          { label: "Client app & visual dashboard", values: ["Local client app (phone, tablet, desktop)", "— (headless; no visual dashboard)", "Client app & cloud dashboard", "Client app & cloud dashboard", "Branded APK & web portal on your domain"] },
          { label: "Dashboard widgets & streaming", values: ["Standard widgets & live topic inspector", "—", "Advanced widgets & 10Hz stream", "All Maker / Pro features & 10Hz stream", "All widgets + custom configuration"] },
          { label: "Actuator security controls", values: ["Standard controls", "—", true, true, true] },
          { label: "Offline operation on local networks", values: [true, "—", "Remote cloud connectivity", "Remote cloud connectivity", "Remote / private connectivity"] }
        ]
      },
      {
        title: "MQTT infrastructure & data retention",
        rows: [
          { label: "MQTT broker type", values: ["Your self-hosted / LAN broker", "Cloud MQTT TLS broker (headless)", "Managed cloud MQTT broker (secure TLS)", "Managed cloud MQTT broker (secure TLS)", "Dedicated private broker cluster"] },
          { label: "Protocol compatibility & security", values: ["Depends on your local / self-hosted broker", "MQTT v3.1.1 & v5.0, private namespace & token", "MQTT v3.1.1 & v5.0 (secure TLS)", "MQTT v3.1.1 & v5.0 (secure TLS)", "Dedicated TLS & tenant isolation"] },
          { label: "Historical log retention", values: ["— (no cloud retention)", "— (no cloud retention)", "90 days", "365 days", "Custom"] },
          { label: "Download historical CSV logs", values: ["—", "—", true, true, true] },
          { label: "Depletion forecast (silos & tanks)", values: ["—", "—", "—", true, true] }
        ]
      },
      {
        title: "Alerts, collaboration & support",
        rows: [
          { label: "24/7 background alarms & push", values: ["—", "—", "24/7 alarms & push alerts", "24/7 alarms + priority emergency alerts", "24/7 alarms + priority emergency alerts"] },
          { label: "Webhook integration", values: ["—", "External integration via MQTT", "—", "Webhook integration", "Webhook integration & custom requirements"] },
          { label: "Multi-user access & roles", values: ["1 local user", "Token authentication", "1 user", "Multi-user access & role permissions", "Isolated tenant management per client"] },
          { label: "B2B white-label (APK & domain)", values: ["—", "—", "—", "—", "Branded APK & web portal on your domain"] },
          { label: "Uptime SLA & technical support", values: ["Community", "99.9% uptime SLA", "Standard support", "Priority emergency alerts", "Custom SLA & direct priority engineering support"] }
        ]
      }
    ],
    coverageTitle: "Feature coverage summary",
    coverageRows: [
      { label: "Included features (out of 15)", values: ["9 / 15", "7 / 15", "12 / 15", "14 / 15", "15 / 15"] },
      { label: "Feature completeness", values: ["60.0%", "46.7%", "80.0%", "93.3%", "100.0%"] }
    ]
  },
  consultation: {
    eyebrow: "Technical Inquiry",
    title: "Not Sure Your Hardware Will Work with MQTify?",
    description:
      "Tell us which sensors, microcontrollers, or PLCs you use. Our engineering team will outline the cleanest, most efficient MQTT schema for your setup.",
    whatsappMessage:
      "Hi MQTify team, I would like to discuss technical compatibility for our IoT hardware with the MQTify dashboard.",
    cta: "Chat on WhatsApp",
    note: "Direct reply from our technical engineering team—no automated marketing bots."
  },
  footer: {
    tagline:
      "Cross-platform MQTT IoT dashboard app for phone, tablet, and desktop—real-time monitoring and remote field device control.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. All rights reserved."
  }
};