<script setup>
import { useLocale } from "../composables/useLocale";

const { locale } = useLocale();
</script>

<template>
  <section class="min-h-[75vh] py-16 lg:py-24 px-gutter-mobile lg:px-margin bg-surface flex items-center">
    <div class="max-w-3xl mx-auto w-full rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-8 sm:p-12 shadow-sm text-center space-y-6">
      <div class="w-14 h-14 mx-auto rounded-2xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
        <span class="material-symbols-outlined text-[28px]">info</span>
      </div>

      <div class="space-y-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-mono text-[11px] font-semibold uppercase">
          <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          {{ locale === "id" ? "Dalam Pengembangan" : "Under Construction" }}
        </span>
        <h1 class="font-headline-lg text-2xl sm:text-headline-lg text-on-surface font-bold pt-2">
          {{ locale === "id" ? "Tentang MQTify" : "About MQTify" }}
        </h1>
        <p class="font-body-md text-sm sm:text-body-md text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          {{
            locale === "id"
              ? "Halaman ini sedang disiapkan untuk membagikan visi, latar belakang teknik, dan komitmen MQTify dalam menghadirkan platform telemetri IoT yang praktis bagi petambak, agritech, dan integrator sistem di Indonesia."
              : "This page is being designed to detail MQTify's engineering vision, technical background, and commitment to delivering practical IoT telemetry for aquaculture, agritech, and industrial system integrators."
          }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-2">
        <div class="rounded-xl bg-surface-container-low border border-outline-variant/25 p-3.5">
          <p class="font-mono text-[11px] text-primary font-semibold">MISSION</p>
          <p class="text-xs font-bold text-on-surface mt-1">Zero-DevOps Field IoT</p>
        </div>
        <div class="rounded-xl bg-surface-container-low border border-outline-variant/25 p-3.5">
          <p class="font-mono text-[11px] text-primary font-semibold">STANDARDS</p>
          <p class="text-xs font-bold text-on-surface mt-1">Open MQTT, JSON & Modbus</p>
        </div>
        <div class="rounded-xl bg-surface-container-low border border-outline-variant/25 p-3.5">
          <p class="font-mono text-[11px] text-primary font-semibold">IMPACT</p>
          <p class="text-xs font-bold text-on-surface mt-1">Aquaculture & Agriculture</p>
        </div>
      </div>

      <div class="pt-4 flex flex-wrap items-center justify-center gap-3">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 transition-all"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{{ locale === "id" ? "Kembali ke Beranda" : "Back to Home" }}</span>
        </RouterLink>
        <RouterLink
          to="/#consultation"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-md text-xs font-semibold hover:bg-surface-container-high transition-colors"
        >
          <span>{{ locale === "id" ? "Tanya Tim Teknis" : "Technical Chat" }}</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>