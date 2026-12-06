<script setup>
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";
import logoLight from "../assets/logo_light_mode.webp";
import logoDark from "../assets/logo_dark_mode.png";

const { isDark } = useTheme();
const { t } = useLocale();
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer
    class="bg-cover bg-center border-t border-outline-variant/25 py-12 px-gutter-mobile lg:px-margin">
    <div
      class="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
      <div class="space-y-2 max-w-md">
        <RouterLink to="/" class="inline-flex items-center gap-space-sm">
          <img
            :src="isDark ? logoDark : logoLight"
            alt="MQTify Logo"
            class="w-auto object-contain h-9" />
          <span
            class="font-headline-sm text-headline-sm text-on-surface tracking-tight"
            >MQTify</span
          >
        </RouterLink>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          {{ t.footer.tagline }}
        </p>
      </div>

      <div
        class="flex flex-col sm:flex-row sm:items-center gap-space-md sm:gap-space-lg">
        <nav
          class="flex flex-wrap gap-space-md font-label-md text-label-md text-on-surface-variant">
          <RouterLink
            to="/products"
            class="hover:text-primary transition-colors"
            >{{ t.nav.products }}</RouterLink
          >
          <RouterLink
            to="/solutions"
            class="hover:text-primary transition-colors"
            >{{ t.nav.solutions }}</RouterLink
          >
          <RouterLink
            to="/pricing"
            class="hover:text-primary transition-colors"
            >{{ t.nav.pricing }}</RouterLink
          >
          <RouterLink
            to="/about"
            class="hover:text-primary transition-colors"
            >{{ t.nav.about }}</RouterLink
          >
        </nav>

        <p class="font-body-sm text-body-sm text-on-surface-variant">
          {{ t.footer.copyrightPrefix }} {{ currentYear }}
          {{ t.footer.copyrightSuffix }}
        </p>
      </div>
    </div>
  </footer>
</template>
