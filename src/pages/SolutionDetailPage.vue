<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { supabase } from "../lib/supabase";
import { useLocale } from "../composables/useLocale";

const route = useRoute();
const { locale } = useLocale();

const formatDate = (dateString) => {
  if (!dateString) return "";
  const d = new Date(dateString);
  return d.toLocaleDateString(locale.value === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const solution = ref(null);
const loading = ref(true);
const notFound = ref(false);

const title = computed(() =>
  solution.value
    ? locale.value === "id"
      ? solution.value.title_id || solution.value.title_en
      : solution.value.title_en || solution.value.title_id
    : "",
);

const summary = computed(() =>
  solution.value
    ? locale.value === "id"
      ? solution.value.summary_id || solution.value.summary_en
      : solution.value.summary_en || solution.value.summary_id
    : "",
);

const renderedContent = computed(() => {
  if (!solution.value) return "";
  const rawMd =
    locale.value === "id"
      ? solution.value.content_id || solution.value.content_en || ""
      : solution.value.content_en || solution.value.content_id || "";
  return DOMPurify.sanitize(marked.parse(rawMd));
});

onMounted(async () => {
  try {
    const { data, error } = await supabase
      .from("solutions")
      .select("*")
      .eq("slug", route.params.slug)
      .single();

    if (error || !data) {
      notFound.value = true;
    } else {
      solution.value = data;
    }
  } catch {
    notFound.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <article
    class="min-h-[80vh] py-12 lg:py-20 px-gutter-mobile lg:px-margin bg-surface">
    <div class="max-w-4xl mx-auto">
      <!-- Back Link -->
      <RouterLink
        to="/solutions"
        class="inline-flex items-center gap-1.5 text-xs font-label-md font-semibold text-on-surface-variant hover:text-primary transition-colors mb-8">
        <span class="material-symbols-outlined text-[18px]">arrow_back</span>
        <span>{{
          locale === "id" ? "Kembali ke Semua Solusi" : "Back to All Solutions"
        }}</span>
      </RouterLink>

      <!-- Loading -->
      <div v-if="loading" class="space-y-4 animate-pulse">
        <div class="h-6 w-28 bg-surface-container rounded"></div>
        <div class="h-10 w-3/4 bg-surface-container rounded"></div>
        <div class="h-72 w-full bg-surface-container rounded-2xl"></div>
      </div>

      <!-- Not Found -->
      <div
        v-else-if="notFound"
        class="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-12 text-center space-y-4">
        <h1 class="font-headline-md text-xl text-on-surface font-bold">
          {{
            locale === "id" ? "Solusi tidak ditemukan" : "Solution not found"
          }}
        </h1>
        <RouterLink
          to="/solutions"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-semibold">
          {{ locale === "id" ? "Lihat Katalog" : "Browse Catalog" }}
        </RouterLink>
      </div>

      <!-- Article Content -->
      <div v-else class="space-y-8">
        <header class="space-y-4">
          <div class="flex items-center gap-3">
            <span
              class="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/25 font-mono text-[11px] font-bold uppercase text-primary">
              {{ solution.category }}
            </span>
            <span
              v-if="solution.author || solution.published_at"
              class="text-xs text-on-surface-variant flex items-center gap-2">
              <span v-if="solution.author" class="font-medium text-on-surface"
                >By {{ solution.author }}</span
              >
              <span v-if="solution.author && solution.published_at">·</span>
              <span v-if="solution.published_at">{{
                formatDate(solution.published_at)
              }}</span>
            </span>
          </div>

          <h1
            class="font-headline-lg text-2xl sm:text-4xl text-on-surface font-bold leading-tight">
            {{ title }}
          </h1>
          <p
            class="font-body-lg text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {{ summary }}
          </p>
        </header>

        <div
          v-if="solution.cover_image_url"
          class="rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest shadow-sm">
          <img
            :src="solution.cover_image_url"
            :alt="title"
            class="w-full max-h-[460px] object-cover" />
        </div>

        <!-- Rendered Markdown Body -->
        <div
          class="prose prose-slate dark:prose-invert max-w-none prose-headings:font-headline-sm prose-a:text-primary prose-img:rounded-xl prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800"
          v-html="renderedContent"></div>

        <!-- Bottom CTA -->
        <div
          class="mt-12 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <h3 class="font-headline-sm text-base font-bold text-on-surface">
              {{
                locale === "id"
                  ? "Ingin menerapkan arsitektur serupa?"
                  : "Want to deploy a similar architecture?"
              }}
            </h3>
            <p class="font-body-sm text-xs text-on-surface-variant">
              {{
                locale === "id"
                  ? "Diskusikan sensor dan gateway Anda bersama tim teknis kami."
                  : "Discuss your sensors and gateways with our engineering team."
              }}
            </p>
          </div>
          <RouterLink
            to="/#consultation"
            class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 transition-all">
            <span>{{
              locale === "id" ? "Tanya Tim Teknis" : "Technical Chat"
            }}</span>
            <span class="material-symbols-outlined text-[18px]"
              >arrow_forward</span
            >
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
