<script setup>
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
</script>

<template>
  <section
    id="features"
    class="py-12 lg:py-24 px-gutter-mobile lg:px-margin bg-surface-container-lowest"
  >
    <div class="max-w-7xl mx-auto space-y-12 lg:space-y-space-xl">
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-2">
        <span class="font-label-md text-label-md uppercase text-primary font-semibold tracking-wider">
          {{ t.features.eyebrow }}
        </span>
        <h2 class="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface font-bold">
          {{ t.features.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
          {{ t.features.subtitle }}
        </p>
      </div>

      <!-- Top Grid: 3 Core Advantage Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-space-md lg:gap-space-lg">
        <article
          v-for="(card, idx) in t.features.coreCards"
          :key="card.id"
          data-reveal
          :class="[
            'reveal-fade-up rounded-2xl bg-surface-container-low p-space-md sm:p-space-lg border border-outline-variant/25 shadow-sm flex flex-col gap-space-sm hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300',
            idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : ''
          ]"
        >
          <div
            class="w-11 h-11 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0"
          >
            <span class="material-symbols-outlined text-[22px]">{{ card.icon }}</span>
          </div>
          <h3 class="font-headline-sm text-lg sm:text-headline-sm text-on-surface pt-1 font-bold">
            {{ card.title }}
          </h3>
          <p class="font-body-sm text-sm sm:text-body-sm text-on-surface-variant leading-relaxed">
            {{ card.description }}
          </p>
        </article>
      </div>

      <!-- Middle Comparison: Local App Mode vs. MQTify Cloud -->
      <div class="rounded-2xl bg-surface-container-low border border-outline-variant/25 p-4 sm:p-space-lg lg:p-space-xl space-y-4">
        <div class="max-w-2xl space-y-1">
          <h3 class="font-headline-md text-lg sm:text-headline-md text-on-surface font-bold">
            {{ t.features.comparison.title }}
          </h3>
          <p class="font-body-sm text-xs sm:text-body-sm text-on-surface-variant">
            {{ t.features.comparison.subtitle }}
          </p>
        </div>

        <!-- Mobile Card View: Visible on small screens -->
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
              <div class="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <span class="block text-[10px] uppercase font-bold text-primary mb-0.5">
                  {{ t.features.comparison.columns.cloud }}
                </span>
                <p class="text-on-surface font-semibold leading-snug break-words">{{ row.cloud }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop Table: Visible on desktop -->
        <div class="hidden lg:block w-full rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-outline-variant/30 bg-surface-container-low/50">
                <th class="py-3.5 px-4 font-label-md text-sm uppercase text-on-surface-variant font-bold">
                  {{ t.features.comparison.columns.feature }}
                </th>
                <th class="py-3.5 px-4 font-label-md text-sm uppercase text-on-surface-variant font-bold">
                  {{ t.features.comparison.columns.local }}
                </th>
                <th class="py-3.5 px-4 font-label-md text-sm uppercase text-primary font-bold">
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

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <article
            v-for="pillar in t.features.cloudPillars.items"
            :key="pillar.id"
            class="rounded-2xl bg-surface-container-low p-4 sm:p-5 border border-outline-variant/30 flex flex-col justify-between hover:border-primary/40 transition-colors"
          >
            <div>
              <div class="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-3">
                <span class="material-symbols-outlined text-[22px]">{{ pillar.icon }}</span>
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