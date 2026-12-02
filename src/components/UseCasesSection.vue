<script setup>
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
</script>

<template>
  <section class="w-full bg-surface-container-low py-space-xl lg:py-28" id="use-cases">
    <div class="w-full px-gutter-mobile lg:px-margin max-w-7xl mx-auto flex flex-col">
      <!-- Section Header -->
      <div class="flex flex-col items-start max-w-3xl mb-space-xl">
        <div class="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary-container font-semibold uppercase mb-space-xs">
          {{ t.useCases.eyebrow }}
        </div>
        <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
          {{ t.useCases.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant mt-4">
          {{ t.useCases.subtitle }}
        </p>
      </div>

      <!-- Feature Blocks Container -->
      <div class="flex flex-col gap-20 lg:gap-32">

        <!-- USE CASE 1: B2B, Panel Maker & Integrator -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div class="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-8">
            <span class="font-label-sm text-label-sm uppercase tracking-widest text-primary-container bg-surface-container px-3 py-1 rounded-md font-semibold mb-space-sm">
              {{ t.useCases.items[0].badge }}
            </span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-space-sm">
              {{ t.useCases.items[0].title }}
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6">
              {{ t.useCases.items[0].description }}
            </p>
            <div class="flex flex-col gap-space-sm w-full mb-space-lg">
              <div
                v-for="(feat, idx) in t.useCases.items[0].features"
                :key="idx"
                class="flex items-start gap-space-sm"
              >
                <span class="material-symbols-outlined text-primary-container shrink-0 text-[20px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                <span class="font-body-sm text-body-sm text-on-surface" v-html="feat"></span>
              </div>
            </div>
          </div>

          <!-- Mockup Display Right (B2B White-Label) -->
          <div class="lg:col-span-6 relative flex items-center justify-center py-6">
            <div class="absolute w-[80%] h-48 bg-primary-container rounded-2xl -rotate-2 -z-0 opacity-90 shadow-xl"></div>
            <div class="absolute -right-4 top-1/4 w-32 h-32 rounded-full bg-primary-fixed/50 blur-2xl -z-10"></div>
            <div class="relative z-10 w-72 md:w-80 h-[580px] rounded-[38px] bg-inverse-surface p-3.5 shadow-2xl flex flex-col">
              <div class="relative w-full h-full rounded-[28px] bg-surface-container-lowest overflow-hidden flex flex-col justify-between p-5">
                <div>
                  <div class="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pb-3">
                    <span>14:22</span>
                    <div class="w-16 h-3.5 bg-inverse-surface rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">signal_cellular_4_bar</span>
                      <span class="material-symbols-outlined text-[14px]">battery_charging_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-2 border-b border-surface-container mb-3">
                    <div class="flex items-center gap-2">
                      <div class="w-7 h-7 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-bold text-xs">V</div>
                      <div>
                        <p class="font-label-md text-label-md font-bold text-on-surface leading-tight">VORTEX INDOTECH</p>
                        <span class="font-label-sm text-[10px] text-outline">iot.vortexindotech.co.id</span>
                      </div>
                    </div>
                    <span class="font-label-sm text-label-sm bg-primary-fixed text-primary px-2 py-0.5 rounded font-semibold">White-Label</span>
                  </div>
                  <div class="bg-surface-container-low p-2.5 rounded-xl flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-outline text-[18px]">apartment</span>
                      <span class="font-body-sm text-body-sm font-medium text-on-surface">Pabrik Karawang - Lini 2</span>
                    </div>
                    <span class="material-symbols-outlined text-outline text-[18px]">expand_more</span>
                  </div>
                  <div class="bg-surface-container p-3 rounded-xl mb-3">
                    <div class="flex items-center justify-between mb-1.5">
                      <span class="font-label-sm text-label-sm text-outline">Status Motor Konveyor</span>
                      <span class="font-label-sm text-[11px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">Berjalan Normal</span>
                    </div>
                    <div class="flex items-baseline justify-between">
                      <span class="font-headline-md text-headline-md text-on-surface">1,420 <span class="font-body-sm text-body-sm text-outline">RPM</span></span>
                      <span class="font-label-sm text-label-sm text-primary-container font-semibold">Amp: 14.2 A</span>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-3">
                    <div class="p-3 bg-surface-container-low rounded-xl">
                      <span class="font-label-sm text-label-sm text-outline">Suhu Bearing</span>
                      <p class="font-headline-sm text-headline-sm text-on-surface">42.8°C</p>
                    </div>
                    <div class="p-3 bg-surface-container-low rounded-xl">
                      <span class="font-label-sm text-label-sm text-outline">Vibrasi RMS</span>
                      <p class="font-headline-sm text-headline-sm text-on-surface">1.8 mm/s</p>
                    </div>
                  </div>
                </div>
                <div class="p-3 bg-surface-container-low rounded-xl shadow-sm mt-auto">
                  <div class="flex items-center justify-between mb-2">
                    <span class="font-label-sm text-[10px] text-outline uppercase">Safety Gate Aktuator</span>
                    <span class="font-label-sm text-[10px] text-primary-container font-semibold">PIN Lock</span>
                  </div>
                  <div class="w-full bg-surface-container rounded-full p-1 flex items-center gap-2">
                    <div class="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                      <span class="material-symbols-outlined text-[16px]">double_arrow</span>
                    </div>
                    <span class="font-label-sm text-[11px] text-on-surface-variant">Geser untuk konfirmasi kontrol</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- USE CASE 2: Pertanian, Tambak & Lini Operasional -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <!-- Mockup Display Left -->
          <div class="lg:col-span-6 relative flex items-center justify-center py-6 order-2 lg:order-1">
            <div class="absolute w-[80%] h-48 bg-primary-container rounded-2xl rotate-2 -z-0 opacity-90 shadow-xl"></div>
            <div class="absolute -left-4 bottom-1/4 w-32 h-32 rounded-full bg-secondary-container/60 blur-2xl -z-10"></div>
            <div class="relative z-10 w-72 md:w-80 h-[580px] rounded-[38px] bg-inverse-surface p-3.5 shadow-2xl flex flex-col">
              <div class="relative w-full h-full rounded-[28px] bg-surface-container-lowest overflow-hidden flex flex-col justify-between p-5">
                <div>
                  <div class="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pb-3">
                    <span>09:41</span>
                    <div class="w-16 h-3.5 bg-inverse-surface rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">wifi</span>
                      <span class="material-symbols-outlined text-[14px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-1">
                    <span class="font-headline-sm text-headline-sm text-on-surface">Kolam Bioflok #3</span>
                    <span class="material-symbols-outlined text-primary-container text-[20px]">more_vert</span>
                  </div>
                  <span class="font-label-sm text-label-sm text-outline mb-4 block">Tambak Udang Vaname - Blok B</span>
                  <div class="flex flex-col items-center justify-center p-4 bg-surface-container-low rounded-2xl mb-4">
                    <div class="relative w-36 h-36 flex items-center justify-center">
                      <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path class="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                        <path class="text-primary-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="78, 100" stroke-linecap="round" stroke-width="3.5"></path>
                      </svg>
                      <div class="absolute flex flex-col items-center">
                        <span class="font-headline-lg text-[30px] font-bold text-on-surface leading-none">78%</span>
                        <span class="font-label-sm text-label-sm text-primary-container font-semibold mt-1">Water Radar</span>
                      </div>
                    </div>
                    <div class="flex items-center gap-1 text-emerald-600 font-label-sm text-label-sm mt-1">
                      <span class="material-symbols-outlined text-[16px]">notifications_active</span> Alarm Aplikasi 24/7 Aktif
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-4">
                    <div class="p-3 bg-surface-container-low rounded-xl">
                      <span class="font-label-sm text-label-sm text-outline">Kelembaban</span>
                      <p class="font-headline-sm text-headline-sm text-on-surface">68.4%</p>
                    </div>
                    <div class="p-3 bg-surface-container-low rounded-xl">
                      <span class="font-label-sm text-label-sm text-outline">Estimasi Pakan</span>
                      <p class="font-headline-sm text-headline-sm text-on-surface">4 Hari</p>
                    </div>
                  </div>
                </div>
                <div class="flex items-center justify-between p-3.5 bg-surface-container rounded-xl mt-auto">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary-container text-[20px]">cyclone</span>
                    <span class="font-body-sm text-body-sm font-semibold text-on-surface">Aerator Utama</span>
                  </div>
                  <div class="w-11 h-6 bg-primary-container rounded-full flex items-center justify-end px-1 shadow-inner">
                    <div class="w-4 h-4 bg-on-primary rounded-full shadow"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Editorial Right -->
          <div class="lg:col-span-6 flex flex-col items-start pl-0 lg:pl-8 order-1 lg:order-2">
            <span class="font-label-sm text-label-sm uppercase tracking-widest text-primary-container bg-surface-container px-3 py-1 rounded-md font-semibold mb-space-sm">
              {{ t.useCases.items[1].badge }}
            </span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-space-sm">
              {{ t.useCases.items[1].title }}
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6">
              {{ t.useCases.items[1].description }}
            </p>
            <div class="flex flex-col gap-space-sm w-full mb-space-lg">
              <div
                v-for="(feat, idx) in t.useCases.items[1].features"
                :key="idx"
                class="flex items-start gap-space-sm"
              >
                <span class="material-symbols-outlined text-primary-container shrink-0 text-[20px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                <span class="font-body-sm text-body-sm text-on-surface" v-html="feat"></span>
              </div>
            </div>
          </div>
        </div>

        <!-- USE CASE 3: Mahasiswa, Riset & Makers -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div class="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-8">
            <span class="font-label-sm text-label-sm uppercase tracking-widest text-primary-container bg-surface-container px-3 py-1 rounded-md font-semibold mb-space-sm">
              {{ t.useCases.items[2].badge }}
            </span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-space-sm">
              {{ t.useCases.items[2].title }}
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6">
              {{ t.useCases.items[2].description }}
            </p>
            <div class="flex flex-col gap-space-sm w-full mb-space-lg">
              <div
                v-for="(feat, idx) in t.useCases.items[2].features"
                :key="idx"
                class="flex items-start gap-space-sm"
              >
                <span class="material-symbols-outlined text-primary-container shrink-0 text-[20px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                <span class="font-body-sm text-body-sm text-on-surface" v-html="feat"></span>
              </div>
            </div>
          </div>

          <!-- Mockup Display Right -->
          <div class="lg:col-span-6 relative flex items-center justify-center py-6">
            <div class="absolute w-[80%] h-48 bg-primary-container rounded-2xl -rotate-2 -z-0 opacity-90 shadow-xl"></div>
            <div class="absolute right-0 top-1/3 w-36 h-36 rounded-full bg-secondary-fixed/50 blur-2xl -z-10"></div>
            <div class="relative z-10 w-72 md:w-80 h-[580px] rounded-[38px] bg-inverse-surface p-3.5 shadow-2xl flex flex-col">
              <div class="relative w-full h-full rounded-[28px] bg-surface-container-lowest overflow-hidden flex flex-col justify-between p-5">
                <div>
                  <div class="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pb-3">
                    <span>16:48</span>
                    <div class="w-16 h-3.5 bg-inverse-surface rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">wifi</span>
                      <span class="material-symbols-outlined text-[14px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="font-headline-sm text-headline-sm text-on-surface">Lab_Node_01</span>
                    <span class="font-label-sm text-label-sm bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded">ESP32 On</span>
                  </div>
                  <div class="bg-inverse-surface rounded-xl p-3 font-label-sm text-label-sm text-on-primary mb-3">
                    <div class="flex items-center justify-between text-outline-variant text-[10px] pb-1 border-b border-outline/30">
                      <span>LIVE BUFFER [JSON]</span>
                      <span class="text-emerald-400">10Hz Stream</span>
                    </div>
                    <div class="space-y-1 font-body-sm text-[11px] pt-1.5 text-secondary-fixed font-mono">
                      <div>&gt; topic: user/lab/node01</div>
                      <div>&gt; ax: 0.12, ay: -0.98, temp: 27.4C</div>
                      <div class="text-primary-fixed">&gt; status: 0 frame drops</div>
                    </div>
                  </div>
                  <div class="bg-surface-container-low p-3 rounded-xl mb-3 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-primary-container text-[22px]">sync</span>
                      <div>
                        <p class="font-body-sm text-body-sm font-semibold text-on-surface leading-tight">Cloud Backup &amp; Sync</p>
                        <span class="font-label-sm text-[10px] text-outline">Tersedia di Paket Maker / Pro</span>
                      </div>
                    </div>
                    <span class="material-symbols-outlined text-primary-container text-[18px]">cloud_done</span>
                  </div>
                </div>
                <div class="p-3 bg-surface-container rounded-xl flex items-center justify-between mt-auto">
                  <div>
                    <span class="font-label-sm text-[10px] text-outline uppercase">REST API Token (Broker Only)</span>
                    <p class="font-label-sm text-label-sm font-mono text-on-surface">mq_live_948f...a2</p>
                  </div>
                  <span class="material-symbols-outlined text-outline text-[18px] cursor-pointer">content_copy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>