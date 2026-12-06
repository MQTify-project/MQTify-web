<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();

const activeTab = ref(0);
const mobileCarouselRef = ref(null);
const pillContainerRef = ref(null);

const selectTab = (idx) => {
  activeTab.value = idx;
  if (mobileCarouselRef.value) {
    const card = mobileCarouselRef.value.querySelector(`[data-card-index="${idx}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }
  scrollPillIntoView(idx);
};

const handleCarouselScroll = (e) => {
  const container = e.target;
  const cards = container.querySelectorAll('[data-card-index]');
  if (!cards.length) return;

  const containerCenter = container.getBoundingClientRect().left + container.offsetWidth / 2;
  let closestIndex = 0;
  let closestDistance = Infinity;

  cards.forEach((card, idx) => {
    const cardRect = card.getBoundingClientRect();
    const cardCenter = cardRect.left + cardRect.width / 2;
    const distance = Math.abs(containerCenter - cardCenter);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = idx;
    }
  });

  if (activeTab.value !== closestIndex) {
    activeTab.value = closestIndex;
    scrollPillIntoView(closestIndex);
  }
};

const scrollPillIntoView = (idx) => {
  if (!pillContainerRef.value) return;
  const pill = pillContainerRef.value.querySelector(`[data-pill-index="${idx}"]`);
  if (pill) {
    pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
};
</script>

<template>
  <section class="w-full bg-surface-container-low py-12 lg:py-24 overflow-hidden border-b border-surface-container" id="solutions">
    <div class="w-full px-gutter-mobile lg:px-margin max-w-7xl mx-auto flex flex-col">
      <!-- Section Header -->
      <div
        data-reveal
        class="flex flex-col items-start max-w-3xl mb-8 lg:mb-space-xl opacity-0 translate-y-8 transition-all duration-700 ease-out"
      >
        <div class="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-semibold uppercase mb-space-xs">
          {{ t.solutions.eyebrow }}
        </div>
        <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
          {{ t.solutions.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant mt-2 sm:mt-3">
          {{ t.solutions.subtitle }}
        </p>
      </div>

      <!-- Mobile Tab View -->
      <div class="block lg:hidden space-y-4">
        <div
          ref="pillContainerRef"
          class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none snap-x -mx-gutter-mobile px-gutter-mobile"
        >
          <button
            v-for="(item, idx) in t.solutions.items"
            :key="idx"
            :data-pill-index="idx"
            type="button"
            @click="selectTab(idx)"
            :class="[
              'shrink-0 px-3.5 py-1.5 rounded-full font-label-sm text-xs transition-all font-medium snap-start',
              activeTab === idx
                ? 'bg-primary-container text-on-primary font-bold shadow-md'
                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            ]"
          >
            {{ item.badge }}
          </button>
        </div>

        <div
          ref="mobileCarouselRef"
          @scroll.passive="handleCarouselScroll"
          class="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-gutter-mobile -mx-gutter-mobile px-gutter-mobile scrollbar-none pb-2 items-stretch"
        >
          <div
            v-for="(item, idx) in t.solutions.items"
            :key="idx"
            :data-card-index="idx"
            class="w-[88vw] max-w-[360px] shrink-0 snap-center bg-surface-container-lowest rounded-2xl p-4 sm:p-5 border border-outline-variant/30 shadow-sm flex flex-col justify-between gap-5"
          >
            <div class="space-y-3.5">
              <span class="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-[10px] font-bold uppercase tracking-wider">
                {{ item.tag }}
              </span>
              <h3 class="font-headline-sm text-base text-on-surface font-bold leading-snug">
                {{ item.title }}
              </h3>
              <p class="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                {{ item.description }}
              </p>

              <div class="rounded-xl bg-surface-container-low p-3 space-y-2 border border-outline-variant/20 text-xs">
                <div>
                  <span class="font-label-sm text-[10px] uppercase font-bold text-outline block">
                    {{ t.solutions.situationLabel }}
                  </span>
                  <p class="text-on-surface-variant mt-0.5 leading-snug">{{ item.situation }}</p>
                </div>
                <div class="pt-1.5 border-t border-outline-variant/15">
                  <span class="font-label-sm text-[10px] uppercase font-bold text-primary block">
                    {{ t.solutions.solutionLabel }}
                  </span>
                  <p class="text-on-surface mt-0.5 leading-snug font-medium">{{ item.solution }}</p>
                </div>
              </div>
            </div>

            <!-- Mobile Phone Mockups -->
            <div class="relative flex items-center justify-center py-2 mt-auto">
              <!-- B2B Mockup -->
              <div
                v-if="idx === 0"
                class="relative z-10 w-60 h-[380px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-xl text-slate-100"
              >
                <div class="relative w-full h-full rounded-[20px] bg-slate-950 overflow-hidden flex flex-col justify-between p-3 border border-white/10">
                  <div>
                    <div class="flex items-center justify-between text-[10px] text-slate-400 pb-1.5">
                      <span>14:22</span>
                      <div class="w-12 h-2.5 bg-slate-800 rounded-full"></div>
                      <div class="flex items-center gap-1 text-[11px]">
                        <span class="material-symbols-outlined text-[12px]">signal_cellular_4_bar</span>
                        <span class="material-symbols-outlined text-[12px]">battery_charging_full</span>
                      </div>
                    </div>
                    <div class="flex items-center justify-between py-1 border-b border-slate-800 mb-2">
                      <div class="flex items-center gap-1.5">
                        <div class="w-5 h-5 rounded-md bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-[10px]">V</div>
                        <div>
                          <p class="text-[11px] font-bold text-slate-100 leading-tight">VORTEX INDOTECH</p>
                          <span class="text-[8px] text-slate-400">iot.vortexindotech.co.id</span>
                        </div>
                      </div>
                      <span class="text-[9px] bg-emerald-500/20 text-emerald-300 px-1 py-0.5 rounded font-semibold">White-Label</span>
                    </div>
                    <div class="bg-slate-900/80 p-2 rounded-xl mb-2">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-[9px] text-slate-400">{{ item.mockup?.motorLabel || 'Conveyor Motor' }}</span>
                        <span class="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full font-semibold">{{ item.mockup?.motorStatus || 'Normal' }}</span>
                      </div>
                      <div class="flex items-baseline justify-between">
                        <span class="text-sm font-bold text-slate-100">1,420 <span class="text-[9px] text-slate-400 font-normal">RPM</span></span>
                        <span class="text-[10px] text-emerald-400 font-semibold">14.2 A</span>
                      </div>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5">
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[9px] text-slate-400">Temp</span>
                        <p class="text-xs font-bold text-slate-100">42.8°C</p>
                      </div>
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[9px] text-slate-400">Vibration</span>
                        <p class="text-xs font-bold text-slate-100">1.8 mm/s</p>
                      </div>
                    </div>
                  </div>
                  <div class="p-1.5 bg-slate-900 rounded-lg">
                    <div class="w-full bg-slate-800 rounded-full p-1 flex items-center gap-1.5">
                      <div class="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-[11px]">double_arrow</span>
                      </div>
                      <span class="text-[8px] text-slate-300 truncate">{{ item.mockup?.sliderLabel || 'Slide to confirm control' }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Agri Mockup -->
              <div
                v-else-if="idx === 1"
                class="relative z-10 w-60 h-[380px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-xl text-slate-100"
              >
                <div class="relative w-full h-full rounded-[20px] bg-slate-950 overflow-hidden flex flex-col justify-between p-3 border border-white/10">
                  <div>
                    <div class="flex items-center justify-between text-[10px] text-slate-400 pb-1.5">
                      <span>09:41</span>
                      <div class="w-12 h-2.5 bg-slate-800 rounded-full"></div>
                      <div class="flex items-center gap-1 text-[11px]">
                        <span class="material-symbols-outlined text-[12px]">wifi</span>
                        <span class="material-symbols-outlined text-[12px]">battery_full</span>
                      </div>
                    </div>
                    <div class="flex items-center justify-between py-1">
                      <span class="text-[11px] font-bold text-slate-100">Biofloc Pond #3</span>
                      <span class="text-[8px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-semibold">DO Safe</span>
                    </div>
                    <div class="flex flex-col items-center justify-center p-2 bg-slate-900/90 rounded-xl my-2">
                      <div class="relative w-16 h-16 flex items-center justify-center">
                        <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path class="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                          <path class="text-emerald-400" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="78, 100" stroke-linecap="round" stroke-width="3.5"></path>
                        </svg>
                        <div class="absolute flex flex-col items-center">
                          <span class="text-xs font-bold text-slate-100">5.4</span>
                          <span class="text-[7px] text-emerald-400 font-semibold">mg/L DO</span>
                        </div>
                      </div>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5 mb-2">
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[8px] text-slate-400">Water Temp</span>
                        <p class="text-[11px] font-bold text-slate-100">28.4°C</p>
                      </div>
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[8px] text-slate-400">Feed Stock</span>
                        <p class="text-[11px] font-bold text-slate-100">4 Days</p>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between p-2 bg-slate-900 rounded-lg">
                    <span class="text-[10px] font-semibold text-slate-200">Main Aerator</span>
                    <div class="w-7 h-3.5 bg-emerald-500 rounded-full flex items-center justify-end px-0.5">
                      <div class="w-2.5 h-2.5 bg-slate-950 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Maker Mockup -->
              <div
                v-else
                class="relative z-10 w-60 h-[380px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-xl text-slate-100"
              >
                <div class="relative w-full h-full rounded-[20px] bg-slate-950 overflow-hidden flex flex-col justify-between p-3 border border-white/10">
                  <div>
                    <div class="flex items-center justify-between text-[10px] text-slate-400 pb-1.5">
                      <span>16:48</span>
                      <div class="w-12 h-2.5 bg-slate-800 rounded-full"></div>
                      <div class="flex items-center gap-1 text-[11px]">
                        <span class="material-symbols-outlined text-[12px]">wifi</span>
                        <span class="material-symbols-outlined text-[12px]">battery_full</span>
                      </div>
                    </div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-[11px] font-bold text-slate-100">ESP32_TestBench</span>
                      <span class="text-[8px] bg-emerald-500/20 text-emerald-400 font-semibold px-1.5 py-0.5 rounded">10Hz Stream</span>
                    </div>
                    <div class="bg-slate-900 rounded-lg p-2 text-slate-100 mb-2 border border-slate-800 font-mono text-[9px] space-y-1 text-emerald-300">
                      <div>&gt; topic: lab/bench01</div>
                      <div>&gt; ax: 0.12, ay: -0.98</div>
                      <div class="text-slate-400">&gt; 0 drops (BYOB)</div>
                    </div>
                  </div>
                  <div class="p-1.5 bg-slate-900 rounded-lg flex items-center justify-between">
                    <span class="text-[9px] font-mono text-slate-300">mq_live_948f...a2</span>
                    <span class="material-symbols-outlined text-slate-400 text-[13px]">content_copy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-center items-center gap-1.5 pt-1">
          <span
            v-for="(_, idx) in t.solutions.items"
            :key="idx"
            :class="[
              'h-1.5 rounded-full transition-all duration-300',
              activeTab === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/40'
            ]"
          ></span>
        </div>
      </div>

      <!-- Desktop View -->
      <div class="hidden lg:flex flex-col gap-24">
        <article
          v-for="(item, index) in t.solutions.items"
          :key="index"
          class="grid grid-cols-12 gap-10 items-center"
        >
          <div
            data-reveal
            :class="[
              'col-span-7 flex flex-col items-start opacity-0 translate-y-8 transition-all duration-700 ease-out space-y-5',
              index % 2 === 1 ? 'order-2 pl-6' : 'order-1 pr-6'
            ]"
          >
            <div>
              <span class="font-label-sm text-[11px] uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-md font-bold mb-3 inline-block">
                {{ item.tag }}
              </span>
              <h3 class="font-headline-md text-2xl text-on-surface font-bold leading-tight">
                {{ item.title }}
              </h3>
              <p class="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
                {{ item.description }}
              </p>
            </div>

            <div class="w-full rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 shadow-sm space-y-3">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <span class="font-label-sm text-[10px] uppercase font-bold text-outline block">
                    {{ t.solutions.situationLabel }}
                  </span>
                  <p class="font-body-sm text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {{ item.situation }}
                  </p>
                </div>
                <div>
                  <span class="font-label-sm text-[10px] uppercase font-bold text-primary block">
                    {{ t.solutions.solutionLabel }}
                  </span>
                  <p class="font-body-sm text-xs text-on-surface font-medium mt-1 leading-relaxed">
                    {{ item.solution }}
                  </p>
                </div>
              </div>
              <div class="pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs">
                <span class="font-label-sm text-[10px] uppercase font-bold text-primary-container">
                  {{ t.solutions.benefitLabel }}
                </span>
                <span class="font-semibold text-on-surface">{{ item.benefit }}</span>
              </div>
            </div>

            <div class="space-y-2 w-full pt-1">
              <div
                v-for="(feat, idx) in item.features"
                :key="idx"
                class="flex items-start gap-2.5 text-xs text-on-surface"
              >
                <span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5" style="font-variation-settings: 'FILL' 1;">
                  check_circle
                </span>
                <span>
                  <strong class="font-semibold">{{ feat.title }}:</strong> {{ feat.description }}
                  <code v-if="feat.code" class="font-mono text-[10px] bg-surface-container px-1.5 py-0.5 rounded ml-1 text-primary">
                    {{ feat.code }}
                  </code>
                </span>
              </div>
            </div>
          </div>

          <div
            data-reveal
            :class="[
              'col-span-5 relative flex items-center justify-center py-4 opacity-0 transition-all duration-1000 ease-out',
              index % 2 === 1 ? 'order-1 -translate-x-12' : 'order-2 translate-x-12'
            ]"
          >
            <div
              :class="[
                'absolute w-[82%] h-52 bg-primary-container rounded-2xl -z-0 opacity-80 shadow-lg',
                index % 2 === 1 ? 'rotate-2' : '-rotate-2'
              ]"
            ></div>

            <div class="relative z-10 w-72 h-[520px] rounded-[36px] bg-slate-900 p-2.5 flex flex-col border-2 border-slate-600/90 shadow-2xl text-slate-100">
              <div class="relative w-full h-full rounded-[26px] bg-slate-950 overflow-hidden flex flex-col justify-between p-4 border border-white/10">
                <div v-if="index === 0">
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-2">
                    <span>14:22</span>
                    <div class="w-14 h-2.5 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[11px]">
                      <span class="material-symbols-outlined text-[13px]">signal_cellular_4_bar</span>
                      <span class="material-symbols-outlined text-[13px]">battery_charging_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-1.5 border-b border-slate-800 mb-3">
                    <div class="flex items-center gap-2">
                      <div class="w-6 h-6 rounded-md bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-xs">V</div>
                      <div>
                        <p class="font-label-md text-xs font-bold text-slate-100">VORTEX INDOTECH</p>
                        <span class="text-[9px] text-slate-400">iot.vortexindotech.co.id</span>
                      </div>
                    </div>
                    <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-semibold">White-Label</span>
                  </div>
                  <div class="bg-slate-900/80 p-2.5 rounded-xl mb-3">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs text-slate-400">{{ item.mockup?.motorLabel || 'Conveyor Motor' }}</span>
                      <span class="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">{{ item.mockup?.motorStatus || 'Normal' }}</span>
                    </div>
                    <div class="flex items-baseline justify-between">
                      <span class="text-base font-bold text-slate-100">1,420 <span class="text-xs text-slate-400 font-normal">RPM</span></span>
                      <span class="text-xs text-emerald-400 font-semibold">Amp: 14.2 A</span>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-3">
                    <div class="p-2.5 bg-slate-900/80 rounded-xl">
                      <span class="text-[10px] text-slate-400">Bearing Temp</span>
                      <p class="text-sm font-bold text-slate-100">42.8°C</p>
                    </div>
                    <div class="p-2.5 bg-slate-900/80 rounded-xl">
                      <span class="text-[10px] text-slate-400">RMS Vibration</span>
                      <p class="text-sm font-bold text-slate-100">1.8 mm/s</p>
                    </div>
                  </div>
                </div>

                <div v-else-if="index === 1">
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-2">
                    <span>09:41</span>
                    <div class="w-14 h-2.5 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[11px]">
                      <span class="material-symbols-outlined text-[13px]">wifi</span>
                      <span class="material-symbols-outlined text-[13px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-1">
                    <span class="text-xs font-bold text-slate-100">Biofloc Pond #3</span>
                    <span class="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-semibold">24/7 Alarm</span>
                  </div>
                  <span class="text-[10px] text-slate-400 mb-2 block">Aquaculture Unit · Block B</span>
                  <div class="flex flex-col items-center justify-center p-3 bg-slate-900/90 rounded-2xl mb-3">
                    <div class="relative w-24 h-24 flex items-center justify-center">
                      <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path class="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                        <path class="text-emerald-400" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="78, 100" stroke-linecap="round" stroke-width="3.5"></path>
                      </svg>
                      <div class="absolute flex flex-col items-center">
                        <span class="text-lg font-bold text-slate-100">5.4</span>
                        <span class="text-[9px] text-emerald-400 font-semibold">mg/L DO</span>
                      </div>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-3">
                    <div class="p-2.5 bg-slate-900/80 rounded-xl">
                      <span class="text-[10px] text-slate-400">Water Temp</span>
                      <p class="text-xs font-bold text-slate-100">28.4°C</p>
                    </div>
                    <div class="p-2.5 bg-slate-900/80 rounded-xl">
                      <span class="text-[10px] text-slate-400">Feed Stock</span>
                      <p class="text-xs font-bold text-slate-100">4 Days</p>
                    </div>
                  </div>
                </div>

                <div v-else>
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-2">
                    <span>16:48</span>
                    <div class="w-14 h-2.5 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[11px]">
                      <span class="material-symbols-outlined text-[13px]">wifi</span>
                      <span class="material-symbols-outlined text-[13px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-bold text-slate-100">Lab_ESP32_Bench</span>
                    <span class="text-[10px] bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded">BYOB Active</span>
                  </div>
                  <div class="bg-slate-900 rounded-xl p-3 text-slate-100 mb-3 border border-slate-800 font-mono text-[10px] space-y-1.5 text-emerald-300">
                    <div class="flex justify-between text-slate-500 text-[9px] border-b border-slate-800 pb-1">
                      <span>BUFFER STREAM</span>
                      <span class="text-emerald-400 font-bold">10Hz</span>
                    </div>
                    <div>&gt; topic: user/lab/bench01</div>
                    <div>&gt; ax: 0.12, ay: -0.98</div>
                    <div class="text-slate-400">&gt; status: 0 frame drops</div>
                  </div>
                </div>

                <div class="p-2.5 bg-slate-900 rounded-xl mt-auto">
                  <div v-if="index === 0" class="w-full bg-slate-800 rounded-full p-1 flex items-center gap-2">
                    <div class="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
                      <span class="material-symbols-outlined text-[12px]">double_arrow</span>
                    </div>
                    <span class="text-[10px] text-slate-300 truncate">{{ item.mockup?.sliderLabel || 'Slide to confirm' }}</span>
                  </div>
                  <div v-else-if="index === 1" class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-slate-200">Emergency Aerator</span>
                    <div class="w-8 h-4 bg-emerald-500 rounded-full flex items-center justify-end px-0.5">
                      <div class="w-3 h-3 bg-slate-950 rounded-full"></div>
                    </div>
                  </div>
                  <div v-else class="flex items-center justify-between">
                    <span class="font-mono text-[10px] text-slate-300">mq_live_948f...a2</span>
                    <span class="material-symbols-outlined text-slate-400 text-[16px]">content_copy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>