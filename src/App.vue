<script setup>
import { onMounted } from 'vue';
import { useTheme } from './composables/useTheme';
import { useScrollReveal } from './composables/useScrollReveal';
import AppHeader from './components/AppHeader.vue';
import HeroSection from './components/HeroSection.vue';
import ArchitectureSection from './components/ArchitectureSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import UseCasesSection from './components/UseCasesSection.vue';
import ScenariosSection from './components/ScenariosSection.vue';
import PricingSection from './components/PricingSection.vue';
import ConsultationSection from './components/ConsultationSection.vue';
import AppFooter from './components/AppFooter.vue';

const { initTheme } = useTheme();
onMounted(() => initTheme());
useScrollReveal();
</script>

<template>
  <div class="min-h-screen bg-surface text-on-surface">
    <AppHeader />
    <main class="pt-14 sm:pt-16">
      <HeroSection />
      <ArchitectureSection />
      <FeaturesSection />
      <UseCasesSection />
      <ScenariosSection />
      <PricingSection />
      <ConsultationSection />
    </main>
    <AppFooter />
  </div>
</template>