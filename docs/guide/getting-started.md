---
title: Introduction & Getting Started
description: Overview of the MQTify IoT telemetry platform, architectural planes, and initial setup.
---

# Getting Started with MQTify

Welcome to the **MQTify** documentation. MQTify is an industrial, multi-tenant telemetry platform designed for system integrators, agritech managers, and IoT automation engineers who require sub-second live metrics alongside long-term time-series analytics.

---

## Core Capabilities

* **10Hz Sub-50ms Live Gauges:** Direct WebSockets streaming (`wss://`, port 8084) from the EMQX broker to client applications, completely bypassing application API bottlenecking.
* **Isolated Multi-Tenant Storage:** InfluxDB buckets partitioned per organization, guarded by scoped read-only authorization tokens.
* **Zero-Egress Edge Ingest:** Line protocol writes occur directly inside the private Docker bridge network on the VPS, ensuring rapid `<5ms` data pipeline execution.
* **Anomaly Dispatch:** Real-time broker rule evaluation dispatches critical alarms (e.g., Dissolved Oxygen falling below $4.0\text{ mg/L}$) via webhooks to Railway and FCM push alerts.

---

## Architectural Planes

```text
Field Devices (ESP32 / Modbus PLC)
          │  MQTT / TLS (Ports 1883 / 8883)
          ▼
   EMQX Message Broker (VPS)
    ├── Ingestion Bridge  ──► InfluxDB Multi-Bucket (Port 8086)
    ├── WSS Stream (8084) ──► Live Web & Mobile Apps (10Hz Gauges)
    └── Filtered Alarms   ──► Railway Backend ──► Mobile Push (FCM)
```

---

## Next Steps

1. Configure your first hardware edge node with our [ESP32 Hardware Quickstart](/guide/esp32-quickstart).
2. Familiarize your team with the [MQTT Topic Conventions](/reference/mqtt-topics).
3. Review how time-series data is preserved in [InfluxDB Storage Architecture](/reference/influxdb-storage).