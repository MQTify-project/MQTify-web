<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';
import { usePlanSelection } from '../composables/usePlanSelection';

const { t } = useLocale();
const { selectPlan } = usePlanSelection();
const isAnnual = ref(false);

const activeRow1 = ref(0);
const activeRow2 = ref(0);

const handleSelect = (tierName) => {
  selectPlan(tierName, isAnnual.value ? 'yearly' : 'monthly');
};

const handleScroll = (e, setIndex) => {
  const container = e.target;
  const scrollLeft = container.scrollLeft;
  const card = container.querySelector('article');
  if (!card) return;
  const cardWidth = card.offsetWidth + 12; // card width + gap
  const nextIndex = Math.max(0, Math.round(scrollLeft / cardWidth));
  setIndex(nextIndex);
};
</script>

<template>
  <section id="pricing" class="bg-cover bg-center py-10 lg:py-24 px-gutter-mobile lg:px-margin overflow-hidden">
    <div class="max-w-7xl mx-auto space-y-8 lg:space-y-space-xl">
      <!-- Section Header -->
      <div data-reveal class="max-w-3xl mx-auto text-center space-y-2 opacity-0 translate-y-8 transition-all duration-700 ease-out">
        <span class="font-label-md text-xs sm:text-label-md uppercase text-primary font-semibold">
          {{ t.pricing.eyebrow }}
        </span>
        <h2 class="font-headline-lg text-2xl sm:text-headline-lg text-on-surface font-bold">
          {{ t.pricing.title }}
        </h2>
        <p class="font-body-md text-xs sm:text-body-md text-on-surface-variant max-w-xl mx-auto">
          {{ t.pricing.subtitle }}
        </p>

        <!-- Billing Toggle -->
        <div class="pt-2 flex justify-center">
          <div class="inline-flex items-center p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm" role="group">
            <button
              type="button"
              @click="isAnnual = false"
              :class="[
                'font-label-md text-xs sm:text-sm px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all',
                !isAnnual ? 'bg-primary-container text-on-primary font-semibold shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
              ]"
            >
              {{ t.pricing.billing.monthly }}
            </button>
            <button
              type="button"
              @click="isAnnual = true"
              :class="[
                'font-label-md text-xs sm:text-sm px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all',
                isAnnual ? 'bg-primary-container text-on-primary font-semibold shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
              ]"
            >
              {{ t.pricing.billing.yearly }}
            </button>
          </div>
        </div>
      </div>

      <!-- Row 1 Carousel (Cards peek from the right edge on mobile) -->
      <div
        data-reveal
        class="space-y-3 opacity-0 translate-y-8 transition-all duration-700 ease-out"
      >
        <div 
          @scroll.passive="(e) => handleScroll(e, (val) => activeRow1 = val)"
          class="flex lg:grid lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-space-lg overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory scroll-px-4 -mx-gutter-mobile px-gutter-mobile lg:mx-0 lg:px-0 lg:scroll-px-0 scrollbar-none items-stretch"
        >
          <article
            v-for="tier in t.pricing.row1"
            :key="tier.id"
            :class="[
              'w-[82vw] max-w-[340px] sm:w-[320px] lg:w-auto shrink-0 snap-start rounded-2xl p-4 sm:p-space-lg flex flex-col justify-between gap-4 transition-all duration-300 lg:hover:-translate-y-1',
              tier.highlighted
                ? 'bg-surface-container-lowest border-2 border-primary-container shadow-xl ring-1 ring-primary-container/20'
                : 'bg-surface-container-lowest border border-outline-variant/30 shadow-sm hover:shadow-md'
            ]"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-headline-sm text-lg sm:text-headline-sm text-on-surface font-bold">
                  {{ tier.name }}
                </h3>
                <span
                  v-if="tier.badge"
                  class="px-2 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-[10px] font-semibold uppercase tracking-wider"
                >
                  {{ tier.badge }}
                </span>
              </div>

              <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant leading-relaxed break-words">
                {{ tier.description }}
              </p>

              <div>
                <div class="flex items-baseline gap-1">
                  <span class="font-headline-lg text-2xl sm:text-headline-lg text-on-surface font-extrabold">
                    {{ isAnnual ? tier.yearlyPrice : tier.monthlyPrice }}
                  </span>
                  <span v-if="!tier.contactOnly" class="font-body-sm text-xs text-on-surface-variant">
                    {{ isAnnual ? t.pricing.billing.perYear : t.pricing.billing.perMonth }}
                  </span>
                </div>
                <p v-if="isAnnual && !tier.contactOnly" class="font-label-sm text-[11px] text-primary font-semibold mt-0.5">
                  {{ t.pricing.billing.billedYearly }}
                </p>
              </div>

              <!-- Device Limits Box -->
              <div class="rounded-xl bg-surface-container-low p-2.5 sm:p-3 space-y-0.5 border border-outline-variant/20">
                <p class="font-label-md text-xs sm:text-sm text-on-surface font-semibold">{{ tier.limits.devices }}</p>
                <p class="font-body-sm text-[11px] text-on-surface-variant">{{ tier.limits.retention }}</p>
              </div>

              <!-- Features list -->
              <ul class="space-y-2 text-xs sm:text-body-sm">
                <li v-for="feat in tier.features" :key="feat" class="flex items-start gap-2 text-on-surface leading-tight">
                  <span class="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">check</span>
                  <span class="break-words">{{ feat }}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              @click="handleSelect(tier.name)"
              :class="[
                'w-full inline-flex items-center justify-center font-label-md text-xs sm:text-sm py-3 px-4 rounded-xl transition-all font-semibold mt-2',
                tier.highlighted
                  ? 'bg-primary-container text-on-primary shadow-md hover:bg-primary'
                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
              ]"
            >
              {{ tier.cta }}
            </button>
          </article>
        </div>

        <!-- Mobile Carousel Dots Indicator -->
        <div class="flex lg:hidden justify-center items-center gap-1.5 pt-1">
          <span
            v-for="(_, idx) in t.pricing.row1"
            :key="idx"
            :class="[
              'h-1.5 rounded-full transition-all duration-300',
              activeRow1 === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/40'
            ]"
          ></span>
        </div>
      </div>

      <!-- Row 2 (Free & Standalone Broker) -->
      <div
        data-reveal
        class="space-y-3 pt-2 opacity-0 translate-y-8 transition-all duration-700 delay-300 ease-out"
      >
        <div
          @scroll.passive="(e) => handleScroll(e, (val) => activeRow2 = val)"
          class="flex lg:grid lg:grid-cols-2 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory scroll-px-4 -mx-gutter-mobile px-gutter-mobile lg:mx-0 lg:px-0 lg:scroll-px-0 scrollbar-none items-stretch"
        >
          <article
            v-for="tier in t.pricing.row2"
            :key="tier.id"
            class="w-[82vw] max-w-[340px] sm:w-[320px] lg:w-auto shrink-0 snap-start rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-4 sm:p-space-lg flex flex-col justify-between gap-4 shadow-sm"
          >
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-headline-sm text-base sm:text-headline-sm text-on-surface font-bold">
                  {{ tier.name }}
                </h3>
                <span class="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-[11px] font-semibold">
                  {{ tier.price ? tier.price : (isAnnual ? `${tier.yearlyPrice}${t.pricing.billing.perYear}` : `${tier.monthlyPrice}${t.pricing.billing.perMonth}`) }}
                </span>
              </div>
              <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant leading-relaxed break-words">
                {{ tier.description }}
              </p>
              <p class="font-label-sm text-xs text-primary font-semibold">
                {{ tier.limits }}
              </p>
              <ul class="space-y-1.5 text-xs sm:text-body-sm pt-1">
                <li v-for="feat in tier.features" :key="feat" class="flex items-start gap-2 text-on-surface leading-tight">
                  <span class="material-symbols-outlined text-[15px] text-primary shrink-0 mt-0.5">check</span>
                  <span class="break-words">{{ feat }}</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              @click="handleSelect(tier.name)"
              class="w-full sm:w-auto self-start inline-flex items-center justify-center font-label-md text-xs sm:text-sm bg-surface-container text-on-surface hover:bg-surface-container-high px-4 py-2.5 rounded-xl transition-colors font-semibold mt-2"
            >
              {{ tier.cta }}
            </button>
          </article>
        </div>

        <!-- Mobile Dots Indicator Row 2 -->
        <div class="flex lg:hidden justify-center items-center gap-1.5 pt-1">
          <span
            v-for="(_, idx) in t.pricing.row2"
            :key="idx"
            :class="[
              'h-1.5 rounded-full transition-all duration-300',
              activeRow2 === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/40'
            ]"
          ></span>
        </div>
      </div>
    </div>
  </section>
</template>
