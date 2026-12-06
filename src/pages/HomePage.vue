<script setup>
import { useScrollReveal } from '../composables/useScrollReveal';
import HeroSection from '../components/HeroSection.vue';
import ArchitectureSection from '../components/ArchitectureSection.vue';
import FeaturesSection from '../components/FeaturesSection.vue';
import SolutionsSection from '../components/SolutionsSection.vue';
import PricingSection from '../components/PricingSection.vue';
import ConsultationSection from '../components/ConsultationSection.vue';
import LandingSectionNav from '../components/LandingSectionNav.vue';

useScrollReveal();
</script>

<template>
  <div>
    <LandingSectionNav />
    <HeroSection />
    <ArchitectureSection />
    <FeaturesSection />
    <SolutionsSection />
    <PricingSection />
    <ConsultationSection />
  </div>
</template>