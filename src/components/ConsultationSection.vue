<script setup>
import { computed } from 'vue';
import { useLocale } from '../composables/useLocale';
import { usePlanSelection } from '../composables/usePlanSelection';

const { t, locale } = useLocale();
const { selectedPlan, selectedBilling, clearSelection } = usePlanSelection();

const rawPhone = import.meta.env.VITE_WHATSAPP_PHONE || '6281234567890';
const digitsOnly = rawPhone.replace(/\D/g, '');
const sanitizedPhone = digitsOnly.startsWith('0') ? `62${digitsOnly.slice(1)}` : digitsOnly;

const whatsappHref = computed(() => {
  let messageText = '';

  if (selectedPlan.value) {
    const cycleLabel = selectedBilling.value === 'yearly'
      ? (locale.value === 'id' ? 'Tahunan' : 'Yearly')
      : (locale.value === 'id' ? 'Bulanan' : 'Monthly');

    if (locale.value === 'id') {
      messageText = `Halo tim MQTify, saya tertarik untuk mencoba paket ${selectedPlan.value} (${cycleLabel}). Mohon informasi skema integrasi dan aktivasi untuk perangkat kami.`;
    } else {
      messageText = `Hi MQTify team, I am interested in the ${selectedPlan.value} (${cycleLabel}) plan. Please share details on hardware integration and setup for our project.`;
    }
  } else {
    messageText = t.value.consultation.whatsappMessage;
  }

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(messageText)}`;
});
</script>

<template>
  <section
    id="consultation"
    class="relative bg-cover bg-center py-8 sm:py-12 lg:py-24 px-gutter-mobile lg:px-margin overflow-hidden"
  >
    <div class="max-w-4xl mx-auto">
      <div
        :class="[
          'relative rounded-xl bg-surface-container-lowest border shadow-xl p-8 lg:p-12 text-center space-y-space-md overflow-hidden transition-all duration-300',
          selectedPlan ? 'border-primary-container ring-2 ring-primary-container/30' : 'border-outline-variant/30'
        ]"
      >
        <!-- Dot-Matrix Backdrop -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 opacity-20"
          style="background-image: radial-gradient(rgb(var(--color-primary)) 1px, transparent 1px); background-size: 20px 20px;"
        ></div>

        <div class="relative z-10 space-y-space-md">
          <!-- Active Plan Selection Pill (if clicked from Pricing) -->
          <div v-if="selectedPlan" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-label-md text-label-md">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>
              {{ locale === 'id' ? 'Paket Terpilih:' : 'Selected Plan:' }}
              <strong>{{ selectedPlan }}</strong> ({{ selectedBilling === 'yearly' ? (locale === 'id' ? 'Tahunan' : 'Yearly') : (locale === 'id' ? 'Bulanan' : 'Monthly') }})
            </span>
            <button
              type="button"
              @click="clearSelection"
              class="ml-1 text-on-surface-variant hover:text-on-surface"
              :title="locale === 'id' ? 'Hapus pilihan' : 'Clear selection'"
            >
              ✕
            </button>
          </div>

          <div v-else>
            <span
              class="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-medium"
            >
              {{ t.consultation.eyebrow }}
            </span>
          </div>

          <h2 class="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            {{ selectedPlan ? (locale === 'id' ? `Konsultasi & Uji Coba: ${selectedPlan}` : `Inquire & Pilot: ${selectedPlan}`) : t.consultation.title }}
          </h2>

          <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {{ t.consultation.description }}
          </p>

          <div class="pt-2 flex flex-col items-center gap-3">
            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2.5 font-label-md text-label-md bg-primary-container text-on-primary px-8 py-4 rounded-xl shadow-md hover:bg-primary transition-all duration-200 transform hover:-translate-y-0.5 font-semibold tracking-wide"
            >
              <span class="material-symbols-outlined text-[22px]">chat</span>
              <span>{{ selectedPlan ? (locale === 'id' ? 'Chat WhatsApp Mengenai Paket Ini' : 'Chat on WhatsApp About This Plan') : t.consultation.cta }}</span>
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