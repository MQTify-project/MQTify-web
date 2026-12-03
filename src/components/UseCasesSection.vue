<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();

const activeTab = ref(0);
const mobileCarouselRef = ref(null);
const pillContainerRef = ref(null);

// Click Tab -> Scroll Mobile Carousel & Scroll Pill into View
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

// Touch / Mouse Swipe -> Update Active Pill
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
  <section class="w-full bg-surface-container-low py-8 sm:py-12 lg:py-24 overflow-hidden" id="use-cases">
    <div class="w-full px-gutter-mobile lg:px-margin max-w-7xl mx-auto flex flex-col">
      <!-- Section Header -->
      <div
        data-reveal
        class="flex flex-col items-start max-w-3xl mb-6 lg:mb-space-xl opacity-0 translate-y-8 transition-all duration-700 ease-out"
      >
        <div class="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-semibold uppercase mb-space-xs">
          {{ t.useCases.eyebrow }}
        </div>
        <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
          {{ t.useCases.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant mt-2 sm:mt-4">
          {{ t.useCases.subtitle }}
        </p>
      </div>

      <!-- ============================================================ -->
      <!-- MOBILE VIEW (< lg): Clickable Pills + Swipeable Full Cards   -->
      <!-- ============================================================ -->
      <div class="block lg:hidden space-y-4">
        <!-- Clickable Pill Tab Bar -->
        <div
          ref="pillContainerRef"
          class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none snap-x -mx-gutter-mobile px-gutter-mobile"
        >
          <button
            v-for="(item, idx) in t.useCases.items"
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

        <!-- Horizontal Swipeable Carousel (Card: Content on top + Mockup inside) -->
        <div
          ref="mobileCarouselRef"
          @scroll.passive="handleCarouselScroll"
          class="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-gutter-mobile -mx-gutter-mobile px-gutter-mobile scrollbar-none pb-2 items-stretch"
        >
          <div
            v-for="(item, idx) in t.useCases.items"
            :key="idx"
            :data-card-index="idx"
            class="w-[86vw] max-w-[360px] shrink-0 snap-center bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/30 shadow-sm flex flex-col justify-between gap-5"
          >
            <!-- Card Copy -->
            <div class="space-y-3">
              <span class="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-[10px] font-bold uppercase tracking-wider">
                {{ item.badge }}
              </span>
              <h3 class="font-headline-sm text-base text-on-surface font-bold leading-snug">
                {{ item.title }}
              </h3>
              <p class="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                {{ item.description }}
              </p>
              <div class="space-y-2 pt-1">
                <div
                  v-for="(feat, fIdx) in item.features"
                  :key="fIdx"
                  class="flex items-start gap-2 text-xs"
                >
                  <span
                    class="material-symbols-outlined text-primary shrink-0 text-[18px] mt-0.5"
                    style="font-variation-settings: 'FILL' 1;"
                  >
                    check_circle
                  </span>
                  <span class="text-on-surface leading-tight">
                    <strong class="font-semibold text-on-surface">{{ feat.title }}:</strong>
                    {{ feat.description }}
                    <code v-if="feat.code" class="font-mono text-[10px] bg-surface-container px-1.5 py-0.5 rounded ml-1 text-primary">
                      {{ feat.code }}
                    </code>
                  </span>
                </div>
              </div>
            </div>

            <!-- Integrated Phone Mockup -->
            <div class="relative flex items-center justify-center py-2 mt-auto">
              <div class="absolute w-[85%] h-36 bg-primary-container/20 rounded-2xl -rotate-2 -z-0"></div>

              <!-- Mockup 0: B2B -->
              <div
                v-if="idx === 0"
                class="relative z-10 w-60 h-[390px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_15px_30px_rgba(0,0,0,0.5)] text-slate-100"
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
                    <div class="bg-slate-900/80 p-2 rounded-xl flex items-center justify-between mb-2">
                      <div class="flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-slate-400 text-[14px]">apartment</span>
                        <span class="text-[11px] font-medium text-slate-200 truncate">{{ item.mockup?.plantName || 'Plant 2 · Line A' }}</span>
                      </div>
                      <span class="material-symbols-outlined text-slate-400 text-[14px]">expand_more</span>
                    </div>
                    <div class="bg-slate-900 p-2 rounded-xl mb-2">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-[9px] text-slate-400">{{ item.mockup?.motorLabel || 'Conveyor Motor' }}</span>
                        <span class="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full font-semibold">{{ item.mockup?.motorStatus || 'Normal' }}</span>
                      </div>
                      <div class="flex items-baseline justify-between">
                        <span class="text-sm font-bold text-slate-100">1,420 <span class="text-[9px] text-slate-400 font-normal">RPM</span></span>
                        <span class="text-[10px] text-emerald-400 font-semibold">14.2 A</span>
                      </div>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5 mb-2">
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[9px] text-slate-400">{{ item.mockup?.tempLabel || 'Temp' }}</span>
                        <p class="text-xs font-bold text-slate-100">42.8°C</p>
                      </div>
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[9px] text-slate-400">{{ item.mockup?.vibLabel || 'Vib' }}</span>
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

              <!-- Mockup 1: Agri -->
              <div
                v-else-if="idx === 1"
                class="relative z-10 w-60 h-[390px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_15px_30px_rgba(0,0,0,0.5)] text-slate-100"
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
                      <span class="text-[11px] font-bold text-slate-100">Biofloc Tank #3</span>
                      <span class="material-symbols-outlined text-emerald-400 text-[14px]">more_vert</span>
                    </div>
                    <span class="text-[9px] text-slate-400 mb-1.5 block">Aquaculture Unit · Block B</span>
                    <div class="flex flex-col items-center justify-center p-2 bg-slate-900/90 rounded-xl mb-2">
                      <div class="relative w-16 h-16 flex items-center justify-center">
                        <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path class="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                          <path class="text-emerald-400" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="78, 100" stroke-linecap="round" stroke-width="3.5"></path>
                        </svg>
                        <div class="absolute flex flex-col items-center">
                          <span class="text-xs font-bold text-slate-100">78%</span>
                          <span class="text-[7px] text-emerald-400 font-semibold">Radar</span>
                        </div>
                      </div>
                      <div class="flex items-center gap-1 text-emerald-400 text-[8px] mt-1">
                        <span class="material-symbols-outlined text-[11px]">notifications_active</span> Alarm 24/7 Active
                      </div>
                    </div>
                    <div class="grid grid-cols-2 gap-1.5 mb-2">
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[8px] text-slate-400">Moisture</span>
                        <p class="text-[11px] font-bold text-slate-100">68.4%</p>
                      </div>
                      <div class="p-1.5 bg-slate-900/80 rounded-lg">
                        <span class="text-[8px] text-slate-400">Feed Stock</span>
                        <p class="text-[11px] font-bold text-slate-100">4 Days</p>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between p-2 bg-slate-900 rounded-lg mt-auto">
                    <span class="text-[10px] font-semibold text-slate-200">Main Aerator</span>
                    <div class="w-7 h-3.5 bg-emerald-500 rounded-full flex items-center justify-end px-0.5">
                      <div class="w-2.5 h-2.5 bg-slate-950 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Mockup 2: Maker -->
              <div
                v-else
                class="relative z-10 w-60 h-[390px] rounded-[28px] bg-slate-900 p-2 border-2 border-slate-600/90 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_15px_30px_rgba(0,0,0,0.5)] text-slate-100"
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
                    <div class="flex items-center justify-between mb-1.5">
                      <span class="text-[11px] font-bold text-slate-100">Lab_Node_01</span>
                      <span class="text-[8px] bg-emerald-500/20 text-emerald-400 font-semibold px-1.5 py-0.5 rounded">ESP32 Online</span>
                    </div>
                    <div class="bg-slate-900 rounded-lg p-2 text-slate-100 mb-2 border border-slate-800">
                      <div class="flex items-center justify-between text-slate-400 text-[8px] pb-1 border-b border-slate-800">
                        <span>LIVE BUFFER</span>
                        <span class="text-emerald-400 font-semibold">10Hz</span>
                      </div>
                      <div class="space-y-0.5 font-mono text-[9px] pt-1 text-emerald-300">
                        <div>&gt; topic: lab/node01</div>
                        <div>&gt; ax: 0.12, ay: -0.98</div>
                        <div class="text-slate-400">&gt; 0 drops</div>
                      </div>
                    </div>
                    <div class="bg-slate-900/80 p-2 rounded-lg mb-2 flex items-center justify-between">
                      <span class="text-[10px] font-semibold text-slate-200">Cloud Sync</span>
                      <span class="material-symbols-outlined text-emerald-400 text-[14px]">cloud_done</span>
                    </div>
                  </div>
                  <div class="p-1.5 bg-slate-900 rounded-lg flex items-center justify-between mt-auto">
                    <span class="text-[9px] font-mono text-slate-300">mq_live_948f...a2</span>
                    <span class="material-symbols-outlined text-slate-400 text-[13px]">content_copy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Carousel Dots Indicator for Mobile -->
        <div class="flex justify-center items-center gap-1.5 pt-1">
          <span
            v-for="(_, idx) in t.useCases.items"
            :key="idx"
            :class="[
              'h-1.5 rounded-full transition-all duration-300',
              activeTab === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/40'
            ]"
          ></span>
        </div>
      </div>

      <!-- ============================================================ -->
      <!-- DESKTOP VIEW (>= lg): Full Alternating 2-Column Zigzag Layout -->
      <!-- ============================================================ -->
      <div class="hidden lg:flex flex-col gap-24">
        <article
          v-for="(item, index) in t.useCases.items"
          :key="index"
          class="grid grid-cols-12 gap-space-lg items-center"
        >
          <!-- Left Text Column (or Right if odd) -->
          <div
            data-reveal
            :class="[
              'col-span-6 flex flex-col items-start opacity-0 translate-y-8 transition-all duration-700 ease-out',
              index % 2 === 1 ? 'order-2 pl-8' : 'order-1 pr-8'
            ]"
          >
            <span class="font-label-sm text-label-sm uppercase tracking-widest text-primary bg-primary-fixed/30 px-3 py-1 rounded-md font-semibold mb-space-sm">
              {{ item.badge }}
            </span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-space-sm font-semibold">
              {{ item.title }}
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              {{ item.description }}
            </p>
            <div class="flex flex-col gap-space-sm w-full mb-space-lg">
              <div
                v-for="(feat, idx) in item.features"
                :key="idx"
                class="flex items-start gap-space-sm"
              >
                <span
                  class="material-symbols-outlined text-primary shrink-0 text-[20px] mt-0.5"
                  style="font-variation-settings: 'FILL' 1;"
                >
                  check_circle
                </span>
                <span class="font-body-sm text-body-sm text-on-surface">
                  <strong class="font-semibold">{{ feat.title }}:</strong>
                  {{ feat.description }}
                  <code v-if="feat.code" class="font-mono text-xs bg-surface-container px-1.5 py-0.5 rounded ml-1 text-primary">
                    {{ feat.code }}
                  </code>
                </span>
              </div>
            </div>
          </div>

          <!-- Mockup Display Column -->
          <div
            data-reveal
            :class="[
              'col-span-6 relative flex items-center justify-center py-6 opacity-0 transition-all duration-1000 ease-out',
              index % 2 === 1 ? 'order-1 -translate-x-12' : 'order-2 translate-x-12'
            ]"
          >
            <div
              :class="[
                'absolute w-[80%] h-48 bg-primary-container rounded-2xl -z-0 opacity-90 shadow-xl',
                index % 2 === 1 ? 'rotate-2' : '-rotate-2'
              ]"
            ></div>
            <div class="relative z-10 w-72 md:w-80 h-[560px] rounded-[38px] bg-slate-900 p-3 flex flex-col border-2 border-slate-600/90 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_20px_50px_rgba(0,0,0,0.6)] text-slate-100">
              <div class="relative w-full h-full rounded-[28px] bg-slate-950 overflow-hidden flex flex-col justify-between p-5 border border-white/10">
                <!-- B2B Mockup Desktop -->
                <div v-if="index === 0">
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-3">
                    <span>14:22</span>
                    <div class="w-16 h-3 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">signal_cellular_4_bar</span>
                      <span class="material-symbols-outlined text-[14px]">battery_charging_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-2 border-b border-slate-800 mb-3">
                    <div class="flex items-center gap-2">
                      <div class="w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-xs">V</div>
                      <div>
                        <p class="font-label-md text-xs font-bold text-slate-100">VORTEX INDOTECH</p>
                        <span class="text-[10px] text-slate-400">iot.vortexindotech.co.id</span>
                      </div>
                    </div>
                    <span class="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-semibold">White-Label</span>
                  </div>
                  <div class="bg-slate-900/80 p-2.5 rounded-xl flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-slate-400 text-[18px]">apartment</span>
                      <span class="text-xs font-medium text-slate-200">{{ item.mockup?.plantName || 'Plant 2 · Line A' }}</span>
                    </div>
                    <span class="material-symbols-outlined text-slate-400 text-[18px]">expand_more</span>
                  </div>
                  <div class="bg-slate-900 p-3 rounded-xl mb-3">
                    <div class="flex items-center justify-between mb-1.5">
                      <span class="text-xs text-slate-400">{{ item.mockup?.motorLabel || 'Conveyor Motor' }}</span>
                      <span class="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">{{ item.mockup?.motorStatus || 'Normal' }}</span>
                    </div>
                    <div class="flex items-baseline justify-between">
                      <span class="text-lg font-bold text-slate-100">1,420 <span class="text-xs text-slate-400 font-normal">RPM</span></span>
                      <span class="text-xs text-emerald-400 font-semibold">Amp: 14.2 A</span>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-3">
                    <div class="p-3 bg-slate-900/80 rounded-xl">
                      <span class="text-xs text-slate-400">{{ item.mockup?.tempLabel || 'Bearing Temp' }}</span>
                      <p class="text-sm font-bold text-slate-100">42.8°C</p>
                    </div>
                    <div class="p-3 bg-slate-900/80 rounded-xl">
                      <span class="text-xs text-slate-400">{{ item.mockup?.vibLabel || 'RMS Vibration' }}</span>
                      <p class="text-sm font-bold text-slate-100">1.8 mm/s</p>
                    </div>
                  </div>
                </div>

                <!-- Agri Mockup Desktop -->
                <div v-else-if="index === 1">
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-3">
                    <span>09:41</span>
                    <div class="w-16 h-3 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">wifi</span>
                      <span class="material-symbols-outlined text-[14px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between py-1">
                    <span class="text-sm font-bold text-slate-100">Biofloc Tank #3</span>
                    <span class="material-symbols-outlined text-emerald-400 text-[18px]">more_vert</span>
                  </div>
                  <span class="text-xs text-slate-400 mb-3 block">Aquaculture Unit · Block B</span>
                  <div class="flex flex-col items-center justify-center p-3 bg-slate-900/90 rounded-2xl mb-3">
                    <div class="relative w-28 h-28 flex items-center justify-center">
                      <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path class="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                        <path class="text-emerald-400" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="78, 100" stroke-linecap="round" stroke-width="3.5"></path>
                      </svg>
                      <div class="absolute flex flex-col items-center">
                        <span class="text-xl font-bold text-slate-100">78%</span>
                        <span class="text-[10px] text-emerald-400 font-semibold">Water Radar</span>
                      </div>
                    </div>
                    <div class="flex items-center gap-1 text-emerald-400 text-xs mt-1">
                      <span class="material-symbols-outlined text-[14px]">notifications_active</span> Alarm 24/7 Active
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-2 mb-3">
                    <div class="p-3 bg-slate-900/80 rounded-xl">
                      <span class="text-xs text-slate-400">Moisture</span>
                      <p class="text-sm font-bold text-slate-100">68.4%</p>
                    </div>
                    <div class="p-3 bg-slate-900/80 rounded-xl">
                      <span class="text-xs text-slate-400">Feed Stock</span>
                      <p class="text-sm font-bold text-slate-100">4 Days</p>
                    </div>
                  </div>
                </div>

                <!-- Maker Mockup Desktop -->
                <div v-else>
                  <div class="flex items-center justify-between text-xs text-slate-400 pb-3">
                    <span>16:48</span>
                    <div class="w-16 h-3 bg-slate-800 rounded-full"></div>
                    <div class="flex items-center gap-1 text-[13px]">
                      <span class="material-symbols-outlined text-[14px]">wifi</span>
                      <span class="material-symbols-outlined text-[14px]">battery_full</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-sm font-bold text-slate-100">Lab_Node_01</span>
                    <span class="text-xs bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded">ESP32 Online</span>
                  </div>
                  <div class="bg-slate-900 rounded-xl p-3 text-slate-100 mb-3 border border-slate-800">
                    <div class="flex items-center justify-between text-slate-400 text-[10px] pb-1 border-b border-slate-800">
                      <span>LIVE BUFFER</span>
                      <span class="text-emerald-400 font-semibold">10Hz Stream</span>
                    </div>
                    <div class="space-y-1 font-mono text-xs pt-1.5 text-emerald-300">
                      <div>&gt; topic: user/lab/node01</div>
                      <div>&gt; ax: 0.12, ay: -0.98</div>
                      <div class="text-slate-400">&gt; status: 0 frame drops</div>
                    </div>
                  </div>
                  <div class="bg-slate-900/80 p-3 rounded-xl mb-3 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-emerald-400 text-[18px]">sync</span>
                      <span class="text-xs font-semibold text-slate-200">Cloud Backup &amp; Sync</span>
                    </div>
                    <span class="material-symbols-outlined text-emerald-400 text-[16px]">cloud_done</span>
                  </div>
                </div>

                <!-- Bottom Bar -->
                <div class="p-3 bg-slate-900 rounded-xl mt-auto">
                  <div v-if="index === 0" class="w-full bg-slate-800 rounded-full p-1 flex items-center gap-2">
                    <div class="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
                      <span class="material-symbols-outlined text-[14px]">double_arrow</span>
                    </div>
                    <span class="text-xs text-slate-300 truncate">{{ item.mockup?.sliderLabel || 'Slide to confirm' }}</span>
                  </div>
                  <div v-else-if="index === 1" class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-slate-200">Main Aerator</span>
                    <div class="w-9 h-5 bg-emerald-500 rounded-full flex items-center justify-end px-0.5">
                      <div class="w-3.5 h-3.5 bg-slate-950 rounded-full"></div>
                    </div>
                  </div>
                  <div v-else class="flex items-center justify-between">
                    <span class="font-mono text-xs text-slate-300">mq_live_948f...a2</span>
                    <span class="material-symbols-outlined text-slate-400 text-[18px]">content_copy</span>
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