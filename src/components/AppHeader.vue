<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { useTheme } from "../composables/useTheme";
import { useLocale } from "../composables/useLocale";
import logoLight from "../assets/logo_light_mode.webp";
import logoDark from "../assets/logo_dark_mode.png";

const route = useRoute();
const { isDark, toggleTheme } = useTheme();
const { locale, t, setLocale } = useLocale();

const mobileMenuOpen = ref(false);
const headerRef = ref(null);
const scrollProgress = ref(0);

const navItems = [
  { to: "/products", labelKey: "products" },
  { to: "/solutions", labelKey: "solutions" },
  { to: "/pricing", labelKey: "pricing" },
  { to: "/about", labelKey: "about" }
];

let ticking = false;

const isNavActive = (to) => route.path === to || route.path.startsWith(`${to}/`);

const closeMenu = () => {
  mobileMenuOpen.value = false;
};

const handleKeydown = (e) => {
  if (e.key === "Escape" && mobileMenuOpen.value) closeMenu();
};

const handleOutsideClick = (e) => {
  if (mobileMenuOpen.value && headerRef.value && !headerRef.value.contains(e.target)) {
    closeMenu();
  }
};

const updateScroll = () => {
  const currentY = window.scrollY || document.documentElement.scrollTop;
  scrollProgress.value = Math.min(Math.max(currentY / 60, 0), 1);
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
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  document.removeEventListener("click", handleOutsideClick);
  window.removeEventListener("scroll", onScroll);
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
    }"
  >
    <div
      class="pointer-events-auto w-full transition-[max-width,border-radius,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
      :class="[
        scrollProgress > 0.5
          ? 'max-w-5xl rounded-full border border-outline-variant/30 shadow-[0_12px_32px_rgba(0,0,0,0.16)] bg-surface-container-lowest/80 backdrop-blur-2xl'
          : 'max-w-full rounded-none border-b border-outline-variant/20 shadow-[0_1px_6px_rgba(0,0,0,0.03)] bg-surface-container-lowest/90 backdrop-blur-xl',
      ]"
    >
      <div
        class="w-full flex items-center justify-between transition-[height,padding] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        :class="[
          scrollProgress > 0.5
            ? 'h-14 px-4 sm:px-6'
            : 'h-16 px-gutter-mobile lg:px-margin max-w-7xl mx-auto',
        ]"
      >
        <!-- Brand Logo -> Back to Home -->
        <RouterLink to="/" @click="closeMenu" class="flex items-center gap-space-sm shrink-0 group">
          <img
            :src="isDark ? logoDark : logoLight"
            alt="MQTify Logo"
            class="w-auto object-contain transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            :class="scrollProgress > 0.5 ? 'h-8 sm:h-9' : 'h-10 sm:h-11'"
          />
          <span class="font-headline-sm text-headline-sm text-on-surface tracking-tight group-hover:text-primary transition-colors">
            MQTify
          </span>
        </RouterLink>

        <!-- Desktop Navigation (4 Route Pages) -->
        <nav class="hidden lg:flex items-center gap-6 xl:gap-8">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :class="[
              'relative py-1 font-label-md text-xs xl:text-label-md transition-colors duration-200',
              isNavActive(item.to)
                ? 'text-primary font-bold'
                : 'text-on-surface-variant hover:text-on-surface font-medium',
            ]"
          >
            {{ t.nav[item.labelKey] }}
            <span
              v-if="isNavActive(item.to)"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full transition-all duration-300"
            ></span>
          </RouterLink>
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2 shrink-0">
          <div
            class="inline-flex items-center bg-surface-container-low p-1 rounded-lg border border-outline-variant/15"
            role="group"
          >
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
              ]"
            >
              {{ lang }}
            </button>
          </div>

          <!-- Desktop Technical Chat CTA with Interactive Micro-Animations -->
          <RouterLink
            to="/#consultation"
            class="group relative hidden lg:inline-flex items-center justify-center gap-1.5 font-label-md text-xs font-semibold rounded-full overflow-hidden transition-all duration-300 active:scale-95 shadow-sm"
            :class="[
              scrollProgress > 0.5 ? 'px-4 py-1.5' : 'px-5 py-2',
              isDark ? 'hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]' : 'hover:shadow-[0_0_20px_rgba(29,78,216,0.35)]',
            ]"
          >
            <!-- Glowing gradient background with smooth hover transition -->
            <span
              class="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
              :class="isDark ? 'bg-gradient-to-r from-emerald-600 via-primary-container to-emerald-500' : 'bg-primary-container'"
            ></span>

            <!-- Shimmer sweep beam that travels across on hover -->
            <span
              class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
            ></span>

            <!-- Button text & icon -->
            <span class="relative z-10 text-on-primary font-bold tracking-wide">
              {{ t.nav.cta }}
            </span>
            <span
              class="material-symbols-outlined relative z-10 text-[16px] text-on-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:rotate-6"
            >
              forum
            </span>
          </RouterLink>

          <button
            type="button"
            @click="toggleTheme"
            class="flex w-9 h-9 sm:w-10 sm:h-10 items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors duration-200"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <span class="material-symbols-outlined text-[20px]">{{ isDark ? "light_mode" : "dark_mode" }}</span>
          </button>

          <button
            type="button"
            @click.stop="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden flex w-9 h-9 items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors duration-200"
            aria-label="Toggle navigation menu"
          >
            <span class="material-symbols-outlined text-[22px]">{{ mobileMenuOpen ? "close" : "menu" }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="pointer-events-auto w-full max-w-5xl transition-all duration-300 ease-out"
      :class="scrollProgress > 0.5 ? 'pt-2' : 'pt-1'"
    >
      <nav class="flex flex-col gap-1 p-4 bg-surface-container-lowest/95 backdrop-blur-2xl shadow-xl border border-outline-variant/20 rounded-2xl">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="closeMenu"
          :class="[
            'p-3 rounded-xl transition-colors font-medium text-sm',
            isNavActive(item.to)
              ? 'bg-primary-fixed/40 text-primary font-bold'
              : 'text-on-surface-variant hover:bg-surface-container',
          ]"
        >
          {{ t.nav[item.labelKey] }}
        </RouterLink>
        <RouterLink
          to="/#consultation"
          @click="closeMenu"
          class="flex items-center justify-between p-3.5 rounded-xl font-semibold text-xs text-primary bg-primary/10 border border-primary/20 hover:bg-primary/20 active:scale-[0.99] transition-all mt-1"
        >
          <span>{{ t.nav.cta }}</span>
          <span class="material-symbols-outlined text-[18px]">chat</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>