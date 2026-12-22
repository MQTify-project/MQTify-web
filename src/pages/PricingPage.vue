<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale";
import { usePlanSelection } from "../composables/usePlanSelection";

const { t } = useLocale();
const { selectPlan } = usePlanSelection();
const isAnnual = ref(false);

const handleSelect = (plan) => {
  selectPlan(plan.name, isAnnual.value ? "yearly" : "monthly");
};
</script>

<template>
  <section class="bg-surface px-gutter-mobile pt-10 pb-12 sm:pt-12 sm:pb-16 lg:px-margin lg:pt-12 lg:pb-20">
    <div class="mx-auto max-w-7xl space-y-14 sm:space-y-20">
      <header class="mx-auto max-w-3xl space-y-4 text-center">
        <p class="font-label-md text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          {{ t.pricingPage.eyebrow }}
        </p>
        <h1 class="font-headline-lg text-3xl font-bold leading-tight text-on-surface sm:text-headline-lg">
          {{ t.pricingPage.title }}
        </h1>
        <p class="font-body-md text-sm leading-relaxed text-on-surface-variant sm:text-body-md">
          {{ t.pricingPage.subtitle }}
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <span
            :class="[
              'font-label-sm text-xs transition-colors',
              isAnnual ? 'font-semibold text-on-surface' : 'text-on-surface-variant',
            ]"
          >
            {{ t.pricingPage.billing.annual }}
          </span>
          <button
            type="button"
            role="switch"
            :aria-checked="!isAnnual"
            :aria-label="t.pricingPage.billing.toggle"
            class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :class="!isAnnual ? 'bg-primary-container' : 'bg-surface-container-high'"
            @click="isAnnual = !isAnnual"
          >
            <span
              class="h-5 w-5 rounded-full bg-on-surface-variant shadow-sm transition-transform"
              :class="!isAnnual ? 'translate-x-5 bg-on-primary' : 'translate-x-0'"
            ></span>
          </button>
          <span
            :class="[
              'font-label-sm text-xs transition-colors',
              !isAnnual ? 'font-semibold text-on-surface' : 'text-on-surface-variant',
            ]"
          >
            {{ t.pricingPage.billing.monthly }}
          </span>
        </div>
      </header>

      <div class="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-5 lg:gap-5">
        <article
          v-for="plan in t.pricingPage.plans"
          :key="plan.id"
          :class="[
            'row-span-5 grid [grid-template-rows:subgrid] gap-y-0 rounded-2xl border p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:p-6',
            plan.highlighted
              ? 'border-primary-container bg-primary-container text-on-primary shadow-lg shadow-primary-container/20'
              : 'border-outline-variant/30 bg-surface-container-lowest text-on-surface',
          ]"
        >
          <div class="mb-5 flex min-h-7 flex-wrap content-start items-center gap-2">
            <h2 class="font-headline-sm text-base font-bold sm:text-headline-sm">
              {{ plan.name }}
            </h2>
            <span
              v-if="plan.badge"
              :class="[
                'rounded-full px-2.5 py-1 font-label-sm text-[10px] font-bold uppercase tracking-wide',
                plan.highlighted
                  ? 'bg-on-primary/10 text-on-primary'
                  : 'bg-primary-fixed text-on-primary-fixed',
              ]"
            >
              {{ plan.badge }}
            </span>
          </div>

          <div class="mb-1 flex min-h-12 flex-wrap content-start items-baseline gap-x-1.5">
            <span class="font-headline-md whitespace-nowrap text-2xl font-bold tracking-tight xl:text-xl 2xl:text-2xl">
              {{ plan.contactOnly ? plan.contactLabel : isAnnual ? plan.yearlyPrice : plan.monthlyPrice }}
            </span>
            <span v-if="!plan.contactOnly" class="font-body-sm text-xs opacity-75">
              {{ plan.free ? t.pricingPage.billing.forever : isAnnual ? t.pricingPage.billing.perYear : t.pricingPage.billing.perMonth }}
            </span>
          </div>
          <p
            v-if="isAnnual && plan.annualSavings"
            class="mb-4 min-h-8 font-body-sm text-[11px] leading-relaxed opacity-75"
          >
            {{ t.pricingPage.billing.save }} {{ plan.annualSavings }}
            <span v-if="plan.effectiveMonthly">
              · {{ plan.effectiveMonthly }} {{ t.pricingPage.billing.effectivePerMonth }}
            </span>
          </p>
          <p v-else class="mb-4 min-h-8 font-body-sm text-[11px] leading-relaxed opacity-75">
            {{ plan.summary }}
          </p>

          <button
            type="button"
            :class="[
              'mb-5 flex min-h-[3.25rem] w-full items-center justify-center rounded-full px-3 py-2.5 font-label-md text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              plan.highlighted
                ? 'bg-surface-container-lowest text-on-surface hover:bg-surface'
                : 'bg-primary-container text-on-primary hover:opacity-90',
            ]"
            @click="handleSelect(plan)"
          >
            {{ plan.cta }}
          </button>

          <ul class="space-y-3 border-t border-current/10 pt-5">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start gap-2.5 font-body-sm text-xs leading-relaxed"
            >
              <span
                class="material-symbols-outlined mt-px shrink-0 text-[15px]"
                :class="plan.highlighted ? 'text-on-primary' : 'text-primary'"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>{{ feature }}</span>
            </li>
          </ul>
        </article>
      </div>

      <section aria-labelledby="pricing-comparison-title" class="space-y-6">
        <div class="text-center">
          <h2
            id="pricing-comparison-title"
            class="font-headline-md text-xl font-bold text-on-surface sm:text-headline-md"
          >
            {{ t.pricingPage.comparisonTitle }}
          </h2>
          <p class="font-body-sm mt-2 text-xs text-on-surface-variant">
            {{ t.pricingPage.comparisonHint }}
          </p>
        </div>

        <div class="overflow-x-auto rounded-xl border border-outline-variant/25">
          <table
            class="w-full min-w-[1320px] table-fixed border-collapse text-left"
            :aria-label="t.pricingPage.comparisonTitle"
          >
            <colgroup>
              <col class="w-[260px]" />
              <col v-for="plan in t.pricingPage.plans" :key="plan.id" />
            </colgroup>
            <thead>
              <tr class="bg-surface-container-low">
                <th
                  scope="col"
                  class="px-4 py-4 font-label-md text-xs font-semibold text-on-surface sm:px-5"
                >
                  {{ t.pricingPage.featureColumn }}
                </th>
                <th
                  v-for="plan in t.pricingPage.plans"
                  :key="plan.id"
                  scope="col"
                  class="px-3 py-4 font-label-md text-xs font-semibold text-on-surface sm:px-4"
                  :class="plan.highlighted ? 'text-primary' : ''"
                >
                  {{ plan.name }}
                </th>
              </tr>
            </thead>
            <tbody v-for="group in t.pricingPage.comparisonGroups" :key="group.title">
              <tr class="bg-surface-container">
                <th
                  scope="rowgroup"
                  colspan="6"
                  class="px-4 py-3 font-label-md text-xs font-bold text-on-surface sm:px-5"
                >
                  {{ group.title }}
                </th>
              </tr>
                <tr
                  v-for="row in group.rows"
                  :key="row.label"
                  class="border-t border-outline-variant/20 bg-surface-container-lowest"
                >
                  <th
                    scope="row"
                    class="px-4 py-3 font-body-sm text-[11px] font-semibold leading-relaxed text-on-surface sm:px-5"
                  >
                    {{ row.label }}
                  </th>
                  <td
                    v-for="(value, index) in row.values"
                    :key="`${row.label}-${index}`"
                    class="px-3 py-3 font-body-sm text-[11px] leading-relaxed text-on-surface-variant sm:px-4"
                  >
                    <span
                      v-if="value === true"
                      class="material-symbols-outlined text-[15px] text-primary"
                      role="img"
                      :aria-label="t.pricingPage.included"
                    >
                      check_circle
                    </span>
                    <span v-else>{{ value }}</span>
                  </td>
                </tr>
            </tbody>
            <tbody>
              <tr class="bg-surface-container">
                <th
                  scope="rowgroup"
                  colspan="6"
                  class="px-4 py-3 font-label-md text-xs font-bold text-on-surface sm:px-5"
                >
                  {{ t.pricingPage.coverageTitle }}
                </th>
              </tr>
              <tr
                v-for="row in t.pricingPage.coverageRows"
                :key="row.label"
                class="border-t border-outline-variant/20 bg-surface-container-lowest"
              >
                <th
                  scope="row"
                  class="px-4 py-3 font-body-sm text-[11px] font-semibold leading-relaxed text-on-surface sm:px-5"
                >
                  {{ row.label }}
                </th>
                <td
                  v-for="(value, index) in row.values"
                  :key="`${row.label}-${index}`"
                  class="px-3 py-3 font-body-sm text-[11px] leading-relaxed text-on-surface-variant sm:px-4"
                >
                  {{ value }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </section>
</template>
