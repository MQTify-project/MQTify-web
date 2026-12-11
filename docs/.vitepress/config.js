import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'MQTify Docs',
  description: 'High-Frequency IoT Telemetry & Analytics Platform',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Architecture', link: '/guide/architecture-overview' },
      { text: 'MQTT Specs', link: '/reference/mqtt-topics' },
      { text: 'CMS Studio', link: '/admin/', target: '_self' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Introduction', link: '/guide/getting-started' },
          { text: 'System Architecture', link: '/guide/architecture-overview' },
          { text: 'ESP32 Quickstart', link: '/guide/esp32-quickstart' }
        ]
      },
      {
        text: 'API & Telemetry Reference',
        collapsed: false,
        items: [
          { text: 'MQTT Topics', link: '/reference/mqtt-topics' },
          { text: 'InfluxDB Storage', link: '/reference/influxdb-storage' }
        ]
      }
    ]
  }
})