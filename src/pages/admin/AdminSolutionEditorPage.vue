<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { supabase } from "../../lib/supabase";

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => Boolean(route.params.id));
const activeLang = ref("en");
const showPreview = ref(false);
const saving = ref(false);
const uploadingCover = ref(false);
const uploadingInline = ref(false);
const errorMsg = ref("");

const categories = ["Aquaculture", "Agriculture", "B2B / Industrial", "Labs & Makers", "General"];

const form = ref({
  slug: "",
  category: "Aquaculture",
  status: "draft",
  sort_order: 0,
  cover_image_url: "",
  title_en: "",
  summary_en: "",
  content_en: "",
  title_id: "",
  summary_id: "",
  content_id: "",
});

const generateSlug = () => {
  const source = form.value.title_en || form.value.title_id || "";
  form.value.slug = source
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const previewHtml = computed(() => {
  const md = activeLang.value === "en" ? form.value.content_en : form.value.content_id;
  return DOMPurify.sanitize(marked.parse(md || "*Nothing to preview yet.*"));
});

const uploadToBucket = async (file) => {
  const ext = file.name.split(".").pop();
  const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("solution-assets").upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("solution-assets").getPublicUrl(filePath);
  return data.publicUrl;
};

const handleCoverUpload = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  uploadingCover.value = true;
  errorMsg.value = "";
  try {
    form.value.cover_image_url = await uploadToBucket(file);
  } catch (err) {
    errorMsg.value = `Cover upload failed: ${err.message}`;
  } finally {
    uploadingCover.value = false;
    e.target.value = "";
  }
};

const handleInlineImageUpload = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  uploadingInline.value = true;
  errorMsg.value = "";
  try {
    const url = await uploadToBucket(file);
    const mdImage = `\n![${file.name}](${url})\n`;
    if (activeLang.value === "en") {
      form.value.content_en += mdImage;
    } else {
      form.value.content_id += mdImage;
    }
  } catch (err) {
    errorMsg.value = `Image upload failed: ${err.message}`;
  } finally {
    uploadingInline.value = false;
    e.target.value = "";
  }
};

const handleSave = async () => {
  errorMsg.value = "";
  if (!form.value.title_en.trim() || !form.value.summary_en.trim()) {
    activeLang.value = "en";
    errorMsg.value = "English (EN) title and short summary are required before saving.";
    return;
  }
  if (!form.value.title_id.trim() || !form.value.summary_id.trim()) {
    activeLang.value = "id";
    errorMsg.value = "Indonesian (ID) title and short summary are required before saving.";
    return;
  }
  if (!form.value.slug) generateSlug();
  saving.value = true;
  try {
    const payload = {
      ...form.value,
      updated_at: new Date().toISOString(),
    };

    if (isEdit.value) {
      const { error } = await supabase.from("solutions").update(payload).eq("id", route.params.id);
      if (error) throw error;
    } else {
      const { error } = await supabase.from("solutions").insert(payload);
      if (error) throw error;
    }
    router.push("/admin/solutions");
  } catch (err) {
    errorMsg.value = err.message || "Failed to save solution.";
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  if (!isEdit.value) return;
  const { data, error } = await supabase.from("solutions").select("*").eq("id", route.params.id).single();
  if (error || !data) {
    errorMsg.value = "Failed to load solution.";
    return;
  }
  Object.assign(form.value, data);
});
</script>

<template>
  <section class="min-h-[80vh] py-10 lg:py-16 px-gutter-mobile lg:px-margin bg-surface">
    <form @submit.prevent="handleSave" class="max-w-5xl mx-auto space-y-6">
      <!-- Header -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/25 pb-4">
        <div class="flex items-center gap-3">
          <RouterLink
            to="/admin/solutions"
            class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high"
          >
            <span class="material-symbols-outlined text-[20px]">arrow_back</span>
          </RouterLink>
          <h1 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">
            {{ isEdit ? "Edit Solution" : "New Solution" }}
          </h1>
        </div>

        <div class="flex items-center gap-2.5">
          <select
            v-model="form.status"
            class="px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-semibold text-on-surface"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button
            type="submit"
            :disabled="saving"
            class="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 disabled:opacity-50"
          >
            {{ saving ? "Saving..." : "Save Solution" }}
          </button>
        </div>
      </div>

      <p v-if="errorMsg" class="text-xs text-error bg-error-container/30 border border-error/30 p-3 rounded-xl">
        {{ errorMsg }}
      </p>

      <!-- Metadata Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5">
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-label-sm text-xs font-semibold text-on-surface">Slug (URL)</label>
            <button type="button" @click="generateSlug" class="font-mono text-[10px] text-primary hover:underline">
              Auto-generate
            </button>
          </div>
          <input
            v-model="form.slug"
            type="text"
            required
            placeholder="tambak-udang-subang"
            class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Category</label>
          <select
            v-model="form.category"
            class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface"
          >
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Sort Order</label>
          <input
            v-model.number="form.sort_order"
            type="number"
            class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface"
          />
        </div>

        <!-- Cover Image -->
        <div class="md:col-span-3 space-y-2 pt-2 border-t border-outline-variant/20">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Cover Image</label>
          <div class="flex flex-wrap items-center gap-3">
            <input
              v-model="form.cover_image_url"
              type="url"
              placeholder="https://... (or upload a file)"
              class="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface"
            />
            <label class="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high">
              <span class="material-symbols-outlined text-[16px]">upload</span>
              <span>{{ uploadingCover ? "Uploading..." : "Upload Cover" }}</span>
              <input type="file" accept="image/*" class="hidden" @change="handleCoverUpload" :disabled="uploadingCover" />
            </label>
          </div>
          <img
            v-if="form.cover_image_url"
            :src="form.cover_image_url"
            alt="Cover preview"
            class="h-32 rounded-xl object-cover border border-outline-variant/30 mt-2"
          />
        </div>
      </div>

      <!-- Bilingual Content Editor -->
      <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20 pb-3">
          <div class="inline-flex p-1 rounded-xl bg-surface-container-low border border-outline-variant/25">
            <button
              type="button"
              @click="activeLang = 'en'"
              :class="[
                'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all',
                activeLang === 'en' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
              ]"
            >
              English (EN)
            </button>
            <button
              type="button"
              @click="activeLang = 'id'"
              :class="[
                'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all',
                activeLang === 'id' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
              ]"
            >
              Indonesia (ID)
            </button>
          </div>

          <div class="flex items-center gap-2">
            <label class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high">
              <span class="material-symbols-outlined text-[16px]">add_photo_alternate</span>
              <span>{{ uploadingInline ? "Uploading..." : "Insert Image" }}</span>
              <input type="file" accept="image/*" class="hidden" @change="handleInlineImageUpload" :disabled="uploadingInline" />
            </label>
            <button
              type="button"
              @click="showPreview = !showPreview"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high"
            >
              <span class="material-symbols-outlined text-[16px]">{{ showPreview ? "edit" : "visibility" }}</span>
              <span>{{ showPreview ? "Edit" : "Preview" }}</span>
            </button>
          </div>
        </div>

        <!-- Title & Summary -->
        <div class="space-y-3">
          <div class="space-y-1">
            <label class="block font-label-sm text-xs font-semibold text-on-surface">
              Title ({{ activeLang.toUpperCase() }})
            </label>
            <input
              v-if="activeLang === 'en'"
              v-model="form.title_en"
              type="text"
              required
              placeholder="e.g. Subang Vannamei Shrimp Pond Monitoring"
              class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"
            />
            <input
              v-else
              v-model="form.title_id"
              type="text"
              required
              placeholder="mis. Monitoring Tambak Udang Vaname Subang"
              class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"
            />
          </div>

          <div class="space-y-1">
            <label class="block font-label-sm text-xs font-semibold text-on-surface">
              Short Summary ({{ activeLang.toUpperCase() }})
            </label>
            <textarea
              v-if="activeLang === 'en'"
              v-model="form.summary_en"
              rows="2"
              required
              placeholder="2-3 sentence overview shown on the catalog card..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"
            ></textarea>
            <textarea
              v-else
              v-model="form.summary_id"
              rows="2"
              required
              placeholder="Ringkasan 2-3 kalimat yang tampil di kartu katalog..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"
            ></textarea>
          </div>

          <!-- Markdown Editor or Live Preview -->
          <div class="space-y-1">
            <label class="block font-label-sm text-xs font-semibold text-on-surface">
              Content ({{ activeLang.toUpperCase() }} · Markdown supported)
            </label>

            <div
              v-if="showPreview"
              class="min-h-[320px] p-5 rounded-xl bg-surface-container-low border border-outline-variant/30 prose prose-slate dark:prose-invert max-w-none"
              v-html="previewHtml"
            ></div>

            <template v-else>
              <textarea
                v-if="activeLang === 'en'"
                v-model="form.content_en"
                rows="14"
                placeholder="## Architecture&#10;Write your case study in Markdown..."
                class="w-full px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs leading-relaxed text-on-surface"
              ></textarea>
              <textarea
                v-else
                v-model="form.content_id"
                rows="14"
                placeholder="## Arsitektur&#10;Tulis studi kasus dalam format Markdown..."
                class="w-full px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs leading-relaxed text-on-surface"
              ></textarea>
            </template>
          </div>
        </div>
      </div>
    </form>
  </section>
</template>