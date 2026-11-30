export default {
  nav: {
    features: "Features",
    useCases: "Use Cases",
    scenarios: "Scenarios",
    pricing: "Pricing",
    cta: "Technical Chat"
  },
  hero: {
    badge: "MQTT-Based IoT Dashboard",
    headline: "Monitor & Control Your IoT Devices in 30 Seconds",
    subheadline:
      "Connect your local MQTT broker or MQTify Cloud to visualize real-time sensor telemetry, trigger automations, and manage device fleets without building a dashboard from scratch.",
    ctaPrimary: "Start Free",
    ctaSecondary: "Technical Chat",
    hardwareLabel: "Hardware Ecosystem",
    hardwareBadges: ["ESP32", "Arduino", "Modbus", "PLC", "Raspberry Pi"],
    preview: {
      badge: "30-Second Preview",
      title: "Production Node · Plant A",
      liveStatus: "LIVE · 10Hz",
      bufferLabel: "Ring Buffer",
      bufferValue: "98% Optimal",
      brokerStatus: "Broker Connected",
      metrics: [
        { label: "Chiller Temp", value: "-4.2°C", trend: "Stable" },
        { label: "Dissolved O2", value: "6.8 mg/L", trend: "+0.3" },
        { label: "Panel Load", value: "14.2 A", trend: "Normal" }
      ],
      actuatorLabel: "Main Pump Valve",
      actuatorState: "ACTIVE"
    }
  },
  features: {
    eyebrow: "Core Features",
    title: "Built for Fast Deployment & Field Reliability",
    subtitle:
      "Go from local bench prototypes to production operations with a lightweight, flexible MQTT architecture.",
    coreCards: [
      {
        id: "alarms",
        icon: "notifications_active",
        title: "24/7 In-App Alarms",
        description:
          "Automatically detect temperature, voltage, or offline device anomalies with instant in-app alerts whenever thresholds break."
      },
      {
        id: "slide-confirm",
        icon: "swipe_right",
        title: "Actuator Slide-to-Confirm",
        description:
          "Prevent accidental taps when switching industrial pumps, valves, or relays using a two-step slide-to-confirm control."
      },
      {
        id: "stream",
        icon: "speed",
        title: "10Hz Data Stream",
        description:
          "Visualize high-frequency sensor telemetry at up to 10 updates per second smoothly without overwhelming your hardware."
      }
    ],
    comparison: {
      title: "Local App Mode vs. MQTify Cloud",
      subtitle:
        "Choose the deployment mode that best fits your development stage and infrastructure requirements.",
      columns: {
        feature: "Capability",
        local: "Local App Mode",
        cloud: "MQTify Cloud"
      },
      rows: [
        {
          feature: "MQTT Broker",
          local: "Self-hosted broker (LAN / VPS)",
          cloud: "Managed Cloud Broker (TLS)"
        },
        {
          feature: "Remote Access",
          local: "Local network / VPN",
          cloud: "Anywhere over the internet"
        },
        {
          feature: "Data Retention",
          local: "Real-time only (no cloud storage)",
          cloud: "Up to 365 days time-series"
        },
        {
          feature: "Alerts & Notifications",
          local: "Local in-app alarms",
          cloud: "Push, Webhook & WhatsApp alerts"
        },
        {
          feature: "Team Collaboration",
          local: "Single device setup",
          cloud: "Multi-user & role-based access"
        }
      ]
    },
    cloudPillars: {
      title: "4 Pillars of MQTify Cloud",
      subtitle:
        "Managed infrastructure so your team can stay focused on hardware and business logic.",
      items: [
        {
          id: "managed-broker",
          icon: "cloud_done",
          title: "Managed Broker",
          description:
            "TLS/SSL-encrypted MQTT broker with per-device token authentication and managed uptime."
        },
        {
          id: "historical-analytics",
          icon: "timeline",
          title: "Historical Analytics",
          description:
            "Automatically record time-series data, compare daily to yearly trends, and export to CSV anytime."
        },
        {
          id: "depletion-forecast",
          icon: "query_stats",
          title: "Depletion Forecast",
          description:
            "Project fuel, feed, or tank consumption rates so you can replenish before stock runs out."
        },
        {
          id: "actionable-insights",
          icon: "insights",
          title: "Actionable Insights",
          description:
            "Turn thousands of raw data points into clear operational recommendations and preventive maintenance."
        }
      ]
    }
  },
useCases: {
    eyebrow: "Built for Different Needs",
    title: "One App That Scales With Your Project",
    subtitle: "From testing a single microcontroller on a lab bench to monitoring dozens of active client sites across commercial operations.",
    items: [
      {
        badge: "B2B, Panel Makers & System Integrators",
        title: "Deliver a Monitoring App Under Your Own Brand Without Hiring a Mobile Dev Team",
        description: "When you build control panels or integrate factory automation, clients often ask for mobile monitoring access. With MQTify's white-label option, you can hand over a branded app without building and maintaining backend servers from scratch.",
        features: [
          "<strong>Your Brand and Domain:</strong> Custom-branded mobile APK and web portal using your company logo and domain (<code class='font-mono text-xs bg-surface-container px-1.5 py-0.5 rounded'>iot.yourcompany.com</code>).",
          "<strong>Multi-Client Isolation:</strong> Each factory or client project is provisioned in an isolated workspace backed by a private EMQX broker instance so client data never mixes.",
          "<strong>Operational Safety & Custom Widgets:</strong> Includes <em>slide-to-confirm</em> controls, PIN lockouts, up to 365 days of historical retention, and a custom widget development SLA."
        ]
      },
      {
        badge: "Agriculture, Aquaculture & Small Factory Lines",
        title: "Track Water Levels, Soil Moisture, and Silo Stock Without Constant Manual Rounds",
        description: "Changes in water levels, soil moisture, or feed tank stock can happen outside working hours. With field-specific widgets and direct in-app alarm notifications, you can spot anomalies earlier and act remotely.",
        features: [
          "<strong>Direct In-App Alarm Notifications:</strong> Push alerts reach operators' phones automatically as soon as sensor readings drift outside set thresholds, even when the app is closed.",
          "<strong>Field Widgets & Depletion Forecast:</strong> Built-in components for water radar, soil depth moisture profiles, silo fill monitors, and <em>depletion forecasts</em> to estimate remaining feed or tank runway.",
          "<strong>History, Reports & Remote Control:</strong> Review daily trends, receive automated CSV/PDF reports, and toggle pumps or aerators directly from the same dashboard."
        ]
      },
      {
        badge: "Students, Research Labs & Hardware Makers",
        title: "Focus on Perfecting Your Hardware and Sensors, Not Coding a UI from Scratch",
        description: "When working on a thesis project, university lab research, or a new hardware prototype, building a custom Android and web interface takes up valuable time. MQTify connects straight to your own MQTT broker or our managed cloud broker.",
        features: [
          "<strong>Bring Your Own Broker (BYOB):</strong> Start for free using your own self-hosted or public MQTT broker during early prototyping and bench testing.",
          "<strong>Managed Broker & Cloud Sync Options:</strong> Choose <em>Broker Only</em> if you just need a secure TLS MQTT pipe with REST API tokens, or <em>Maker / Pro</em> for 7-day cloud retention and cross-device sync.",
          "<strong>Clean Interface for Demos:</strong> Structured widget layouts with smooth 10Hz updates help you present your device clearly during thesis defenses, competitions, or field trials."
        ]
      }
    ]
  },
  scenarios: {
    eyebrow: "Real-World Scenarios",
    title: "How MQTify Fits Into Three Practical Workflows",
    subtitle: "An overview of how field hardware connects through MQTT to a mobile monitoring screen across different use cases.",
    situationLabel: "Field Situation",
    solutionLabel: "Workflow with MQTify",
    benefitLabel: "Key Benefit",
    items: [
      {
        id: "b2b",
        tag: "B2B & Integrators",
        icon: "precision_manufacturing",
        title: "Panel Makers & PLC Integrators",
        situation: "Factory clients request mobile access to monitor their equipment, while your team focuses on panel fabrication and PLC installation without an in-house mobile app.",
        solution: "A Modbus/PLC gateway publishes data to a private MQTT broker. Clients monitor panel and machine status through your branded app, protected by <em>slide-to-confirm</em> controls.",
        benefit: "Deliver a polished monitoring app to clients without building a backend and Android client from zero."
      },
      {
        id: "agri",
        tag: "Agri & Aquaculture",
        icon: "water_drop",
        title: "Shrimp Ponds & Greenhouses",
        situation: "Water level, soil moisture, or feed silo sensors are already installed, yet operators still check manually because alerts stop whenever the phone app is closed.",
        solution: "Sensor streams are evaluated continuously on the server. When readings cross thresholds, MQTify pushes an alarm straight to the app and tracks projected feed silo runway.",
        benefit: "Operators catch water condition shifts or low tank levels earlier without watching their screens all day."
      },
      {
        id: "makers",
        tag: "Labs & Prototypes",
        icon: "memory",
        title: "Thesis Projects & Hardware Startups",
        situation: "Hardware development slows down when too much time goes into building custom dashboard apps and maintaining brokers just to plot readings and test switches.",
        solution: "Connect ESP32 or Arduino to an MQTT broker (BYOB or MQTify's managed broker), arrange dashboard widgets directly in the app, and upgrade to Cloud when you need backups and history.",
        benefit: "Keep your focus on sensor calibration and hardware reliability while your monitoring interface is already ready."
      }
    ]
  },
  pricing: {
    eyebrow: "Plans & Pricing",
    title: "Start Free, Upgrade as Your Fleet Grows",
    subtitle:
      "Transparent pricing with no hidden fees. Use Local Mode free or choose a Cloud plan built for your scale.",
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
        description:
          "For makers, researchers, and early commercial deployments needing reliable remote access.",
        monthlyPrice: "$6",
        yearlyPrice: "$60",
        limits: {
          devices: "Up to 15 devices",
          retention: "90-day data retention"
        },
        features: [
          "Managed MQTT Cloud Broker (TLS)",
          "24/7 in-app alarms & push alerts",
          "Slide-to-confirm actuators & 10Hz stream",
          "Historical CSV data export"
        ],
        cta: "Choose Maker / Pro"
      },
      {
        id: "business-core",
        name: "Business Core",
        badge: "Popular",
        highlighted: true,
        contactOnly: false,
        description:
          "For farms, factories, and operations teams relying on analytics and team collaboration.",
        monthlyPrice: "$19",
        yearlyPrice: "$190",
        limits: {
          devices: "Up to 75 devices",
          retention: "365-day data retention"
        },
        features: [
          "Everything in Maker / Pro",
          "Depletion Forecast & Actionable Insights",
          "Multi-user team access & role permissions",
          "Webhooks & WhatsApp alerts"
        ],
        cta: "Choose Business Core"
      },
      {
        id: "b2b-whitelabel",
        name: "B2B White-Label",
        badge: "",
        highlighted: false,
        contactOnly: true,
        description:
          "For system integrators and IoT solution providers delivering under their own domain and brand.",
        monthlyPrice: "Custom",
        yearlyPrice: "Custom",
        limits: {
          devices: "Unlimited devices",
          retention: "Custom retention & SLA"
        },
        features: [
          "Custom domain & white-label branding",
          "Per-client tenant isolation",
          "Dedicated broker cluster & API",
          "Priority engineering support"
        ],
        cta: "Contact Us"
      }
    ],
    row2: [
      {
        id: "free-community",
        name: "Free / Community",
        description:
          "Use Local App Mode free forever with your own MQTT broker on LAN or VPS.",
        price: "Free",
        limits: "Up to 3 devices · No cloud retention",
        features: [
          "Local broker connection without internet",
          "Core widgets & live topic inspection"
        ],
        cta: "Start Free"
      },
      {
        id: "broker-only",
        name: "Standalone Broker Only",
        description:
          "Need a managed TLS MQTT broker without the dashboard UI for your own external integrations.",
        monthlyPrice: "$3",
        yearlyPrice: "$30",
        limits: "Up to 50 connections · 99.9% uptime",
        features: [
          "Dedicated namespace & token auth",
          "MQTT v3.1.1 & v5.0 compatible"
        ],
        cta: "Choose Broker Only"
      }
    ]
  },
  consultation: {
    eyebrow: "IoT Architecture Consultation",
    title: "Need a Technical Chat About Your IoT Project?",
    description:
      "Share your sensors, microcontrollers, protocols, or target device count. Our engineering team will help you design the cleanest MQTT integration.",
    whatsappMessage:
      "Hi MQTify team, I'd like to have a technical chat about integrating an IoT dashboard for our project.",
    cta: "Chat on WhatsApp",
    note: "Direct response from our engineering team — no scripted sales pitch."
  },
  footer: {
    tagline:
      "MQTT-based IoT dashboard platform for real-time monitoring and remote device control.",
    copyrightPrefix: "©",
    copyrightSuffix: "MQTify. All rights reserved."
  }
};
