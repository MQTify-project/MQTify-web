---
layout: home

hero:
  name: "MQTify Docs"
  text: ""
  tagline: ""
  actions:
    - theme: brand
      text: Quick Start Guide
      link: /guide/getting-started
    - theme: alt
      text: Open CMS Studio
      link: /admin/
      target: _self

features:
  - title: 10Hz Live Telemetry
    details: Direct WebSockets streaming (port 8084) from EMQX to client gauges, bypassing application backend bottlenecks.
  - title: Multi-Tenant Bucket Isolation
    details: Strict per-tenant InfluxDB bucket partitioning scoped by authorization tokens and dynamic EMQX ACL checks.
  - title: Hardware & Edge Ready
    details: Production-tested C++ snippets, Modbus PLC bridge setups, and cellular reconnection resilience for ESP32 and gateways.
---