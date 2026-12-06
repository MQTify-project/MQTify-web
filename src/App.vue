<script setup>
import { onMounted } from 'vue';
import { useTheme } from './composables/useTheme';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';

const { initTheme } = useTheme();
onMounted(() => initTheme());
</script>

<template>
  <div class="min-h-screen bg-surface text-on-surface flex flex-col">
    <AppHeader />
    <main class="pt-14 sm:pt-16 flex-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>