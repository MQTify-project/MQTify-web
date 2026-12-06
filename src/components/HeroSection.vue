<script setup>
import { ref } from "vue";
import { useLocale } from "../composables/useLocale";

const { t } = useLocale();

// Replace with your YouTube Video ID (e.g. 'dQw4w9WgXcQ') when ready.
// Leaving it empty or null will keep the interactive preview poster active.
const youtubeVideoId = ref("");
const isPlaying = ref(false);

const playVideo = () => {
  if (youtubeVideoId.value) {
    isPlaying.value = true;
  }
};
</script>

<template>
  <section
    id="hero"
    class="relative bg-cover bg-center py-8 sm:py-12 lg:py-24 px-gutter-mobile lg:px-margin overflow-hidden">
    <div
      class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
      <!-- Left Column -->
      <div class="lg:col-span-7 space-y-space-lg">
        <div
          data-reveal
          class="reveal-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md border border-primary/15">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span>{{ t.hero.badge }}</span>
        </div>

        <h1
          data-reveal
          class="reveal-fade-up delay-100 font-headline-xl text-headline-xl-mobile lg:text-headline-xl text-on-surface">
          {{ t.hero.headline }}
        </h1>

        <p
          data-reveal
          class="reveal-fade-up delay-200 font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          {{ t.hero.subheadline }}
        </p>

        <!-- Primary CTAs -->
        <div
          data-reveal
          class="reveal-fade-up delay-300 flex flex-wrap items-center gap-space-md pt-2">
          <RouterLink
            to="/#pricing"
            class="inline-flex items-center justify-center gap-2 font-label-md text-label-md bg-primary-container text-on-primary px-space-lg py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
            <span>{{ t.hero.ctaPrimary }}</span>
            <span class="material-symbols-outlined text-[18px]"
              >arrow_forward</span
            >
          </RouterLink>
          <RouterLink
            to="/#consultation"
            class="inline-flex items-center justify-center gap-2 font-label-md text-label-md bg-surface-container-lowest text-on-surface border border-outline-variant/40 px-space-lg py-3.5 rounded-xl hover:bg-surface-container hover:border-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
            <span class="material-symbols-outlined text-[18px]">forum</span>
            <span>{{ t.hero.ctaSecondary }}</span>
          </RouterLink>
        </div>

        <!-- Hardware Ecosystem Badge Row -->
        <div class="pt-4 space-y-2.5">
          <p
            class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            {{ t.hero.hardwareLabel }}
          </p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="hw in t.hero.hardwareBadges"
              :key="hw"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest/90 border border-outline-variant/30 font-label-md text-label-md text-on-surface shadow-sm">
              <span class="material-symbols-outlined text-[16px] text-primary"
                >memory</span
              >
              {{ hw }}
            </span>
          </div>
        </div>
      </div>

      <!-- Right Column: 16:9 YouTube Video Container -->
      <div data-reveal class="lg:col-span-5 mt-6 lg:mt-0 reveal-scale-up delay-200">
        <div
          class="relative w-full rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-1.5 sm:p-3 overflow-hidden">
          <!-- Active YouTube iframe -->
          <div
            v-if="isPlaying && youtubeVideoId"
            class="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              class="w-full h-full"
              :src="`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&rel=0`"
              title="MQTify Demo Video"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen></iframe>
          </div>

          <!-- Video Placeholder / Poster -->
          <div
            v-else
            @click="playVideo"
            :class="[
              'relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 flex flex-col justify-between p-4 group transition-all select-none',
              youtubeVideoId ? 'cursor-pointer' : 'cursor-default',
            ]">
            <!-- Ambient Backdrop Overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none"></div>

            <!-- Top Header Badges -->
            <div
              class="relative z-10 flex items-center justify-between text-white">
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md font-label-sm text-[11px] text-white">
                <span
                  class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span class="font-semibold tracking-wider">{{
                  t.hero.videoBadges?.productDemo || "PRODUCT DEMO"
                }}</span>
              </span>

              <span
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md font-label-sm text-[11px] text-white/90">
                <span class="material-symbols-outlined text-[14px]"
                  >videocam</span
                >
                <span>YouTube</span>
              </span>
            </div>

            <!-- Center Play / Teaser Trigger -->
            <div
              class="relative z-10 flex flex-col items-center justify-center gap-2.5 my-auto">
              <div
                :class="[
                  'w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300',
                  youtubeVideoId
                    ? 'bg-primary text-slate-950 group-hover:scale-110 group-hover:opacity-95'
                    : 'bg-white/15 text-white/80 border border-white/20',
                ]">
                <span
                  :class="['material-symbols-outlined text-[36px]', { 'translate-x-0.5': youtubeVideoId }]"
                  style="font-variation-settings: 'FILL' 1;">
                  {{ youtubeVideoId ? "play_arrow" : "play_disabled" }}
                </span>
              </div>
              <span
                class="font-label-md text-label-md text-white bg-black/60 px-3.5 py-1 rounded-full backdrop-blur-sm border border-white/20">
                {{
                  youtubeVideoId
                    ? t.hero.videoBadges?.playVideo || "Tonton Demo Video"
                    : t.hero.videoBadges?.comingSoon ||
                      "Video Demo Segera Hadir"
                }}
              </span>
            </div>

            <!-- Bottom Progress / Info Bar -->
            <div
              class="relative z-10 flex items-center justify-between text-white/70 font-label-sm text-[11px] pt-2">
              <span class="flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                {{ t.hero.videoBadges?.walkthrough || "Live App Walkthrough" }}
              </span>
              <span class="font-mono">16:9 HD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
