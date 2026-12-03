<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";
import logoLight from "../assets/logo_light_mode.webp";
import logoDark from "../assets/logo_dark_mode.png";

const { isDark, toggleTheme } = useTheme();
const { locale, t, setLocale } = useLocale();

const activeSection = ref("");
const mobileMenuOpen = ref(false);
const headerRef = ref(null);

const navItems = [
  { id: "features", labelKey: "features" },
  { id: "use-cases", labelKey: "useCases" },
  { id: "scenarios", labelKey: "scenarios" },
  { id: "pricing", labelKey: "pricing" },
];

let observer = null;

const closeMenu = () => {
  mobileMenuOpen.value = false;
};

// Handle Escape key and outside clicks
const handleKeydown = (e) => {
  if (e.key === "Escape" && mobileMenuOpen.value) {
    closeMenu();
  }
};

const handleOutsideClick = (e) => {
  if (
    mobileMenuOpen.value &&
    headerRef.value &&
    !headerRef.value.contains(e.target)
  ) {
    closeMenu();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
  document.addEventListener("click", handleOutsideClick);

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === "hero") {
            activeSection.value = "";
          } else {
            activeSection.value = entry.target.id;
          }
        }
      });
    },
    {
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    },
  );

  const sectionsToObserve = ["hero", ...navItems.map((n) => n.id)];
  sectionsToObserve.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  document.removeEventListener("click", handleOutsideClick);
  if (observer) observer.disconnect();
});
</script>

<template>
  <header
    ref="headerRef"
    class="fixed top-0 w-full z-50 bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
    <div
      class="h-16 w-full px-gutter-mobile lg:px-margin flex items-center justify-between">
      <a href="#hero" class="flex items-center gap-space-sm">
        <img
          :src="isDark ? logoDark : logoLight"
          alt="MQTify Logo"
          class="w-auto object-contain h-11" />
        <span
          class="font-headline-sm text-headline-sm text-on-surface tracking-tight"
          >MQTify</span
        >
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden lg:flex items-center gap-space-lg">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :class="[
            'relative py-1 font-label-md text-label-md transition-all duration-200',
            activeSection === item.id
              ? 'text-primary font-bold'
              : 'text-on-surface-variant hover:text-on-surface font-medium',
          ]">
          {{ t.nav[item.labelKey] }}
          <span
            v-if="activeSection === item.id"
            class="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full transition-all"></span>
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <!-- Language Switcher -->
        <div
          class="inline-flex items-center bg-surface-container-low p-1 rounded-lg"
          role="group">
          <button
            v-for="lang in ['en', 'id']"
            :key="lang"
            type="button"
            @click="setLocale(lang)"
            :class="[
              'font-label-sm text-label-sm px-2.5 py-1.5 rounded-md transition-colors uppercase',
              locale === lang
                ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface',
            ]">
            {{ lang }}
          </button>
        </div>

        <a
          href="#consultation"
          class="hidden lg:inline-flex items-center justify-center font-label-md text-label-md bg-primary-container text-on-primary px-space-md py-space-sm rounded-lg shadow-sm hover:opacity-95 transition-all">
          {{ t.nav.cta }}
        </a>

        <!-- Theme Toggle -->
        <button
          type="button"
          @click="toggleTheme"
          class="flex w-11 h-11 items-center justify-center rounded-lg text-on-surface hover:bg-surface-container transition-colors"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
          <span class="material-symbols-outlined">{{
            isDark ? "light_mode" : "dark_mode"
          }}</span>
        </button>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          @click.stop="mobileMenuOpen = !mobileMenuOpen"
          class="lg:hidden flex w-11 h-11 items-center justify-center rounded-lg text-on-surface hover:bg-surface-container"
          aria-label="Toggle navigation menu">
          <span class="material-symbols-outlined">{{
            mobileMenuOpen ? "close" : "menu"
          }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <nav
      v-if="mobileMenuOpen"
      class="lg:hidden flex flex-col gap-1 p-4 bg-surface-container-lowest shadow-lg border-t border-surface-container">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        @click="closeMenu"
        :class="[
          'p-3 rounded-lg transition-colors font-medium',
          activeSection === item.id
            ? 'bg-primary-fixed/40 text-primary font-bold'
            : 'text-on-surface-variant hover:bg-surface-container',
        ]">
        {{ t.nav[item.labelKey] }}
      </a>
      <a
        href="#consultation"
        @click="closeMenu"
        class="p-3 rounded-lg font-semibold text-primary-container hover:bg-surface-container">
        {{ t.nav.cta }}
      </a>
    </nav>
  </header>
</template>
