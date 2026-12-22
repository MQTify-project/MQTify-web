<script setup>
import { ref, computed, onMounted } from "vue";
import { supabase } from "../lib/supabase";
import { useLocale } from "../composables/useLocale";

const { locale } = useLocale();

const solutions = ref([]);
const loading = ref(true);
const errorMsg = ref("");
const activeCategory = ref("All");

const categories = computed(() => {
  const unique = new Set(
    solutions.value.map((s) => s.category).filter(Boolean),
  );
  return ["All", ...Array.from(unique)];
});

const filteredSolutions = computed(() => {
  if (activeCategory.value === "All") return solutions.value;
  return solutions.value.filter((s) => s.category === activeCategory.value);
});

const getTitle = (item) =>
  locale.value === "id"
    ? item.title_id || item.title_en
    : item.title_en || item.title_id;
const getSummary = (item) =>
  locale.value === "id"
    ? item.summary_id || item.summary_en
    : item.summary_en || item.summary_id;

onMounted(async () => {
  try {
    const { data, error } = await supabase
      .from("solutions")
      .select(
        "id, slug, category, cover_image_url, title_id, summary_id, title_en, summary_en, sort_order, created_at",
      )
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) throw error;
    solutions.value = data || [];
  } catch (err) {
    errorMsg.value = err.message || "Failed to load solutions.";
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section
    class="min-h-[80vh] pt-10 pb-14 lg:pt-12 lg:pb-20 px-gutter-mobile lg:px-margin bg-surface">
    <div class="max-w-7xl mx-auto space-y-8">
      <!-- Page Header -->
      <div class="max-w-3xl mx-auto space-y-3 text-center">
        <span
          class="font-label-md text-sm uppercase tracking-[0.16em] text-primary font-semibold">
          {{ locale === "id" ? "Katalog Solusi IoT" : "IoT Solutions Catalog" }}
        </span>
        <h1
          class="font-headline-lg text-3xl sm:text-headline-lg text-on-surface font-bold">
          {{
            locale === "id"
              ? "Studi Kasus & Penerapan Lapangan"
              : "Field Use Cases & Reference Architectures"
          }}
        </h1>
        <p
          class="font-body-md text-sm sm:text-body-md text-on-surface-variant leading-relaxed">
          {{
            locale === "id"
              ? "Jelajahi implementasi nyata MQTify di berbagai sektor—lengkap dengan arsitektur perangkat keras, skema MQTT, dan tampilan dashboard."
              : "Explore real-world MQTify deployments across industries—complete with hardware wiring, MQTT schemas, and live dashboard layouts."
          }}
        </p>
      </div>

      <!-- Category Filter Bar -->
      <div
        v-if="!loading && solutions.length"
        class="flex flex-wrap items-center justify-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="activeCategory = cat"
          :class="[
            'px-4 py-1.5 rounded-full font-label-md text-xs transition-all border',
            activeCategory === cat
              ? 'bg-primary-container text-on-primary border-primary-container font-bold shadow-sm'
              : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:text-on-surface',
          ]">
          {{ cat === "All" && locale === "id" ? "Semua" : cat }}
        </button>
      </div>

      <!-- Loading Skeletons -->
      <div
        v-if="loading"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        <div
          v-for="n in 4"
          :key="n"
          class="rounded-2xl bg-surface-container-lowest border border-outline-variant/25 overflow-hidden animate-pulse"
          :class="n === 1 ? 'md:col-span-2 lg:col-span-3 md:flex' : ''">
          <div
            class="h-48 bg-surface-container"
            :class="n === 1 ? 'md:w-1/2 md:h-auto md:min-h-[20rem]' : ''"></div>
          <div class="p-5 space-y-3" :class="n === 1 ? 'md:flex-1' : ''">
            <div class="h-4 w-24 bg-surface-container rounded"></div>
            <div class="h-6 w-3/4 bg-surface-container rounded"></div>
            <div class="h-4 w-full bg-surface-container rounded"></div>
            <div class="h-4 w-2/3 bg-surface-container rounded"></div>
          </div>
        </div>
      </div>

      <!-- Error State -->
      <div
        v-else-if="errorMsg"
        class="rounded-2xl bg-error-container/30 border border-error/30 p-6 text-sm text-error">
        {{ errorMsg }}
      </div>

      <!-- Empty State -->
      <div
        v-else-if="!filteredSolutions.length"
        class="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-12 text-center space-y-3">
        <span
          class="material-symbols-outlined text-[36px] text-on-surface-variant"
          >inventory_2</span
        >
        <p class="font-headline-sm text-base text-on-surface font-bold">
          {{
            locale === "id"
              ? "Belum ada studi kasus dipublikasikan"
              : "No published solutions yet"
          }}
        </p>
        <p class="font-body-sm text-xs text-on-surface-variant">
          {{
            locale === "id"
              ? "Konten baru akan segera hadir."
              : "New field deployments will appear here soon."
          }}
        </p>
      </div>

      <!-- Solutions Card Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        <RouterLink
          v-for="(item, index) in filteredSolutions"
          :key="item.id"
          :to="`/solutions/${item.slug}`"
          class="group rounded-2xl bg-surface-container-lowest border border-outline-variant/30 overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 flex flex-col"
          :class="index === 0 ? 'md:col-span-2 lg:col-span-3 md:flex-row' : ''">
          <!-- Cover Image -->
          <div
            class="relative aspect-[16/10] bg-surface-container overflow-hidden"
            :class="index === 0 ? 'md:w-1/2 md:shrink-0 md:aspect-auto md:min-h-[20rem]' : ''">
            <img
              v-if="item.cover_image_url"
              :src="item.cover_image_url"
              :alt="getTitle(item)"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div
              v-else
              class="absolute inset-0 flex items-center justify-center text-on-surface-variant/40">
              <span class="material-symbols-outlined text-[42px]">hub</span>
            </div>
            <div
              v-if="item.cover_image_url"
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-70% to-surface-container-lowest"
              :class="index === 0 ? 'md:bg-gradient-to-r' : ''"></div>
            <span
              v-if="index !== 0"
              class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/30 font-mono text-[10px] font-bold uppercase text-primary">
              {{ item.category }}
            </span>
          </div>

          <!-- Card Body -->
          <div class="p-5 flex-1 flex flex-col justify-between gap-4" :class="index === 0 ? 'md:p-8' : ''">
            <div class="space-y-2">
              <span
                v-if="index === 0"
                class="inline-block px-2.5 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/30 font-mono text-[10px] font-bold uppercase text-primary">
                {{ item.category }}
              </span>
              <h2
                class="font-headline-sm text-lg text-on-surface font-bold group-hover:text-primary transition-colors leading-snug">
                {{ getTitle(item) }}
              </h2>
              <p
                class="font-body-sm text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                {{ getSummary(item) }}
              </p>
            </div>

            <div
              class="pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs font-semibold text-primary">
              <span>{{
                locale === "id" ? "Baca Selengkapnya" : "Read Case Study"
              }}</span>
              <span
                class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
