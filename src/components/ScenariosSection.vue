<script setup>
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
</script>

<template>
  <section class="w-full bg-surface py-space-xl lg:py-28 border-b border-surface-container" id="scenarios">
    <div class="w-full px-gutter-mobile lg:px-margin max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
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

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
        <div
          v-for="item in t.scenarios.items"
          :key="item.id"
          class="flex flex-col justify-between bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-surface-container hover:shadow-md transition-all"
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
                <p class="text-on-surface leading-relaxed" v-html="item.solution"></p>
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
        </div>
      </div>
    </div>
  </section>
</template>