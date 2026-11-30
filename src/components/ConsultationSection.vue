<script setup>
import { computed } from 'vue';
import { useLocale } from '../composables/useLocale';

const { t } = useLocale();

const whatsappHref = computed(() => {
  const message = encodeURIComponent(t.value.consultation.whatsappMessage);
  return `https://wa.me/6281234567890?text=${message}`;
});
</script>

<template>
  <section
    id="consultation"
    class="relative bg-cover bg-center py-16 lg:py-24 px-gutter-mobile lg:px-margin overflow-hidden"
  >
    <div class="max-w-4xl mx-auto">
      <div
        class="relative rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-8 lg:p-12 text-center space-y-space-md overflow-hidden"
      >
        <!-- Dot-Matrix Backdrop -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 opacity-25"
          style="background-image: radial-gradient(rgb(var(--color-primary)) 1px, transparent 1px); background-size: 20px 20px;"
        ></div>

        <div class="relative z-10 space-y-space-md">
          <span
            class="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md"
          >
            {{ t.consultation.eyebrow }}
          </span>

          <h2 class="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            {{ t.consultation.title }}
          </h2>

          <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            {{ t.consultation.description }}
          </p>

          <div class="pt-2 flex flex-col items-center gap-3">
            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2.5 font-label-md text-label-md bg-primary-container text-on-primary px-7 py-3.5 rounded-xl shadow-md hover:opacity-95 transition-all"
            >
              <span class="material-symbols-outlined text-[20px]">chat</span>
              <span>{{ t.consultation.cta }}</span>
            </a>

            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ t.consultation.note }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
