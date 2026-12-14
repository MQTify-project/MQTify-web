---
title: ESP32 Hardware Quickstart
description: Configure an ESP32 microcontroller to publish real-time telemetry to MQTify.
---

# ESP32 Hardware Quickstart

This tutorial covers connecting an ESP32 node to the MQTify EMQX message broker using standard C++ and the `PubSubClient` library.

---

## Prerequisites

* **Hardware:** ESP32 Development Board (ESP-WROOM-32 or similar).
* **Environment:** Arduino IDE or PlatformIO.
* **Libraries:** `PubSubClient` by Nick O'Leary, `ArduinoJson` (optional, for nested payloads).
* **Tenant Credentials:**
  * **Broker Address:** `broker.mqtify.io` (or your dedicated VPS IPv4)
  * **Port:** `1883` (Standard) or `8883` (TLS)
  * **Tenant Identifier:** `tenant_alpha`
  * **Device ID:** `esp32_subang_01`

---

## Firmware Implementation

```cpp
#include <WiFi.h>
#include <PubSubClient.h>

// Wi-Fi Access Point Credentials
const char* WIFI_SSID     = "YOUR_WIFI_SSID";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";

// MQTify Infrastructure Configuration
const char* MQTT_BROKER   = "broker.mqtify.io";
const int   MQTT_PORT     = 1883;
const char* MQTT_USER     = "tenant_alpha";
const char* MQTT_TOKEN    = "YOUR_SCOPED_DEVICE_TOKEN";
const char* DEVICE_ID     = "esp32_subang_01";

// Standard MQTify Topic Pattern
const char* TOPIC_TELEMETRY = "mqtify/tenant_alpha/esp32_subang_01/telemetry";

WiFiClient espClient;
PubSubClient client(espClient);

void connectToWiFi() {
  Serial.print("Connecting to Wi-Fi");
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n[Wi-Fi] Connected! IP Address: " + WiFi.localIP().toString());
}

void connectToBroker() {
  while (!client.connected()) {
    Serial.print("[MQTT] Connecting to MQTify Broker...");
    if (client.connect(DEVICE_ID, MQTT_USER, MQTT_TOKEN)) {
      Serial.println(" Connected successfully.");
    } else {
      Serial.print(" Failed! rc=");
      Serial.print(client.state());
      Serial.println(" Retrying in 5 seconds...");
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  connectToWiFi();
  client.setServer(MQTT_BROKER, MQTT_PORT);
}

void loop() {
  if (!client.connected()) {
    connectToBroker();
  }
  client.loop();

  // Transmit telemetry periodically (every 2000 ms)
  static unsigned long lastTransmission = 0;
  if (millis() - lastTransmission > 2000) {
    lastTransmission = millis();

    // Construct telemetry payload
    String payload = "{";
    payload += "\"ts\":" + String(millis()) + ",";
    payload += "\"metrics\":{";
    payload += "\"water_temp_c\":28.45,";
    payload += "\"do_mg_l\":5.12,";
    payload += "\"ph_val\":7.35";
    payload += "},";
    payload += "\"rssi\":" + String(WiFi.RSSI()) + ",";
    payload += "\"v_bat\":4.12";
    payload += "}";

    boolean published = client.publish(TOPIC_TELEMETRY, payload.c_str());
    if (published) {
      Serial.println("[MQTT] Telemetry emitted -> " + payload);
    } else {
      Serial.println("[MQTT] Emission failed.");
    }
  }
}
```

---

## Verifying Ingestion

1. Flash the firmware to your ESP32 board and open the Serial Monitor at `115200` baud.
2. Confirm the successful connection notice `[MQTT] Connected successfully`.
3. Open the **MQTify User Console** to verify packet counts and inspect live WebSocket gauge response.