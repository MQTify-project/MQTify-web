---
title: System Architecture Overview
description: Detailed topology, data routing planes, and isolation mechanisms across Vercel, Railway, Supabase, and Cloud VPS.
---

# System Architecture Overview

MQTify implements a split-stack, multi-tenant IoT telemetry architecture designed for sub-second live metrics, zero-egress internal writes, and long-term time-series analytics.

---

## Architectural Planes Overview

The platform partitions responsibilities across four distinct layers to ensure that high-frequency telemetry does not strain administrative workflows or customer consoles:

```text
Field Devices (ESP32, PLC, Gateways)
          │
          │ Telemetry: MQTT / TLS (Ports 1883 / 8883)
          ▼
┌────────────────────────────────────────────────────────┐
│ CLOUD VPS (Private Docker Bridge Network)              │
│                                                        │
│   ┌────────────────────────────────────────────────┐   │
│   │ EMQX Message Broker                            │   │
│   └───────┬────────────────────────┬───────────────┘   │
│           │ Local Ingestion        │ Filtered Alerts   │
│           │ (<5ms bridge)          │ (DO < 4.0 mg/L)   │
│           ▼                        │                   │
│   ┌────────────────────────┐       │                   │
│   │ InfluxDB v2/v3 Engine  │       │                   │
│   │ (Per-Tenant Buckets)   │       │                   │
│   └───────▲────────────────┘       │                   │
└───────────┼────────────────────────┼───────────────────┘
            │                        │
            │ Token-Scoped Query     ▼
            │               ┌───────────────────┐
            └───────────────┤ RAILWAY BACKEND   ├──────► FCM Push Alerts
                            │ (Control Plane)   │        (Operator Phones)
                            └─────────┬─────────┘
                                      │ Auth & RLS
                                      ▼
                            ┌───────────────────┐
                            │ SUPABASE          │
                            │ (Postgres + Auth) │
                            └───────────────────┘
```

---

## Infrastructure Matrix

| Service | Host / Deployment | Role & Responsibilities |
| :--- | :--- | :--- |
| **Public Showcase** | Vercel Edge (`mqtify.io`) | Marketing website, conversion pages, and product showcase. |
| **Documentation** | Vercel Project (`docs.mqtify.io`) | VitePress developer docs, hardware pinouts, and Sveltia CMS. |
| **User Console** | Vercel Subdomain (`console.mqtify.io`) | Authenticated tenant dashboard, bucket configurations, and credentials. |
| **Control Plane** | Railway Container | REST APIs, alert webhook processor, and InfluxDB token-scoping worker. |
| **Metadata & Auth** | Supabase Managed | User identity, organization membership, device metadata, and PostgreSQL RLS. |
| **Core Ingestion Engine**| Cloud VPS (Private Docker) | High-throughput EMQX broker paired with local InfluxDB time-series storage. |

---

## Key Data Flow Paths

### 1. Ingestion Plane (Edge to Internal Storage)
* Field devices connect to EMQX over port `1883` (or `8883` with TLS).
* Devices authenticate using credentials scoped to their organization (`tenant_id`).
* EMQX ACL rules enforce that devices can only write to their assigned namespace: `mqtify/{tenant_id}/{device_id}/telemetry`.
* An internal broker bridge (Telegraf or EMQX Rule Engine) extracts the tenant prefix from the topic and writes directly to that tenant's dedicated InfluxDB bucket via the VPS internal Docker bridge network (`<5ms` latency, zero external internet egress).

### 2. Real-Time Consumer Plane (Sub-50ms Dashboards)
* Web and mobile monitoring clients connect directly to EMQX over WebSockets (`wss://`, port `8084`).
* Clients subscribe strictly to their own tenant topic: `mqtify/{tenant_id}/#`.
* High-frequency telemetry (up to $10\text{ Hz}$) renders directly to client gauges without placing read load on the Railway API or Supabase database.

### 3. Anomaly & Alert Plane
* Rule criteria are evaluated locally within EMQX.
* When a metric breaches a critical boundary (e.g., Dissolved Oxygen $< 4.0\text{ mg/L}$), EMQX triggers an internal webhook to the Railway backend.
* Railway resolves active operator notification tokens and pushes high-priority push alerts to field operators via Firebase Cloud Messaging (FCM).

### 4. Historical Analytics Plane
* When users inspect multi-day or monthly trends in the console, the frontend dispatches a request to the Railway API with the user's Supabase JWT.
* Railway validates the session and verifies the tenant's permissions against Supabase PostgreSQL RLS.
* Railway executes a downsampled Flux query against InfluxDB using the tenant's specific read-only token:

```flux
from(bucket: "tenant_948f2a")
  |> range(start: -30d)
  |> filter(fn: (r) => r._measurement == "telemetry")
  |> aggregateWindow(every: 1h, fn: mean, createEmpty: false)
  |> yield(name: "aggregated_30d_series")
```

---

## Multi-Tenant Security & Isolation Guarantees

1. **Storage Isolation:** Every customer organization receives an independent InfluxDB bucket (`tenant_{id}`). Cross-tenant data leakage is prevented at the database engine level.
2. **Access Scoping:** Historical queries run with tokens restricted exclusively to the tenant's bucket; querying another organization's bucket results in a `403 Forbidden` error.
3. **Network Boundary:** The InfluxDB port (`8086`) is closed to the public internet and accessible only from the internal Docker bridge on the VPS or via an encrypted WireGuard tunnel to Railway.