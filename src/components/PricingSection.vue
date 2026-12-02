<script setup>
import { ref } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();
const isAnnual = ref(false);
</script>

<template>
  <section
    id="pricing"
    class="bg-cover bg-center py-16 lg:py-24 px-gutter-mobile lg:px-margin"
  >
    <div class="max-w-7xl mx-auto space-y-space-xl">
      <!-- Section Header -->
      <div class="max-w-3xl mx-auto text-center space-y-space-sm">
        <span class="font-label-md text-label-md uppercase text-primary">
          {{ t.pricing.eyebrow }}
        </span>
        <h2 class="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          {{ t.pricing.title }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ t.pricing.subtitle }}
        </p>

        <!-- Reactive Monthly / Annual Billing Toggle -->
        <div class="pt-4 flex justify-center">
          <div
            class="inline-flex items-center p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm"
            role="group"
          >
            <button
              type="button"
              @click="isAnnual = false"
              :class="[
                'font-label-md text-label-md px-4 py-2 rounded-lg transition-all',
                !isAnnual
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              ]"
            >
              {{ t.pricing.billing.monthly }}
            </button>
            <button
              type="button"
              @click="isAnnual = true"
              :class="[
                'font-label-md text-label-md px-4 py-2 rounded-lg transition-all',
                isAnnual
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              ]"
            >
              {{ t.pricing.billing.yearly }}
            </button>
          </div>
        </div>
      </div>

      <!-- Row 1: Maker/Pro, Business Core (highlighted), B2B White-Label -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-stretch">
        <article
          v-for="tier in t.pricing.row1"
          :key="tier.id"
          :class="[
            'rounded-2xl p-space-lg flex flex-col justify-between gap-space-lg transition-all',
            tier.highlighted
              ? 'bg-surface-container-lowest border-2 border-primary-container shadow-xl'
              : 'bg-surface-container-lowest border border-outline-variant/30 shadow-sm'
          ]"
        >
          <div class="space-y-space-md">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-headline-sm text-headline-sm text-on-surface">
                {{ tier.name }}
              </h3>
              <span
                v-if="tier.badge"
                class="px-2.5 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold"
              >
                {{ tier.badge }}
              </span>
            </div>

            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ tier.description }}
            </p>

            <!-- Price -->
            <div class="pt-1">
              <div class="flex items-baseline gap-1.5">
                <span class="font-headline-lg text-headline-lg text-on-surface">
                  {{ isAnnual ? tier.yearlyPrice : tier.monthlyPrice }}
                </span>
                <span
                  v-if="!tier.contactOnly"
                  class="font-body-sm text-body-sm text-on-surface-variant"
                >
                  {{ isAnnual ? t.pricing.billing.perYear : t.pricing.billing.perMonth }}
                </span>
              </div>
              <p
                v-if="isAnnual && !tier.contactOnly"
                class="font-label-sm text-label-sm text-primary mt-1"
              >
                {{ t.pricing.billing.billedYearly }}
              </p>
            </div>

            <!-- Device & Retention Limits -->
            <div class="rounded-xl bg-surface-container-low p-3 space-y-1 border border-outline-variant/20">
              <p class="font-label-md text-label-md text-on-surface">
                {{ tier.limits.devices }}
              </p>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                {{ tier.limits.retention }}
              </p>
            </div>

            <!-- Features -->
            <ul class="space-y-2.5">
              <li
                v-for="feat in tier.features"
                :key="feat"
                class="flex items-start gap-2 font-body-sm text-body-sm text-on-surface"
              >
                <span class="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                  check
                </span>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <a
            href="#consultation"
            :class="[
              'w-full inline-flex items-center justify-center font-label-md text-label-md py-3 px-4 rounded-xl transition-all',
              tier.highlighted
                ? 'bg-primary-container text-on-primary shadow-md hover:opacity-95'
                : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
            ]"
          >
            {{ tier.cta }}
          </a>
        </article>
      </div>

      <!-- Row 2: Free / Community & Standalone Broker Only -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        <article
          v-for="tier in t.pricing.row2"
          :key="tier.id"
          class="rounded-2xl bg-surface-container-lowest/95 border border-outline-variant/30 p-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-md shadow-sm"
        >
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-3">
              <h3 class="font-headline-sm text-headline-sm text-on-surface">
                {{ tier.name }}
              </h3>
              <span class="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-semibold">
                {{ tier.price ? tier.price : (isAnnual ? `${tier.yearlyPrice}${t.pricing.billing.perYear}` : `${tier.monthlyPrice}${t.pricing.billing.perMonth}`) }}
              </span>
            </div>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ tier.description }}
            </p>
            <p class="font-label-sm text-label-sm text-primary">
              {{ tier.limits }}
            </p>
            <ul class="flex flex-wrap gap-x-4 gap-y-1 pt-1">
              <li
                v-for="feat in tier.features"
                :key="feat"
                class="inline-flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface"
              >
                <span class="material-symbols-outlined text-[16px] text-primary">check</span>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <a
            href="#consultation"
            class="shrink-0 inline-flex items-center justify-center font-label-md text-label-md bg-surface-container text-on-surface hover:bg-surface-container-high px-5 py-3 rounded-xl transition-colors"
          >
            {{ tier.cta }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
