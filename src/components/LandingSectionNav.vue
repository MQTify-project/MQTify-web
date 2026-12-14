<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useLocale } from "../composables/useLocale";

const { locale } = useLocale();

const activeId = ref("hero");
const mobileOpen = ref(false);
let observer = null;

const activeSection = computed(
  () =>
    sections.value.find((s) => s.id === activeId.value) || sections.value[0],
);

const sections = computed(() => [
  {
    id: "hero",
    num: "01",
    label: locale.value === "id" ? "Ringkasan" : "Overview",
  },
  {
    id: "architecture",
    num: "02",
    label: locale.value === "id" ? "Arsitektur" : "Architecture",
  },
  {
    id: "features",
    num: "03",
    label: locale.value === "id" ? "Fitur" : "Features",
  },
  {
    id: "solutions",
    num: "04",
    label: locale.value === "id" ? "Solusi" : "Solutions",
  },
  {
    id: "pricing",
    num: "05",
    label: locale.value === "id" ? "Harga" : "Pricing",
  },
  {
    id: "consultation",
    num: "06",
    label: locale.value === "id" ? "Kontak" : "Contact",
  },
]);

const scrollTo = (id) => {
  mobileOpen.value = false;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const handleWindowScroll = () => {
  // Only check bottom-edge stickiness if the user has scrolled significantly down the page
  if (window.scrollY < 300) {
    return;
  }

  const scrollBottom = window.innerHeight + window.scrollY;
  const pageHeight = document.documentElement.scrollHeight;

  if (scrollBottom >= pageHeight - 80) {
    activeId.value = "consultation";
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleWindowScroll, { passive: true });

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id;
        }
      });
    },
    { rootMargin: "-20% 0px -50% 0px", threshold: 0.1 },
  );

  sections.value.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleWindowScroll);
  if (observer) observer.disconnect();
});
</script>

<template>
  <!-- DESKTOP: Right-Side Floating Section Rail -->
  <aside
    aria-label="Page sections"
    class="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5">
    <button
      v-for="item in sections"
      :key="item.id"
      type="button"
      @click="scrollTo(item.id)"
      class="group flex items-center gap-2.5 py-1 pl-2.5 pr-1 rounded-full transition-all">
      <!-- Label pill: visible on active or hover -->
      <span
        :class="[
          'font-mono text-[11px] px-2.5 py-0.5 rounded-full border backdrop-blur-md transition-all duration-200',
          activeId === item.id
            ? 'opacity-100 translate-x-0 bg-surface-container-lowest/90 border-primary/40 text-primary font-semibold shadow-sm'
            : 'opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 bg-surface-container-lowest/85 border-outline-variant/30 text-on-surface-variant',
        ]">
        {{ item.num }} · {{ item.label }}
      </span>

      <!-- Indicator tick -->
      <span
        :class="[
          'block rounded-full transition-all duration-300',
          activeId === item.id
            ? 'w-2.5 h-6 bg-primary shadow-[0_0_8px_rgba(16,185,129,0.5)]'
            : 'w-2 h-2 bg-outline-variant/60 group-hover:bg-on-surface-variant',
        ]"></span>
    </button>
  </aside>

  <!-- MOBILE / TABLET: Bottom-Right Floating Jump Button -->
  <div
    class="xl:hidden fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2">
    <div
      v-if="mobileOpen"
      class="w-52 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/30 shadow-2xl p-2 space-y-1">
      <p
        class="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant px-2.5 pt-1 pb-1 border-b border-outline-variant/20">
        {{ locale === "id" ? "Di Halaman Ini" : "On This Page" }}
      </p>
      <button
        v-for="item in sections"
        :key="item.id"
        type="button"
        @click="scrollTo(item.id)"
        :class="[
          'w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors text-left',
          activeId === item.id
            ? 'bg-primary/15 text-primary font-bold'
            : 'text-on-surface-variant hover:bg-surface-container',
        ]">
        <span>{{ item.label }}</span>
        <span class="font-mono text-[10px] opacity-70">{{ item.num }}</span>
      </button>
    </div>

    <button
      type="button"
      @click="mobileOpen = !mobileOpen"
      class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/40 text-on-surface shadow-lg font-label-sm text-xs font-semibold transition-all">
      <span class="material-symbols-outlined text-[18px] text-primary">
        {{ mobileOpen ? "close" : "toc" }}
      </span>
      <span class="font-mono text-[10px] text-primary">{{
        activeSection.num
      }}</span>
      <span>{{ activeSection.label }}</span>
    </button>
  </div>
</template>
