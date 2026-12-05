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
const scrollProgress = ref(0); // Normalized 0.0 (top) to 1.0 (scrolled pill)

const navItems = [
  { id: "architecture", labelKey: "architecture" },
  { id: "features", labelKey: "features" },
  { id: "use-cases", labelKey: "useCases" },
  { id: "scenarios", labelKey: "scenarios" },
  { id: "pricing", labelKey: "pricing" },
];

let observer = null;
let ticking = false;

const closeMenu = () => {
  mobileMenuOpen.value = false;
};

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

const updateScroll = () => {
  // Smoothly interpolate between 0px and 60px of scroll
  const currentY = window.scrollY || document.documentElement.scrollTop;
  const progress = Math.min(Math.max(currentY / 60, 0), 1);
  scrollProgress.value = progress;
  ticking = false;
};

const onScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScroll);
    ticking = true;
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
  document.addEventListener("click", handleOutsideClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScroll();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value =
            entry.target.id === "hero" ? "" : entry.target.id;
        }
      });
    },
    {
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    },
  );

  ["hero", ...navItems.map((n) => n.id)].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  document.removeEventListener("click", handleOutsideClick);
  window.removeEventListener("scroll", onScroll);
  if (observer) observer.disconnect();
});
</script>

<template>
  <header
    ref="headerRef"
    class="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none"
    :style="{
      paddingTop: `${scrollProgress * 12}px`,
      paddingLeft: `${scrollProgress * 16}px`,
      paddingRight: `${scrollProgress * 16}px`,
      transition: 'padding 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
    }">
    <!-- Morphing Pill Wrapper -->
    <div
      class="pointer-events-auto w-full transition-[max-width,border-radius,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
      :class="[
        scrollProgress > 0.5
          ? 'max-w-5xl rounded-full border border-outline-variant/30 shadow-[0_12px_32px_rgba(0,0,0,0.16)] bg-surface-container-lowest/80 backdrop-blur-2xl'
          : 'max-w-full rounded-none border-b border-outline-variant/20 shadow-[0_1px_6px_rgba(0,0,0,0.03)] bg-surface-container-lowest/90 backdrop-blur-xl',
      ]">
      <div
        class="w-full flex items-center justify-between transition-[height,padding] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        :class="[
          scrollProgress > 0.5
            ? 'h-14 px-4 sm:px-6'
            : 'h-16 px-gutter-mobile lg:px-margin max-w-7xl mx-auto',
        ]">
        <!-- Brand Logo -->
        <a href="#hero" class="flex items-center gap-space-sm shrink-0 group">
          <img
            :src="isDark ? logoDark : logoLight"
            alt="MQTify Logo"
            class="w-auto object-contain transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            :class="scrollProgress > 0.5 ? 'h-8 sm:h-9' : 'h-10 sm:h-11'" />
          <span
            class="font-headline-sm text-headline-sm text-on-surface tracking-tight group-hover:text-primary transition-colors">
            MQTify
          </span>
        </a>

        <!-- Desktop Navigation Items -->
        <nav class="hidden lg:flex items-center gap-6 xl:gap-8">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            :class="[
              'relative py-1 font-label-md text-xs xl:text-label-md transition-colors duration-200',
              activeSection === item.id
                ? 'text-primary font-bold'
                : 'text-on-surface-variant hover:text-on-surface font-medium',
            ]">
            {{ t.nav[item.labelKey] }}
            <span
              v-if="activeSection === item.id"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full transition-all duration-300"></span>
          </a>
        </nav>

        <!-- Right Side Controls -->
        <div class="flex items-center gap-2 shrink-0">
          <!-- Locale Toggle -->
          <div
            class="inline-flex items-center bg-surface-container-low p-1 rounded-lg border border-outline-variant/15"
            role="group">
            <button
              v-for="lang in ['en', 'id']"
              :key="lang"
              type="button"
              @click="setLocale(lang)"
              :class="[
                'font-label-sm text-[11px] px-2 py-1 rounded-md transition-colors uppercase',
                locale === lang
                  ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface',
              ]">
              {{ lang }}
            </button>
          </div>

          <!-- Quick Consultation Action -->
          <a
            href="#consultation"
            class="hidden lg:inline-flex items-center justify-center font-label-md text-xs bg-primary-container text-on-primary rounded-full font-semibold shadow-sm hover:opacity-95 transition-all duration-300 active:scale-95"
            :class="scrollProgress > 0.5 ? 'px-3.5 py-1.5' : 'px-4 py-2'">
            {{ t.nav.cta }}
          </a>

          <!-- Dark/Light Theme Button -->
          <button
            type="button"
            @click="toggleTheme"
            class="flex w-9 h-9 sm:w-10 sm:h-10 items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors duration-200"
            :aria-label="
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            ">
            <span class="material-symbols-outlined text-[20px]">{{
              isDark ? "light_mode" : "dark_mode"
            }}</span>
          </button>

          <!-- Mobile Drawer Trigger -->
          <button
            type="button"
            @click.stop="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden flex w-9 h-9 items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors duration-200"
            aria-label="Toggle navigation menu">
            <span class="material-symbols-outlined text-[22px]">{{
              mobileMenuOpen ? "close" : "menu"
            }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="pointer-events-auto w-full max-w-5xl transition-all duration-300 ease-out"
      :class="scrollProgress > 0.5 ? 'pt-2' : 'pt-1'">
      <nav
        class="flex flex-col gap-1 p-4 bg-surface-container-lowest/95 backdrop-blur-2xl shadow-xl border border-outline-variant/20 rounded-2xl">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click="closeMenu"
          :class="[
            'p-3 rounded-xl transition-colors font-medium text-sm',
            activeSection === item.id
              ? 'bg-primary-fixed/40 text-primary font-bold'
              : 'text-on-surface-variant hover:bg-surface-container',
          ]">
          {{ t.nav[item.labelKey] }}
        </a>
        <a
          href="#consultation"
          @click="closeMenu"
          class="p-3 rounded-xl font-semibold text-primary bg-primary/10 hover:bg-primary/20 text-sm mt-1">
          {{ t.nav.cta }}
        </a>
      </nav>
    </div>
  </header>
</template>
