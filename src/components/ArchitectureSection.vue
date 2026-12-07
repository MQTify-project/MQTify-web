<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useLocale } from "../composables/useLocale";
import { useTheme } from "../composables/useTheme";
import logoLight from "../assets/logo_light_mode.webp";
import logoDark from "../assets/logo_dark_mode.png";

const { t } = useLocale();
const { isDark } = useTheme();

const activeInsightTab = ref("ingest");

// 1. INGEST: Cycling live MQTT JSON payloads (authentic pond/aerator telemetry)
const ingestFrames = [
  {
    ts: 1733384291000,
    dev_id: "esp32-pond-subang-04",
    do_mg_l: 4.18,
    water_temp_c: 29.4,
    ph_val: 7.82,
    aerator_kincir_1: 1,
    rssi: -68,
    v_bat: 4.12,
  },
  {
    ts: 1733384292000,
    dev_id: "esp32-pond-subang-04",
    do_mg_l: 4.21,
    water_temp_c: 29.4,
    ph_val: 7.83,
    aerator_kincir_1: 1,
    rssi: -67,
    v_bat: 4.12,
  },
  {
    ts: 1733384293000,
    dev_id: "esp32-pond-subang-04",
    do_mg_l: 4.15,
    water_temp_c: 29.5,
    ph_val: 7.81,
    aerator_kincir_1: 1,
    rssi: -69,
    v_bat: 4.11,
  },
  {
    ts: 1733384294000,
    dev_id: "esp32-pond-subang-04",
    do_mg_l: 4.19,
    water_temp_c: 29.4,
    ph_val: 7.82,
    aerator_kincir_1: 1,
    rssi: -68,
    v_bat: 4.12,
  },
];
const ingestIndex = ref(0);
const ingestPulse = ref(false);
const currentIngest = computed(() => ingestFrames[ingestIndex.value]);

// 2. ALERT: Animated bar chart frames (DO levels dropping below 4.0 mg/L threshold)
const alertFrames = [
  [
    { time: "02:10", value: "5.2", height: "78%", critical: false },
    { time: "02:11", value: "4.9", height: "70%", critical: false },
    { time: "02:12", value: "4.6", height: "62%", critical: false },
    { time: "02:13", value: "4.3", height: "54%", critical: false },
    { time: "02:14", value: "4.1", height: "46%", critical: false },
    { time: "02:15", value: "3.6", height: "32%", critical: true },
  ],
  [
    { time: "02:10", value: "5.1", height: "76%", critical: false },
    { time: "02:11", value: "4.8", height: "68%", critical: false },
    { time: "02:12", value: "4.5", height: "60%", critical: false },
    { time: "02:13", value: "4.2", height: "50%", critical: false },
    { time: "02:14", value: "4.0", height: "42%", critical: false },
    { time: "02:15", value: "3.4", height: "26%", critical: true },
  ],
  [
    { time: "02:10", value: "5.3", height: "80%", critical: false },
    { time: "02:11", value: "5.0", height: "72%", critical: false },
    { time: "02:12", value: "4.7", height: "64%", critical: false },
    { time: "02:13", value: "4.4", height: "56%", critical: false },
    { time: "02:14", value: "4.1", height: "46%", critical: false },
    { time: "02:15", value: "3.7", height: "34%", critical: true },
  ],
];
const alertFrameIndex = ref(0);
const chartBars = computed(() => alertFrames[alertFrameIndex.value]);

// 3. ACTION: Smooth slide-to-confirm loop ('idle' | 'sliding' | 'confirmed')
const actionStage = ref("idle");
let actionTimer = null;

const runActionCycle = () => {
  actionStage.value = "idle";

  actionTimer = setTimeout(() => {
    actionStage.value = "sliding";

    actionTimer = setTimeout(() => {
      actionStage.value = "confirmed";

      actionTimer = setTimeout(() => {
        runActionCycle();
      }, 2000); // Hold confirmed state for 2 seconds
    }, 900); // Time to slide across
  }, 1200); // Idle delay before next slide
};

let timers = [];

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    actionStage.value = "confirmed";
    return;
  }

  // Ingest live JSON ticker (every 1.8s)
  timers.push(
    setInterval(() => {
      ingestIndex.value = (ingestIndex.value + 1) % ingestFrames.length;
      ingestPulse.value = true;
      setTimeout(() => (ingestPulse.value = false), 450);
    }, 1800),
  );

  // Alert bar chart ticker (every 1.6s)
  timers.push(
    setInterval(() => {
      alertFrameIndex.value = (alertFrameIndex.value + 1) % alertFrames.length;
    }, 1600),
  );

  runActionCycle();
});

onUnmounted(() => {
  timers.forEach((id) => clearInterval(id));
  if (actionTimer) clearTimeout(actionTimer);
});
</script>

<template>
  <section
    id="architecture"
    class="py-12 lg:py-24 px-gutter-mobile lg:px-margin bg-surface border-b border-outline-variant/20 overflow-hidden">
    <div class="max-w-7xl mx-auto space-y-12 lg:space-y-20">
      <!-- Section Header -->
      <div
        data-reveal
        class="max-w-3xl mx-auto text-center space-y-2 opacity-0 translate-y-8 transition-all duration-700 ease-out">
        <span
          class="font-label-md text-xs sm:text-label-md uppercase text-primary font-semibold">
          {{ t.architecture.eyebrow }}
        </span>
        <h2
          class="font-headline-lg text-2xl sm:text-headline-lg text-on-surface font-bold">
          {{ t.architecture.title }}
        </h2>
        <p
          class="font-body-md text-xs sm:text-body-md text-on-surface-variant max-w-2xl mx-auto">
          {{ t.architecture.subtitle }}
        </p>
      </div>

      <!-- ============================================================ -->
      <!-- PART 1: ANIMATED LIVE IOT TOPOLOGY                           -->
      <!-- ============================================================ -->
      <div
        data-reveal
        class="opacity-0 translate-y-8 transition-all duration-700 ease-out">
        <!-- Desktop Animated Flow Arcs (Top: Telemetry & Alerts) -->
        <div class="hidden lg:grid lg:grid-cols-12 items-end mb-2 px-4">
          <div class="col-span-2"></div>
          <div class="col-span-4 flex flex-col items-center">
            <span
              class="px-2.5 py-0.5 mb-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-sm text-[10px] font-bold uppercase tracking-wider">
              {{ t.architecture.flows.telemetry }} →
            </span>
            <svg
              class="w-full h-6 overflow-visible"
              viewBox="0 0 240 24"
              fill="none">
              <path
                d="M 10 24 C 10 6, 230 6, 230 24"
                class="stroke-outline-variant/30"
                stroke-width="2" />
              <path
                d="M 10 24 C 10 6, 230 6, 230 24"
                class="stroke-primary animate-flow-forward"
                stroke-width="2.5"
                stroke-linecap="round" />
            </svg>
          </div>
          <div class="col-span-4 flex flex-col items-center">
            <span
              class="px-2.5 py-0.5 mb-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-sm text-[10px] font-bold uppercase tracking-wider">
              {{ t.architecture.flows.alerts }} →
            </span>
            <svg
              class="w-full h-6 overflow-visible"
              viewBox="0 0 240 24"
              fill="none">
              <path
                d="M 10 24 C 10 6, 230 6, 230 24"
                class="stroke-outline-variant/30"
                stroke-width="2" />
              <path
                d="M 10 24 C 10 6, 230 6, 230 24"
                class="stroke-primary animate-flow-forward"
                stroke-width="2.5"
                stroke-linecap="round" />
            </svg>
          </div>
          <div class="col-span-2"></div>
        </div>

        <!-- Main 3-Column Topology Grid -->
        <div
          class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          <!-- LAYER 1: Field Hardware -->
          <div
            class="lg:col-span-3 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 flex flex-col justify-between shadow-sm">
            <div class="space-y-4">
              <div
                class="flex items-center justify-between border-b border-outline-variant/20 pb-3">
                <div class="flex items-center gap-2">
                  <span
                    class="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                  <span
                    class="font-label-md text-xs uppercase tracking-wider text-primary font-bold">
                    {{ t.architecture.layers.hardware.title }}
                  </span>
                </div>
                <span
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                  Edge / OT
                </span>
              </div>

              <div class="space-y-3.5">
                <div
                  v-for="item in t.architecture.layers.hardware.items"
                  :key="item.title"
                  class="flex items-start gap-3">
                  <div
                    class="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/25 text-primary flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-[18px]">{{
                      item.icon
                    }}</span>
                  </div>
                  <div>
                    <p
                      class="font-label-md text-xs font-bold text-on-surface leading-snug">
                      {{ item.title }}
                    </p>
                    <p
                      class="font-body-sm text-[11px] text-on-surface-variant leading-snug mt-0.5">
                      {{ item.desc }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="mt-4 pt-3 border-t border-outline-variant/20 flex flex-wrap gap-1.5">
              <span
                v-for="proto in t.architecture.protocols"
                :key="proto"
                class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant/20">
                {{ proto }}
              </span>
            </div>
          </div>

          <!-- Mobile Animated Connector 1 -->
          <div
            class="flex lg:hidden flex-col items-center justify-center py-1 gap-1">
            <svg class="w-24 h-7" viewBox="0 0 96 28" fill="none">
              <path
                d="M 32 2 L 32 26"
                class="stroke-primary animate-flow-forward"
                stroke-width="2"
                stroke-linecap="round" />
              <path
                d="M 64 2 L 64 26"
                class="stroke-on-surface-variant/60 animate-flow-reverse"
                stroke-width="2"
                stroke-linecap="round" />
            </svg>
            <div
              class="flex items-center gap-2 text-[10px] font-label-sm font-semibold">
              <span
                class="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                >↓ {{ t.architecture.flows.telemetry }}</span
              >
              <span
                class="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant/30"
                >↑ {{ t.architecture.flows.commands }}</span
              >
            </div>
          </div>

          <!-- LAYER 2: MQTify Platform Core -->
          <div
            class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border-2 border-primary-container shadow-xl ring-2 ring-primary-container/15 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 opacity-10"
              style="
                background-image: radial-gradient(
                  rgb(var(--color-primary)) 1px,
                  transparent 1px
                );
                background-size: 18px 18px;
              "></div>

            <div class="relative z-10 space-y-5">
              <div
                class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-outline-variant/25 pb-4">
                <div class="flex items-center gap-3">
                  <div
                    class="w-10 h-10 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center p-1.5 shadow-sm">
                    <img
                      :src="isDark ? logoDark : logoLight"
                      alt="MQTify"
                      class="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3
                      class="font-headline-sm text-base sm:text-lg text-on-surface font-bold leading-tight">
                      {{ t.architecture.layers.platform.title }}
                    </h3>
                    <p class="font-body-sm text-xs text-on-surface-variant">
                      {{ t.architecture.layers.platform.subtitle }}
                    </p>
                  </div>
                </div>
                <span
                  class="self-start sm:self-center px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px] font-bold uppercase tracking-wider">
                  {{ t.architecture.layers.platform.badge }}
                </span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  v-for="cap in t.architecture.layers.platform.pillars"
                  :key="cap.title"
                  class="rounded-xl bg-surface-container-low/90 border border-outline-variant/25 p-3 space-y-2 hover:border-primary/40 transition-colors">
                  <div
                    class="w-8 h-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                    <span class="material-symbols-outlined text-[18px]">{{
                      cap.icon
                    }}</span>
                  </div>
                  <p
                    class="font-headline-sm text-xs sm:text-sm font-bold text-on-surface">
                    {{ cap.title }}
                  </p>
                  <ul class="space-y-1">
                    <li
                      v-for="point in cap.points"
                      :key="point"
                      class="font-body-sm text-[11px] text-on-surface-variant leading-tight">
                      {{ point }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div
              class="relative z-10 mt-5 pt-3 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-label-sm text-on-surface-variant">
              <span class="inline-flex items-center gap-1.5">
                <span
                  class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span>{{ t.architecture.layers.platform.footerNote }}</span>
              </span>
              <span class="font-mono text-primary font-semibold"
                >MQTT v3.1.1 / v5.0</span
              >
            </div>
          </div>

          <!-- Mobile Animated Connector 2 -->
          <div
            class="flex lg:hidden flex-col items-center justify-center py-1 gap-1">
            <svg class="w-24 h-7" viewBox="0 0 96 28" fill="none">
              <path
                d="M 32 2 L 32 26"
                class="stroke-primary animate-flow-forward"
                stroke-width="2"
                stroke-linecap="round" />
              <path
                d="M 64 2 L 64 26"
                class="stroke-on-surface-variant/60 animate-flow-reverse"
                stroke-width="2"
                stroke-linecap="round" />
            </svg>
            <div
              class="flex items-center gap-2 text-[10px] font-label-sm font-semibold">
              <span
                class="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                >↓ {{ t.architecture.flows.alerts }}</span
              >
              <span
                class="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant/30"
                >↑ {{ t.architecture.flows.actions }}</span
              >
            </div>
          </div>

          <!-- LAYER 3: People & Operations -->
          <div
            class="lg:col-span-3 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 flex flex-col justify-between shadow-sm">
            <div class="space-y-4">
              <div
                class="flex items-center justify-between border-b border-outline-variant/20 pb-3">
                <span
                  class="font-label-md text-xs uppercase tracking-wider text-primary font-bold">
                  {{ t.architecture.layers.users.title }}
                </span>
                <span
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                  Mobile / Web
                </span>
              </div>

              <div class="space-y-3.5">
                <div
                  v-for="item in t.architecture.layers.users.items"
                  :key="item.title"
                  class="flex items-start gap-3">
                  <div
                    class="w-8 h-8 rounded-lg bg-surface-container-low border border-outline-variant/25 text-primary flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-[18px]">{{
                      item.icon
                    }}</span>
                  </div>
                  <div>
                    <p
                      class="font-label-md text-xs font-bold text-on-surface leading-snug">
                      {{ item.title }}
                    </p>
                    <p
                      class="font-body-sm text-[11px] text-on-surface-variant leading-snug mt-0.5">
                      {{ item.desc }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="mt-4 pt-3 border-t border-outline-variant/20 text-[11px] font-body-sm text-on-surface-variant">
              {{ t.architecture.layers.users.footer }}
            </div>
          </div>
        </div>

        <!-- Desktop Animated Flow Arcs (Bottom: Commands & Actions) -->
        <div class="hidden lg:grid lg:grid-cols-12 items-start mt-2 px-4">
          <div class="col-span-2"></div>
          <div class="col-span-4 flex flex-col items-center">
            <svg
              class="w-full h-6 overflow-visible"
              viewBox="0 0 240 24"
              fill="none">
              <path
                d="M 10 0 C 10 18, 230 18, 230 0"
                class="stroke-outline-variant/30"
                stroke-width="2" />
              <path
                d="M 10 0 C 10 18, 230 18, 230 0"
                class="stroke-on-surface-variant/70 animate-flow-reverse"
                stroke-width="2.5"
                stroke-linecap="round" />
            </svg>
            <span
              class="px-2.5 py-0.5 mt-1 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant font-label-sm text-[10px] font-semibold uppercase tracking-wider">
              ← {{ t.architecture.flows.commands }}
            </span>
          </div>
          <div class="col-span-4 flex flex-col items-center">
            <svg
              class="w-full h-6 overflow-visible"
              viewBox="0 0 240 24"
              fill="none">
              <path
                d="M 10 0 C 10 18, 230 18, 230 0"
                class="stroke-outline-variant/30"
                stroke-width="2" />
              <path
                d="M 10 0 C 10 18, 230 18, 230 0"
                class="stroke-on-surface-variant/70 animate-flow-reverse"
                stroke-width="2.5"
                stroke-linecap="round" />
            </svg>
            <span
              class="px-2.5 py-0.5 mt-1 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant font-label-sm text-[10px] font-semibold uppercase tracking-wider">
              ← {{ t.architecture.flows.actions }}
            </span>
          </div>
          <div class="col-span-2"></div>
        </div>
      </div>

      <!-- ============================================================ -->
      <!-- PART 2: TURN IOT DATA INTO INSIGHT (ZERO LAYOUT SHIFT)       -->
      <!-- ============================================================ -->
      <div
        data-reveal
        class="rounded-2xl bg-surface-container-lowest border-2 border-primary-container shadow-xl ring-2 ring-primary-container/15 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center opacity-0 translate-y-8 transition-all duration-700 ease-out">
        <!-- Left Column: Copy & Active Tab Explanation -->
        <div class="lg:col-span-5 space-y-4">
          <div
            class="w-11 h-11 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
            <span class="material-symbols-outlined">insights</span>
          </div>
          <div class="space-y-2">
            <span
              class="font-label-sm text-[11px] uppercase tracking-wider text-primary font-bold">
              {{ t.architecture.insight.eyebrow }}
            </span>
            <h3
              class="font-headline-md text-xl sm:text-headline-md text-on-surface font-bold leading-snug">
              {{ t.architecture.insight.title }}
            </h3>
            <p
              class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant leading-relaxed">
              {{ t.architecture.insight.subtitle }}
            </p>
          </div>

          <!-- Fixed-height stage description box prevents left-column jumping -->
          <div
            class="rounded-xl bg-surface-container-low border border-outline-variant/25 p-3.5 space-y-1 min-h-[96px] flex flex-col justify-center">
            <p class="font-label-md text-xs font-bold text-on-surface">
              {{ t.architecture.insight.views[activeInsightTab].title }}
            </p>
            <p
              class="font-body-sm text-xs text-on-surface-variant leading-relaxed">
              {{ t.architecture.insight.views[activeInsightTab].desc }}
            </p>
          </div>
        </div>

        <!-- Right Column: Interactive Canvas -->
        <div class="lg:col-span-7 space-y-3.5">
          <!-- Stage Switcher Tabs -->
          <div class="flex justify-center lg:justify-start">
            <div
              class="inline-flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/30 gap-1">
              <button
                v-for="tab in t.architecture.insight.tabs"
                :key="tab.id"
                type="button"
                @click="activeInsightTab = tab.id"
                :class="[
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label-sm text-xs transition-all',
                  activeInsightTab === tab.id
                    ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface font-medium',
                ]">
                <span class="material-symbols-outlined text-[16px]">{{
                  tab.icon
                }}</span>
                <span>{{ tab.label }}</span>
              </button>
            </div>
          </div>

          <!-- Fixed Height Container: 370px on desktop, zero vertical shift -->
          <div
            class="rounded-2xl bg-surface-container-low border border-outline-variant/30 p-4 sm:p-5 min-h-[520px] sm:min-h-0 sm:h-[370px] flex flex-col justify-between overflow-visible sm:overflow-hidden">
            <!-- ==================== TAB 1: INGEST ==================== -->
            <template v-if="activeInsightTab === 'ingest'">
              <!-- Top Header Strip -->
              <div
                class="flex items-center justify-between text-xs border-b border-outline-variant/20 pb-2.5 shrink-0">
                <span
                  class="font-mono text-[11px] text-primary font-semibold truncate">
                  {{ t.architecture.insight.views.ingest.topic }}
                </span>
                <span
                  class="inline-flex items-center gap-1.5 text-[10px] font-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded-full font-semibold shrink-0">
                  <span
                    class="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
                  {{ t.architecture.insight.views.ingest.status }}
                </span>
              </div>

              <!-- Center Stage -->
              <div
                class="grid grid-cols-1 sm:grid-cols-11 gap-2.5 sm:gap-3 items-center my-2 sm:my-auto">
                <div
                  :class="[
                    'sm:col-span-5 rounded-lg bg-slate-950 border p-3 font-mono text-[11px] leading-relaxed transition-all duration-300',
                    ingestPulse
                      ? 'telemetry-pulse-glow'
                      : 'border-slate-800 shadow-sm',
                  ]">
                  <div
                    class="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>1883 / 8883 TLS</span>
                    <span class="inline-flex items-center gap-1 text-emerald-400 font-bold">
                      <span
                        class="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        :class="{ 'animate-ping': ingestPulse }"
                      ></span>
                      QoS 1
                    </span>
                  </div>
                  <pre
                    class="text-emerald-300 overflow-x-auto text-[10px] leading-snug">
{
  "ts": {{ currentIngest.ts }},
  "dev_id": "{{ currentIngest.dev_id }}",
  "metrics": {
    "do_mg_l": {{ currentIngest.do_mg_l }},
    "water_temp_c": {{ currentIngest.water_temp_c }},
    "ph_val": {{ currentIngest.ph_val }},
    "aerator_kincir_1": {{ currentIngest.aerator_kincir_1 }}
  },
  "rssi": {{ currentIngest.rssi }},
  "v_bat": {{ currentIngest.v_bat }}
}</pre
                  >
                </div>

                <div
                  class="sm:col-span-1 flex sm:flex-col items-center justify-center py-1">
                  <svg
                    class="w-8 h-6 hidden sm:block"
                    viewBox="0 0 32 24"
                    fill="none">
                    <path
                      d="M 2 12 L 26 12"
                      class="stroke-primary animate-flow-forward"
                      stroke-width="2.5"
                      stroke-linecap="round" />
                    <path
                      d="M 20 6 L 28 12 L 20 18"
                      class="stroke-primary"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round" />
                  </svg>
                  <span
                    class="material-symbols-outlined text-primary text-[20px] sm:hidden animate-bounce"
                    >arrow_downward</span
                  >
                </div>

                <div class="sm:col-span-5 grid grid-cols-2 gap-2">
                  <div
                    :class="[
                      'rounded-lg bg-surface-container-lowest border p-2.5 transition-colors duration-300',
                      ingestPulse
                        ? 'border-slate-600'
                        : 'border-outline-variant/25',
                    ]">
                    <span
                      class="text-[10px] text-on-surface-variant uppercase font-mono"
                      >do_mg_l</span
                    >
                    <p
                      class="text-base font-bold text-on-surface mt-0.5 tabular-nums font-mono">
                      {{ currentIngest.do_mg_l }}
                      <span
                        class="text-[10px] font-normal text-on-surface-variant"
                        >mg/L</span
                      >
                    </p>
                  </div>
                  <div
                    :class="[
                      'rounded-lg bg-surface-container-lowest border p-2.5 transition-colors duration-300',
                      ingestPulse
                        ? 'border-slate-600'
                        : 'border-outline-variant/25',
                    ]">
                    <span
                      class="text-[10px] text-on-surface-variant uppercase font-mono"
                      >water_temp_c</span
                    >
                    <p
                      class="text-base font-bold text-on-surface mt-0.5 tabular-nums font-mono">
                      {{ currentIngest.water_temp_c }}°C
                    </p>
                  </div>
                  <div
                    class="rounded-lg bg-surface-container-lowest border border-outline-variant/25 p-2.5 col-span-2 flex items-center justify-between gap-2">
                    <span
                      class="text-[11px] text-on-surface-variant font-mono truncate"
                      >aerator_kincir_1 · {{ currentIngest.v_bat }}V ·
                      {{ currentIngest.rssi }} dBm</span
                    >
                    <span
                      class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono font-bold shrink-0"
                      >NOMINAL</span
                    >
                  </div>
                </div>
              </div>

              <!-- Bottom Telemetry Strip -->
              <div
                class="text-[11px] font-mono text-on-surface-variant/80 flex items-center justify-between border-t border-outline-variant/20 pt-2 shrink-0">
                <span>RSSI: {{ currentIngest.rssi }} dBm</span>
                <span class="text-primary font-semibold">0 frame drops</span>
              </div>
            </template>

            <!-- ==================== TAB 2: ALERT ==================== -->
            <template v-else-if="activeInsightTab === 'alert'">
              <!-- Top Header Strip -->
              <div
                class="flex items-center justify-between text-xs border-b border-outline-variant/20 pb-2.5 shrink-0">
                <span
                  class="font-mono text-[11px] text-on-surface font-semibold truncate">
                  tambak/subang_04/alarms
                </span>
                <span
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-error/15 text-error font-bold border border-error/25 shrink-0">
                  {{ t.architecture.insight.views.alert.threshold }}
                </span>
              </div>

              <!-- Center Stage: Chart & Critical Banner -->
              <div class="my-auto space-y-2.5">
                <div class="relative pt-3 pb-1">
                  <!-- Dashed Limit Line -->
                  <div
                    class="absolute left-0 right-0 top-[40%] border-t border-dashed border-error/60 z-10 pointer-events-none"></div>

                  <!-- 6 Animated Bars (Height tightened to h-24 for balanced fit) -->
                  <div
                    class="grid grid-cols-6 gap-2 sm:gap-3 items-end h-24 px-1">
                    <div
                      v-for="bar in chartBars"
                      :key="bar.time"
                      class="flex flex-col items-center justify-end h-full gap-0.5">
                      <span
                        class="font-mono text-[9px] font-semibold tabular-nums transition-colors duration-500"
                        :class="
                          bar.critical
                            ? 'text-error font-bold'
                            : 'text-on-surface-variant'
                        ">
                        {{ bar.value }}
                      </span>
                      <div
                        class="w-full max-w-[32px] rounded-t transition-all duration-700 ease-in-out"
                        :style="{ height: bar.height }"
                        :class="
                          bar.critical
                            ? 'bg-error shadow-md shadow-error/40'
                            : 'bg-primary/45'
                        "></div>
                      <span
                        class="font-mono text-[9px] text-on-surface-variant"
                        >{{ bar.time }}</span
                      >
                    </div>
                  </div>
                </div>

                <!-- Critical Alert Banner -->
                <div
                  class="rounded-xl bg-surface-container-lowest border border-error/40 p-2.5 sm:p-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                  <div class="space-y-0.5 min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span
                        class="px-1.5 py-0.5 rounded bg-error text-on-error font-label-sm text-[9px] font-bold uppercase shrink-0">
                        {{ t.architecture.insight.views.alert.badge }}
                      </span>
                      <span
                        class="font-mono text-[10px] text-on-surface-variant shrink-0"
                        >02:15:00</span
                      >
                    </div>
                    <p
                      class="font-label-md text-xs sm:text-sm font-bold text-on-surface pt-0.5 leading-snug break-words">
                      {{ t.architecture.insight.views.alert.alertTitle }}
                    </p>
                  </div>
                  <div
                    class="inline-flex items-center gap-1.5 text-[10px] font-semibold text-error shrink-0 self-start sm:self-center">
                    <span
                      class="w-1.5 h-1.5 rounded-full bg-error animate-ping"></span>
                    <span class="truncate">{{
                      t.architecture.insight.views.alert.status
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- Bottom Telemetry Strip -->
              <div
                class="text-[11px] font-mono text-on-surface-variant/80 flex items-center justify-between border-t border-outline-variant/20 pt-2 shrink-0">
                <span>Rule: do_mg_l &lt; 4.0 for 60s</span>
                <span class="text-error font-semibold">Alarm Dispatched</span>
              </div>
            </template>

            <!-- ==================== TAB 3: ACTION ==================== -->
            <template v-else>
              <!-- Top Header Strip (Matches Tab 1 & Tab 2) -->
              <div
                class="flex items-center justify-between text-xs border-b border-outline-variant/20 pb-2.5 shrink-0">
                <span
                  class="font-mono text-[11px] text-primary font-semibold truncate">
                  {{ t.architecture.insight.views.action.cmdTopic }}
                </span>
                <span
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-bold border border-primary/25 shrink-0">
                  QoS 1 · PIN Locked
                </span>
              </div>

              <!-- Center Stage: Slider + Terminal -->
              <div class="my-auto space-y-3">
                <div
                  class="rounded-xl bg-surface-container-lowest border border-outline-variant/30 p-3 sm:p-3.5 space-y-2">
                  <div class="flex items-center justify-between">
                    <span
                      class="font-label-md text-xs font-bold text-on-surface"
                      >Remote Actuator Control</span
                    >
                    <span class="text-[10px] text-primary font-semibold"
                      >Aerator Relay #1</span
                    >
                  </div>

                  <!-- Animated Slide-to-Confirm Track -->
                  <div
                    class="relative w-full h-12 bg-surface-container rounded-full p-1 flex items-center border border-outline-variant/30 overflow-hidden select-none">
                    <!-- Dynamic Background Fill -->
                    <div
                      class="absolute inset-y-0 left-0 bg-primary-container/20 transition-all duration-700 ease-out rounded-full pointer-events-none"
                      :style="{
                        width: actionStage === 'idle' ? '2.75rem' : '100%',
                      }"></div>

                    <!-- Centered Track Text -->
                    <span
                      class="absolute inset-0 flex items-center justify-center font-label-sm text-[11px] font-semibold pointer-events-none px-12 truncate transition-colors duration-300 z-10"
                      :class="
                        actionStage === 'confirmed'
                          ? 'text-primary font-bold'
                          : 'text-on-surface'
                      ">
                      {{
                        actionStage === "confirmed"
                          ? "Command Confirmed & Sent"
                          : t.architecture.insight.views.action.sliderText
                      }}
                    </span>

                    <!-- Flex Spacer + Sliding Knob (Button) -->
                    <div
                      class="h-full transition-all duration-700 ease-out"
                      :class="actionStage === 'idle' ? 'w-0' : 'flex-1'"></div>
                    <div
                      class="relative z-20 w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-md shrink-0 transition-transform duration-300">
                      <span class="material-symbols-outlined text-[18px]">
                        {{
                          actionStage === "confirmed" ? "check" : "double_arrow"
                        }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Terminal Payload Box -->
                <div
                  :class="[
                    'rounded-xl bg-slate-950 border p-3 font-mono text-[11px] space-y-1 transition-all duration-500',
                    actionStage === 'confirmed'
                      ? 'border-emerald-500/70 shadow-[0_0_15px_rgba(16,185,129,0.2)] opacity-100'
                      : 'border-slate-800 opacity-60',
                  ]">
                  <div
                    class="flex items-center justify-between text-slate-400 text-[10px]">
                    <span>MQTT PAYLOAD</span>
                    <span
                      :class="
                        actionStage === 'confirmed'
                          ? 'text-emerald-400 font-semibold'
                          : 'text-slate-500'
                      ">
                      {{
                        actionStage === "confirmed"
                          ? "PUBLISHED (QoS 1)"
                          : "STANDBY"
                      }}
                    </span>
                  </div>
                  <div class="text-emerald-300">
                    {{ t.architecture.insight.views.action.cmdPayload }}
                  </div>
                </div>
              </div>

              <!-- Bottom Telemetry Strip -->
              <div
                class="text-[11px] font-mono text-on-surface-variant/80 flex items-center justify-between border-t border-outline-variant/20 pt-2 shrink-0">
                <span
                  :class="
                    actionStage === 'confirmed'
                      ? 'text-emerald-400 font-semibold'
                      : 'text-on-surface-variant'
                  ">
                  {{
                    actionStage === "confirmed"
                      ? "ACK: 48ms roundtrip"
                      : "Standby for trigger"
                  }}
                </span>
                <span class="text-primary font-semibold">Relay Ready</span>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- ============================================================ -->
      <!-- PART 3: POSITIONING (COMPETITOR-FREE SWEET SPOT)             -->
      <!-- ============================================================ -->
      <div
        data-reveal
        class="rounded-2xl bg-surface-container-low border border-outline-variant/25 p-5 sm:p-6 lg:p-8 space-y-5 opacity-0 translate-y-8 transition-all duration-700 ease-out">
        <div class="max-w-3xl space-y-1">
          <span
            class="font-label-sm text-[11px] uppercase tracking-wider text-primary font-bold">
            {{ t.architecture.positioning.eyebrow }}
          </span>
          <h3
            class="font-headline-md text-lg sm:text-headline-md text-on-surface font-bold">
            {{ t.architecture.positioning.title }}
          </h3>
          <p
            class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant">
            {{ t.architecture.positioning.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          <article
            v-for="tier in t.architecture.positioning.cards"
            :key="tier.id"
            :class="[
              'rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all',
              tier.highlighted
                ? 'bg-surface-container-lowest border-2 border-primary-container shadow-lg ring-1 ring-primary-container/20'
                : 'bg-surface-container-lowest/70 border border-outline-variant/30',
            ]">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span
                  :class="[
                    'font-label-sm text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-bold',
                    tier.highlighted
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container text-on-surface-variant',
                  ]">
                  {{ tier.tag }}
                </span>
                <span
                  class="material-symbols-outlined text-[20px]"
                  :class="
                    tier.highlighted
                      ? 'text-primary'
                      : 'text-on-surface-variant'
                  ">
                  {{ tier.icon }}
                </span>
              </div>

              <h4 class="font-headline-sm text-base text-on-surface font-bold">
                {{ tier.title }}
              </h4>
              <p
                class="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                {{ tier.description }}
              </p>
            </div>

            <ul
              class="space-y-1.5 pt-2 border-t border-outline-variant/20 text-xs">
              <li
                v-for="pt in tier.points"
                :key="pt"
                class="flex items-start gap-2"
                :class="
                  tier.highlighted
                    ? 'text-on-surface font-medium'
                    : 'text-on-surface-variant'
                ">
                <span
                  class="material-symbols-outlined text-[15px] shrink-0 mt-0.5"
                  :class="tier.highlighted ? 'text-primary' : 'text-outline'">
                  {{ tier.highlighted ? "check_circle" : "remove" }}
                </span>
                <span>{{ pt }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
