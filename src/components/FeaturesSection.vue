<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t, locale } = useLocale();

const activeLang = ref('cpp');
const copied = ref(false);

const snippets = {
  cpp: `#include <WiFi.h>
#include <PubSubClient.h>

const char* topic = "mqtify/v1/subang-pond-02/telemetry";

void loop() {
  // Read optical DO probe via ADC or RS485
  float do_val = readOpticalProbe();

  char payload[128];
  snprintf(payload, sizeof(payload), "{\\"do\\":%.2f,\\"temp\\":%.1f}", do_val, readWaterTemp());

  client.publish(topic, payload);
  delay(1000); // MQTify handles 10Hz streams effortlessly
}`,
  python: `import json, time
import paho.mqtt.client as mqtt

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.tls_set()
client.connect("broker.mqtify.io", 8883)

while True:
    payload = json.dumps({"do": 4.18, "temp": 29.4})
    client.publish("mqtify/v1/subang-pond-02/telemetry", payload, qos=1)
    time.sleep(1.0)`
};

const copySnippet = async () => {
  try {
    await navigator.clipboard.writeText(snippets[activeLang.value]);
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 1800);
  } catch {
    // Clipboard API unavailable
  }
};
</script>

<template>
  <section
    id="features"
    class="py-12 lg:py-24 px-gutter-mobile lg:px-margin bg-surface-container-lowest"
  >
    <div class="max-w-7xl mx-auto space-y-12 lg:space-y-space-xl">
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-2">
        <span class="font-label-md text-label-md uppercase text-primary font-semibold">
          {{ t.features.eyebrow }}
        </span>
        <h2 class="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          {{ t.features.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ t.features.subtitle }}
        </p>
      </div>

      <!-- Top Grid: 3 Core Advantage Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-space-md lg:gap-space-lg">
        <article
          v-for="card in t.features.coreCards"
          :key="card.id"
          class="rounded-xl bg-surface-container-low p-space-md sm:p-space-lg border border-outline-variant/30 shadow-sm flex flex-col gap-space-sm"
        >
          <div
            class="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant/30 text-on-surface flex items-center justify-center"
          >
            <span class="material-symbols-outlined text-[20px]">{{ card.icon }}</span>
          </div>
          <h3 class="font-headline-sm text-lg sm:text-headline-sm text-on-surface pt-1 font-semibold">
            {{ card.title }}
          </h3>
          <p class="font-body-sm text-sm sm:text-body-sm text-on-surface-variant leading-relaxed">
            {{ card.description }}
          </p>
        </article>
      </div>

      <!-- Copy-Paste Firmware Quickstart -->
      <div class="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
          <div class="flex items-center gap-3">
            <span class="font-mono text-xs font-semibold text-slate-200">
              {{ locale === 'id' ? 'Quickstart Firmware' : 'Firmware Quickstart' }}
            </span>
            <div class="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
              <button
                type="button"
                @click="activeLang = 'cpp'"
                :class="[
                  'font-mono text-[11px] px-2.5 py-1 rounded-md transition-colors',
                  activeLang === 'cpp' ? 'bg-slate-800 text-slate-100 font-semibold' : 'text-slate-400 hover:text-slate-200'
                ]"
              >
                ESP32 / C++
              </button>
              <button
                type="button"
                @click="activeLang = 'python'"
                :class="[
                  'font-mono text-[11px] px-2.5 py-1 rounded-md transition-colors',
                  activeLang === 'python' ? 'bg-slate-800 text-slate-100 font-semibold' : 'text-slate-400 hover:text-slate-200'
                ]"
              >
                Python
              </button>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <span class="hidden sm:inline font-mono text-xs text-slate-400">
              1883 / 8883 TLS · QoS 1 · ~48 B
            </span>
            <button
              type="button"
              @click="copySnippet"
              class="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <span class="material-symbols-outlined text-[14px]">{{ copied ? 'check' : 'content_copy' }}</span>
              <span>{{ copied ? (locale === 'id' ? 'Disalin' : 'Copied') : (locale === 'id' ? 'Salin' : 'Copy') }}</span>
            </button>
          </div>
        </div>

        <pre class="p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200"><code>{{ snippets[activeLang] }}</code></pre>
      </div>

      <!-- Middle Comparison: Local App Mode vs. MQTify Cloud -->
      <div class="rounded-xl bg-surface-container-low border border-outline-variant/30 p-4 sm:p-space-lg lg:p-space-xl space-y-4">
        <div class="max-w-2xl space-y-1">
          <h3 class="font-headline-md text-lg sm:text-headline-md text-on-surface font-bold">
            {{ t.features.comparison.title }}
          </h3>
          <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant">
            {{ t.features.comparison.subtitle }}
          </p>
        </div>

        <!-- Mobile Card View: Exclusively visible on small screens -->
        <div class="block lg:hidden space-y-3 pt-2">
          <div
            v-for="row in t.features.comparison.rows"
            :key="row.feature"
            class="bg-surface-container-lowest rounded-xl p-3.5 border border-outline-variant/30 space-y-2 shadow-sm"
          >
            <span class="font-label-md text-xs uppercase tracking-wider text-primary font-bold block border-b border-outline-variant/20 pb-1">
              {{ row.feature }}
            </span>
            <div class="grid grid-cols-2 gap-2 text-xs pt-1">
              <div class="p-2 rounded-lg bg-surface-container-low/70">
                <span class="block text-[10px] uppercase font-semibold text-on-surface-variant mb-0.5">
                  {{ t.features.comparison.columns.local }}
                </span>
                <p class="text-on-surface-variant leading-snug break-words">{{ row.local }}</p>
              </div>
              <div class="p-2 rounded-lg bg-surface-container-low border border-outline-variant/30">
                <span class="block text-[10px] uppercase font-mono font-bold text-emerald-400 mb-0.5">
                  {{ t.features.comparison.columns.cloud }}
                </span>
                <p class="text-on-surface font-semibold leading-snug break-words">{{ row.cloud }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop Table: Exclusively visible on desktop (lg:block) -->
        <div class="hidden lg:block w-full rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-outline-variant/30 bg-surface-container-low/50">
                <th class="py-3 px-4 font-label-md text-sm uppercase text-on-surface-variant font-bold">
                  {{ t.features.comparison.columns.feature }}
                </th>
                <th class="py-3 px-4 font-label-md text-sm uppercase text-on-surface-variant font-bold">
                  {{ t.features.comparison.columns.local }}
                </th>
                <th class="py-3 px-4 font-label-md text-sm uppercase text-primary font-bold">
                  {{ t.features.comparison.columns.cloud }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-outline-variant/20">
              <tr
                v-for="row in t.features.comparison.rows"
                :key="row.feature"
                class="hover:bg-surface-container/40 transition-colors"
              >
                <td class="py-3.5 px-4 font-body-sm text-sm font-semibold text-on-surface">
                  {{ row.feature }}
                </td>
                <td class="py-3.5 px-4 font-body-sm text-sm text-on-surface-variant">
                  {{ row.local }}
                </td>
                <td class="py-3.5 px-4 font-body-sm text-sm font-semibold text-primary">
                  {{ row.cloud }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Bottom: 4 Cloud Capability Pillars -->
      <div class="space-y-4 pt-2">
        <div class="max-w-2xl space-y-1">
          <h3 class="font-headline-md text-xl sm:text-headline-md text-on-surface font-bold">
            {{ t.features.cloudPillars.title }}
          </h3>
          <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant">
            {{ t.features.cloudPillars.subtitle }}
          </p>
        </div>

        <!-- 2x2 Grid on Mobile/Tablet, 4-Column Row on Desktop -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <article
            v-for="pillar in t.features.cloudPillars.items"
            :key="pillar.id"
            class="rounded-xl bg-surface-container-low p-4 sm:p-5 border border-outline-variant/30 flex flex-col justify-between transition-colors"
          >
            <div>
              <div class="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/30 text-on-surface flex items-center justify-center mb-3">
                <span class="material-symbols-outlined text-[20px]">{{ pillar.icon }}</span>
              </div>
              <h4 class="font-headline-sm text-base text-on-surface font-bold">
                {{ pillar.title }}
              </h4>
              <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant mt-1.5 leading-relaxed break-words">
                {{ pillar.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
