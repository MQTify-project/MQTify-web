<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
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

const categories = [
  "Aquaculture",
  "Agriculture",
  "B2B / Industrial",
  "Labs & Makers",
  "General",
];
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

// Baseline state for dirty-checking
const initialSnapshot = ref("");
const isSavedSuccessfully = ref(false);

const takeSnapshot = () => {
  const { id, created_at, updated_at, ...clean } = form.value;
  return JSON.stringify(clean);
};

const isDirty = computed(() => {
  if (isSavedSuccessfully.value || !initialSnapshot.value) return false;
  return takeSnapshot() !== initialSnapshot.value;
});

// Guard 1: Browser Refresh, Tab Close, External Navigation
const handleBeforeUnload = (e) => {
  if (isDirty.value) {
    e.preventDefault();
    // Modern browsers show standard localized warning dialogs
    e.returnValue =
      "Text is not saved, are you sure you want to leave the page?";
    return e.returnValue;
  }
};

// Guard 2: Vue Router In-App Navigation (Back link, Header nav, Logo click)
onBeforeRouteLeave((to, from, next) => {
  if (isDirty.value && !isSavedSuccessfully.value) {
    const confirmLeave = window.confirm(
      "Text is not saved, are you sure you want to leave the page?",
    );
    if (confirmLeave) {
      next();
    } else {
      next(false);
    }
  } else {
    next();
  }
});

const form = ref({
  slug: "",
  category: "Aquaculture",
  status: "draft",
  sort_order: 0,
  author: "MQTify Team",
  published_at: new Date().toISOString().split("T")[0], // YYYY-MM-DD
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
  const md =
    activeLang.value === "en" ? form.value.content_en : form.value.content_id;
  return DOMPurify.sanitize(marked.parse(md || "*Nothing to preview yet.*"));
});

const uploadToBucket = async (file) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Only JPG, PNG, and WebP images are allowed.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image must be smaller than 5 MB.");
  }

  const extMap = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const ext = extMap[file.type];
  const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from("solution-assets")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });
  if (error) throw error;

  const { data } = supabase.storage
    .from("solution-assets")
    .getPublicUrl(filePath);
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
    errorMsg.value =
      "English (EN) title and short summary are required before saving.";
    return;
  }
  if (!form.value.title_id.trim() || !form.value.summary_id.trim()) {
    activeLang.value = "id";
    errorMsg.value =
      "Indonesian (ID) title and short summary are required before saving.";
    return;
  }
  if (!form.value.slug) generateSlug();
  saving.value = true;

  try {
    const { id, created_at, ...cleanFields } = form.value;
    const payload = {
      ...cleanFields,
      updated_at: new Date().toISOString(),
    };

    if (isEdit.value) {
      const { error } = await supabase
        .from("solutions")
        .update(payload)
        .eq("id", route.params.id);
      if (error) throw error;
    } else {
      const { error } = await supabase.from("solutions").insert(payload);
      if (error) throw error;
    }

    // Bypass unsaved changes warning on intentional save
    isSavedSuccessfully.value = true;
    router.push("/admin/solutions");
  } catch (err) {
    errorMsg.value = err.message || "Failed to save solution.";
  } finally {
    saving.value = false;
  }
};

const contentTextareaRef = ref(null);

const mdTools = [
  { id: "h2", label: "H2", title: "Section Title (H2)" },
  { id: "h3", label: "H3", title: "Sub-heading (H3)" },
  { id: "bold", icon: "format_bold", title: "Bold" },
  { id: "italic", icon: "format_italic", title: "Italic" },
  { id: "list", icon: "format_list_bulleted", title: "Bullet List" },
  { id: "link", icon: "link", title: "Insert Link" },
  { id: "code", icon: "code", title: "Code / JSON Block" },
  { id: "table", icon: "table_chart", title: "Insert Table" },
  { id: "hr", icon: "horizontal_rule", title: "Section Divider" },
];

const insertMarkdown = async (type) => {
  if (showPreview.value) showPreview.value = false;
  await nextTick();

  const field = activeLang.value === "en" ? "content_en" : "content_id";
  const current = form.value[field] || "";
  const el = contentTextareaRef.value;

  // Save current scroll position inside the textarea
  const savedScrollTop = el ? el.scrollTop : 0;

  // Determine cursor boundaries
  const start =
    el && el.selectionStart !== null ? el.selectionStart : current.length;
  const end = el && el.selectionEnd !== null ? el.selectionEnd : current.length;
  const selected = current.slice(start, end);

  const templates = {
    h2: { text: `\n## ${selected || "Section Title"}\n`, cursorOffset: 4 },
    h3: { text: `\n### ${selected || "Sub-heading"}\n`, cursorOffset: 5 },
    bold: { text: `**${selected || "bold text"}**`, cursorOffset: 2 },
    italic: { text: `*${selected || "italic text"}*`, cursorOffset: 1 },
    list: {
      text: `\n- ${selected || "Item 1"}\n- Item 2\n- Item 3\n`,
      cursorOffset: 3,
    },
    link: {
      text: `[${selected || "Link text"}](https://example.com)`,
      cursorOffset: 1,
    },
    code: {
      text: `\n\`\`\`json\n${selected || '{\n  "sensor": "value"\n}'}\n\`\`\`\n`,
      cursorOffset: 9,
    },
    table: {
      text: `\n| Parameter | Value | Notes |\n| :--- | :--- | :--- |\n| Sensor | ESP32 | Example |\n| Protocol | MQTT | Port 8883 |\n`,
      cursorOffset: 3,
    },
    hr: { text: `\n---\n`, cursorOffset: 5 },
  };

  const tpl = templates[type];
  if (!tpl) return;

  // Insert the template at the cursor position
  form.value[field] = current.slice(0, start) + tpl.text + current.slice(end);

  await nextTick();

  if (el) {
    // Focus without triggering a window jump
    el.focus({ preventScroll: true });

    // Restore the textarea scroll position
    el.scrollTop = savedScrollTop;

    // Set cursor right after the inserted text or around selected placeholder
    const newPos = start + tpl.text.length;
    el.setSelectionRange(newPos, newPos);
  }
};

onMounted(async () => {
  window.addEventListener("beforeunload", handleBeforeUnload);

  if (isEdit.value) {
    const { data, error } = await supabase
      .from("solutions")
      .select("*")
      .eq("id", route.params.id)
      .single();

    if (error || !data) {
      errorMsg.value = "Failed to load solution.";
      return;
    }

    // Normalize date to YYYY-MM-DD for <input type="date">
    if (data.published_at) {
      data.published_at = String(data.published_at).split("T")[0];
    }
    Object.assign(form.value, data);
  }

  initialSnapshot.value = takeSnapshot();
});

onBeforeUnmount(() => {
  window.removeEventListener("beforeunload", handleBeforeUnload);
});
</script>

<template>
  <section
    class="min-h-[80vh] py-8 lg:py-10 px-gutter-mobile lg:px-margin bg-surface">
    <form @submit.prevent="handleSave" class="max-w-7xl mx-auto space-y-5">
      <!-- Top Action Bar -->
      <div
        class="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/25 pb-4">
        <div class="flex items-center gap-3">
          <RouterLink
            to="/admin/solutions"
            class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high">
            <span class="material-symbols-outlined text-[20px]"
              >arrow_back</span
            >
          </RouterLink>
          <h1
            class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold flex items-center gap-2">
            <span>{{ isEdit ? "Edit Solution" : "New Solution" }}</span>
            <span
              v-if="isDirty"
              class="w-2 h-2 rounded-full bg-amber-400"
              title="Unsaved changes"></span>
          </h1>
        </div>

        <div class="flex items-center gap-2.5">
          <select
            v-model="form.status"
            class="px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs font-semibold text-on-surface">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button
            type="submit"
            :disabled="saving"
            class="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 disabled:opacity-50">
            {{ saving ? "Saving..." : "Save Solution" }}
          </button>
        </div>
      </div>

      <p
        v-if="errorMsg"
        class="text-xs text-error bg-error-container/30 border border-error/30 p-3 rounded-xl">
        {{ errorMsg }}
      </p>

      <!-- Responsive Split Grid: Vertical on Mobile, Horizontal on Desktop -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- LEFT COLUMN (Desktop): Bilingual Content Editor -->
        <div
          class="lg:col-span-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 space-y-4">
          <div
            class="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20 pb-3">
            <div
              class="inline-flex p-1 rounded-xl bg-surface-container-low border border-outline-variant/25">
              <button
                type="button"
                @click="activeLang = 'en'"
                :class="[
                  'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all',
                  activeLang === 'en'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface-variant',
                ]">
                English (EN)
              </button>
              <button
                type="button"
                @click="activeLang = 'id'"
                :class="[
                  'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all',
                  activeLang === 'id'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface-variant',
                ]">
                Indonesia (ID)
              </button>
            </div>

            <div class="flex items-center gap-2">
              <label
                class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high">
                <span class="material-symbols-outlined text-[16px]"
                  >add_photo_alternate</span
                >
                <span>{{
                  uploadingInline ? "Uploading..." : "Insert Image"
                }}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  class="hidden"
                  @change="handleInlineImageUpload"
                  :disabled="uploadingInline" />
              </label>
              <button
                type="button"
                @click="showPreview = !showPreview"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high">
                <span class="material-symbols-outlined text-[16px]">{{
                  showPreview ? "edit" : "visibility"
                }}</span>
                <span>{{ showPreview ? "Edit" : "Preview" }}</span>
              </button>
            </div>
          </div>

          <div class="space-y-3">
            <div class="space-y-1">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface">
                Title ({{ activeLang.toUpperCase() }})
              </label>
              <input
                v-if="activeLang === 'en'"
                v-model="form.title_en"
                type="text"
                required
                placeholder="e.g. Subang Vannamei Shrimp Pond Monitoring"
                class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface" />
              <input
                v-else
                v-model="form.title_id"
                type="text"
                required
                placeholder="mis. Monitoring Tambak Udang Vaname Subang"
                class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface" />
            </div>

            <div class="space-y-1">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface">
                Short Summary ({{ activeLang.toUpperCase() }})
              </label>
              <textarea
                v-if="activeLang === 'en'"
                v-model="form.summary_en"
                rows="2"
                required
                placeholder="2-3 sentence overview shown on the catalog card..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"></textarea>
              <textarea
                v-else
                v-model="form.summary_id"
                rows="2"
                required
                placeholder="Ringkasan 2-3 kalimat yang tampil di kartu katalog..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface"></textarea>
            </div>

            <div class="space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label
                  class="block font-label-sm text-xs font-semibold text-on-surface">
                  Content ({{ activeLang.toUpperCase() }} · Markdown supported)
                </label>

                <!-- Markdown Assist Toolbar -->
                <div
                  v-if="!showPreview"
                  class="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-container-low border border-outline-variant/25">
                  <button
                    v-for="tool in mdTools"
                    :key="tool.id"
                    type="button"
                    :title="tool.title"
                    @click="insertMarkdown(tool.id)"
                    class="inline-flex items-center justify-center h-7 min-w-[28px] px-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors">
                    <span
                      v-if="tool.icon"
                      class="material-symbols-outlined text-[16px]"
                      >{{ tool.icon }}</span
                    >
                    <span v-else class="font-mono text-[11px] font-bold">{{
                      tool.label
                    }}</span>
                  </button>
                </div>
              </div>

              <div
                v-if="showPreview"
                class="min-h-[380px] max-h-[60vh] overflow-y-auto p-5 rounded-xl bg-surface-container-low border border-outline-variant/30 prose prose-slate dark:prose-invert max-w-none"
                v-html="previewHtml"></div>

              <textarea
                v-else
                ref="contentTextareaRef"
                :value="activeLang === 'en' ? form.content_en : form.content_id"
                @input="
                  (e) =>
                    activeLang === 'en'
                      ? (form.content_en = e.target.value)
                      : (form.content_id = e.target.value)
                "
                rows="16"
                :placeholder="
                  activeLang === 'en'
                    ? '## Architecture\nWrite your case study in Markdown...'
                    : '## Arsitektur\nTulis studi kasus dalam format Markdown...'
                "
                class="w-full px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs leading-relaxed text-on-surface"></textarea>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: Metadata & Cover Image (Sticky) -->
        <aside
          class="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-5 space-y-4">
          <p
            class="font-mono text-[11px] uppercase tracking-wider text-primary font-bold border-b border-outline-variant/20 pb-2">
            Publishing Metadata
          </p>

          <!-- Slug -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="font-label-sm text-xs font-semibold text-on-surface"
                >Slug (URL)</label
              >
              <button
                type="button"
                @click="generateSlug"
                class="font-mono text-[10px] text-primary hover:underline">
                Auto-generate
              </button>
            </div>
            <input
              v-model="form.slug"
              type="text"
              required
              placeholder="tambak-udang-subang"
              class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface" />
          </div>

          <!-- Category & Sort Order -->
          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface"
                >Category</label
              >
              <select
                v-model="form.category"
                class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface">
                <option v-for="cat in categories" :key="cat" :value="cat">
                  {{ cat }}
                </option>
              </select>
            </div>

            <div class="space-y-1.5">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface"
                >Sort Order</label
              >
              <input
                v-model.number="form.sort_order"
                type="number"
                class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface" />
            </div>
          </div>

          <!-- Author & Published Date -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface"
                >Author</label
              >
              <input
                v-model="form.author"
                type="text"
                placeholder="MQTify Team"
                class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface" />
            </div>

            <div class="space-y-1.5">
              <label
                class="block font-label-sm text-xs font-semibold text-on-surface"
                >Published Date</label
              >
              <input
                v-model="form.published_at"
                type="date"
                class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface" />
            </div>
          </div>

          <!-- Cover Image -->
          <div class="space-y-2 pt-3 border-t border-outline-variant/20">
            <label
              class="block font-label-sm text-xs font-semibold text-on-surface"
              >Cover Image</label
            >
            <input
              v-model="form.cover_image_url"
              type="url"
              placeholder="https://... (or upload below)"
              class="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 font-mono text-xs text-on-surface" />
            <label
              class="w-full cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high">
              <span class="material-symbols-outlined text-[16px]">upload</span>
              <span>{{
                uploadingCover ? "Uploading..." : "Upload Cover (JPG/PNG/WebP)"
              }}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                class="hidden"
                @change="handleCoverUpload"
                :disabled="uploadingCover" />
            </label>
            <img
              v-if="form.cover_image_url"
              :src="form.cover_image_url"
              alt="Cover preview"
              class="w-full h-36 rounded-xl object-cover border border-outline-variant/30 mt-2" />
          </div>
        </aside>
      </div>
    </form>
  </section>
</template>
