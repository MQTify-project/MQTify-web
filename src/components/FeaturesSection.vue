<script setup>
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
</script>

<template>
  <section
    id="features"
    class="py-16 lg:py-24 px-gutter-mobile lg:px-margin bg-surface-container-lowest"
  >
    <div class="max-w-7xl mx-auto space-y-space-xl">
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-space-sm">
        <span class="font-label-md text-label-md uppercase text-primary">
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
      <div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
        <article
          v-for="card in t.features.coreCards"
          :key="card.id"
          class="rounded-2xl bg-surface-container-low p-space-lg border border-outline-variant/25 shadow-sm flex flex-col gap-space-sm"
        >
          <div
            class="w-11 h-11 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center"
          >
            <span class="material-symbols-outlined">{{ card.icon }}</span>
          </div>
          <h3 class="font-headline-sm text-headline-sm text-on-surface pt-1">
            {{ card.title }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ card.description }}
          </p>
        </article>
      </div>

      <!-- Middle Grid: Local App Mode vs. MQTify Cloud 3-Column Comparison -->
      <div class="rounded-2xl bg-surface-container-low border border-outline-variant/25 p-space-lg lg:p-space-xl space-y-space-lg">
        <div class="max-w-2xl space-y-1">
          <h3 class="font-headline-md text-headline-md text-on-surface">
            {{ t.features.comparison.title }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t.features.comparison.subtitle }}
          </p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr class="border-b border-outline-variant/30">
                <th class="py-3 pr-4 font-label-md text-label-md uppercase text-on-surface-variant">
                  {{ t.features.comparison.columns.feature }}
                </th>
                <th class="py-3 px-4 font-label-md text-label-md uppercase text-on-surface-variant">
                  {{ t.features.comparison.columns.local }}
                </th>
                <th class="py-3 pl-4 font-label-md text-label-md uppercase text-primary">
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
                <td class="py-3.5 pr-4 font-body-sm text-body-sm font-medium text-on-surface">
                  {{ row.feature }}
                </td>
                <td class="py-3.5 px-4 font-body-sm text-body-sm text-on-surface-variant">
                  {{ row.local }}
                </td>
                <td class="py-3.5 pl-4 font-body-sm text-body-sm font-medium text-primary">
                  {{ row.cloud }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Bottom Row: 4 Cloud Capability Pillars -->
      <div class="space-y-space-lg">
        <div class="max-w-2xl space-y-1">
          <h3 class="font-headline-md text-headline-md text-on-surface">
            {{ t.features.cloudPillars.title }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t.features.cloudPillars.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          <article
            v-for="pillar in t.features.cloudPillars.items"
            :key="pillar.id"
            class="rounded-2xl bg-surface-container-low p-space-md border border-outline-variant/25 space-y-2"
          >
            <div class="w-10 h-10 rounded-lg bg-tertiary-container text-on-tertiary-container flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">{{ pillar.icon }}</span>
            </div>
            <h4 class="font-headline-sm text-headline-sm text-on-surface">
              {{ pillar.title }}
            </h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ pillar.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
