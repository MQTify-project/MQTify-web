---
title: MQTT Topic Conventions
description: Canonical topic hierarchies, dynamic parsing rules, and quality-of-service standards.
---

# MQTT Topic Conventions

MQTify standardizes hierarchical MQTT namespaces to enforce multi-tenant authorization, clean ACL evaluation, and deterministic routing into per-tenant InfluxDB buckets.

---

## Canonical Hierarchy

```text
mqtify/{tenant_id}/{device_id}/{stream_type}
```

### Parameter Definitions

| Parameter | Type | Required | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `tenant_id` | String | Yes | Organization or project namespace | `tenant_subang_farm` |
| `device_id` | String | Yes | Hardware identifier (MAC, serial, or alias) | `esp32_pond_01` |
| `stream_type` | Enum | Yes | Functional telemetry categorization | `telemetry`, `status`, `events` |

---

## Stream Types

### 1. High-Frequency Telemetry (`/telemetry`)
Emitted periodically by sensors. Parsed directly by the ingest bridge and routed to InfluxDB.

* **Recommended QoS:** `0` (At most once) for high-frequency samples ($1\text{ Hz}$ to $10\text{ Hz}$), or `1` for battery-powered periodic check-ins.
* **Payload Structure:**
```json
{
  "ts": 1733668800000,
  "metrics": {
    "do_mg_l": 5.12,
    "water_temp_c": 29.1,
    "ph_val": 7.42,
    "turbidity_ntu": 12.4
  },
  "rssi": -68,
  "v_bat": 4.12
}
```

### 2. Device Lifecycle & LWT (`/status`)
Used by client hardware for Last Will and Testament (LWT) signaling.

* **Recommended QoS:** `1` (Retained: `true`).
* **Payload Structure:**
```json
{
  "state": "online",
  "firmware": "v2.1.0-prod",
  "ip": "192.168.1.144"
}
```

### 3. Actuator & Command Channels (`/commands`)
Downlink instructions dispatched from the console or automated rules to the edge unit.

* **Recommended QoS:** `1` (At least once).
```json
{
  "action": "set_aerator_speed",
  "rpm": 1200,
  "override_safety": false
}
```