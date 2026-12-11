---
title: InfluxDB Multi-Tenant Storage
description: Partitioning patterns, retention lifecycle policies, and token-scoped security architecture.
---

# InfluxDB Multi-Tenant Storage

To protect tenant privacy, prevent accidental noisy-neighbor queries, and enforce customized data retention schedules, MQTify provisions dedicated InfluxDB buckets per organization.

---

## Multi-Bucket Isolation Model

Rather than segregating tenants solely via database tags inside a shared bucket, MQTify creates dedicated database buckets:

```text
InfluxDB Engine (Organization: mqtify)
├── Bucket: tenant_948f2a   (Retention: 90 Days)   ── [Scoped Token A]
├── Bucket: tenant_b81c03   (Retention: 365 Days)  ── [Scoped Token B]
└── Bucket: system_internal (Retention: 30 Days)   ── [Admin Token]
```

---

## Security & Scoped Token Enforcement

1. **Write Isolation:**
   * Incoming telemetry payloads entering EMQX are tagged with `tenant_id` from the topic path: `mqtify/{tenant_id}/...`.
   * The Telegraf bridge dynamically routes writes into bucket `tenant_{tenant_id}`.
2. **Read Isolation:**
   * Browser dashboards do not directly communicate with InfluxDB.
   * All historical query requests route through the Railway backend API.
   * Railway validates the user's Supabase JWT, resolves their authorized `tenant_id`, and executes the query using an InfluxDB token scoped strictly to that tenant's bucket.

---

## Historical Flux Query Example

The following query template is executed by the API proxy when generating multi-day telemetry trends:

```flux
from(bucket: "tenant_948f2a")
  |> range(start: -7d)
  |> filter(fn: (r) => r._measurement == "telemetry")
  |> filter(fn: (r) => r.device_id == "esp32_subang_01")
  |> filter(fn: (r) => r._field == "do_mg_l" or r._field == "water_temp_c")
  |> aggregateWindow(every: 1h, fn: mean, createEmpty: false)
  |> yield(name: "mean_hourly_metrics")
```