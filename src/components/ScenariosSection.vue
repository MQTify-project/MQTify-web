<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
const activeIndex = ref(0);

const handleScroll = (e) => {
  const container = e.target;
  const card = container.querySelector('[data-scenario-card]');
  if (!card) return;
  const cardWidth = card.offsetWidth + 12;
  activeIndex.value = Math.max(0, Math.round(container.scrollLeft / cardWidth));
};
</script>

<template>
  <section class="w-full bg-surface py-8 sm:py-12 lg:py-24 border-b border-surface-container" id="scenarios">
    <div class="w-full px-gutter-mobile lg:px-margin max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center max-w-3xl mx-auto mb-8 lg:mb-14">
        <div class="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary-container font-semibold uppercase mb-space-xs">
          {{ t.scenarios.eyebrow }}
        </div>
        <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
          {{ t.scenarios.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant mt-3">
          {{ t.scenarios.subtitle }}
        </p>
      </div>

      <div class="space-y-3">
        <div
          @scroll.passive="handleScroll"
          class="flex lg:grid lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-space-lg overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory scroll-px-4 -mx-gutter-mobile px-gutter-mobile lg:mx-0 lg:px-0 lg:scroll-px-0 scrollbar-none items-stretch"
        >
          <article
            v-for="item in t.scenarios.items"
            :key="item.id"
            data-scenario-card
            class="w-[82vw] max-w-[340px] sm:w-[320px] lg:w-auto shrink-0 snap-start flex flex-col justify-between bg-surface-container-lowest rounded-2xl p-4 sm:p-space-lg shadow-sm border border-surface-container hover:shadow-md transition-all"
          >
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="font-label-sm text-label-sm uppercase tracking-wider text-primary-container bg-primary-fixed/60 px-3 py-1 rounded-md font-semibold">
                  {{ item.tag }}
                </span>
                <span class="material-symbols-outlined text-primary-container text-[24px]">{{ item.icon }}</span>
              </div>
              <h3 class="font-headline-sm text-headline-sm text-on-surface mb-4">
                {{ item.title }}
              </h3>
              <div class="space-y-4 font-body-sm text-body-sm">
                <div>
                  <span class="font-label-sm text-label-sm uppercase text-outline block mb-1">
                    {{ t.scenarios.situationLabel }}
                  </span>
                  <p class="text-on-surface-variant leading-relaxed">
                    {{ item.situation }}
                  </p>
                </div>
                <div>
                  <span class="font-label-sm text-label-sm uppercase text-outline block mb-1">
                    {{ t.scenarios.solutionLabel }}
                  </span>
                  <p class="text-on-surface leading-relaxed">
                    {{ item.solution }}
                  </p>
                </div>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-surface-container">
              <span class="font-label-sm text-label-sm uppercase text-primary-container font-semibold block mb-1">
                {{ t.scenarios.benefitLabel }}
              </span>
              <p class="font-body-sm text-body-sm font-medium text-on-surface">
                {{ item.benefit }}
              </p>
            </div>
          </article>
        </div>

        <!-- Mobile Carousel Dots Indicator -->
        <div class="flex lg:hidden justify-center items-center gap-1.5 pt-1">
          <span
            v-for="(_, idx) in t.scenarios.items"
            :key="idx"
            :class="[
              'h-1.5 rounded-full transition-all duration-300',
              activeIndex === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant/40'
            ]"
          ></span>
        </div>
      </div>
    </div>
  </section>
</template>
