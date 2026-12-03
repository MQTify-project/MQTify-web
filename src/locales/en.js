export default {
  nav: {
    features: "Features",
    useCases: "Use Cases",
    scenarios: "Case Studies",
    pricing: "Pricing",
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
  features: {
    eyebrow: "Field-Tested Features",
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
        feature: "Requirement",
        local: "Local Client Mode (BYOB)",
        cloud: "MQTify Cloud Service"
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
  useCases: {
    eyebrow: "Field Applications",
    title: "One Platform That Scales With Your Fleet",
    subtitle: "From building single prototype devices to managing dozens of active client factory sites.",
    items: [
      {
        badge: "B2B, Integrators & Panel Builders",
        title: "Deliver Branded Monitoring Portals Without Hiring a Mobile Dev Team",
        description: "When integrating factory automation or assembling control panels, clients demand mobile access. With MQTify white-labeling, deliver an app under your company brand without building backend servers from scratch.",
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
        badge: "Agriculture & Aquaculture",
        title: "Monitor Water Quality & Tank Levels Without Constant Manual Rounds",
        description: "Pond water parameters or silo levels can drop without warning in the middle of the night. With specialized field widgets and automated alerts, spot issues early and take corrective action remotely.",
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
        badge: "Students, Labs & Hardware Makers",
        title: "Focus on Perfecting Hardware & Sensors—Let MQTify Handle the UI",
        description: "Engineering research slows down when weeks are wasted building throwaway Android apps and WebSocket backends. Connect your microcontrollers to MQTify for immediate visual telemetry.",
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
  scenarios: {
    eyebrow: "Case Studies",
    title: "How MQTify Works in Real Field Workflows",
    subtitle: "A straightforward path from sensor hardware to a clean monitoring screen on your phone.",
    situationLabel: "Field Challenge",
    solutionLabel: "Workflow with MQTify",
    benefitLabel: "Direct Benefit",
    items: [
      {
        id: "b2b",
        tag: "Integrator & Panel",
        icon: "precision_manufacturing",
        title: "Panel Builders & PLC Integrators",
        situation: "Factory clients request phone monitoring for power meters and breakers, but your team specializes in electrical and PLC hardware rather than app development.",
        solution: "Install a Modbus-to-MQTT gateway inside the panel. Clients monitor machines via a branded app equipped with slide-to-confirm protection.",
        benefit: "Deliver a polished digital interface to clients without hiring software developers."
      },
      {
        id: "agri",
        tag: "Aquaculture & Farm",
        icon: "water_drop",
        title: "Shrimp Ponds & Greenhouses",
        situation: "Sensors are installed in the ponds, but operators still perform manual night checks because standard apps do not fire alarms when phones are locked.",
        solution: "The cloud server monitors streams 24/7. When dissolved oxygen drops, operators' phones ring with loud alarms while estimating silo feed runway.",
        benefit: "Prevent harvest losses from sudden oxygen drops without needing around-the-clock screen monitoring."
      },
      {
        id: "makers",
        tag: "Research & Prototyping",
        icon: "memory",
        title: "Thesis Projects & IoT Startups",
        situation: "Valuable development weeks are lost designing mobile UIs and configuring servers instead of tuning sensor accuracy and firmware.",
        solution: "Stream JSON from an ESP32 to MQTT, arrange widgets in the MQTify app within minutes, and demonstrate devices reliably.",
        benefit: "Deliver smooth project presentations and defenses with professional dashboards and zero server maintenance."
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