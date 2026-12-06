<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../composables/useAuth";

const router = useRouter();
const { user, signOut } = useAuth();

const items = ref([]);
const loading = ref(true);
const errorMsg = ref("");

const fetchAll = async () => {
  loading.value = true;
  errorMsg.value = "";
  try {
    const { data, error } = await supabase
      .from("solutions")
      .select("id, slug, category, status, title_en, title_id, sort_order, updated_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    items.value = data || [];
  } catch (err) {
    errorMsg.value = err.message;
  } finally {
    loading.value = false;
  }
};

const toggleStatus = async (item) => {
  const nextStatus = item.status === "published" ? "draft" : "published";
  const { error } = await supabase
    .from("solutions")
    .update({ status: nextStatus, updated_at: new Date().toISOString() })
    .eq("id", item.id);

  if (!error) item.status = nextStatus;
};

const deleteItem = async (item) => {
  if (!window.confirm(`Delete "${item.title_en || item.title_id}"? This cannot be undone.`)) return;
  const { error } = await supabase.from("solutions").delete().eq("id", item.id);
  if (!error) items.value = items.value.filter((i) => i.id !== item.id);
};

const handleLogout = async () => {
  await signOut();
  router.push("/admin/login");
};

onMounted(fetchAll);
</script>

<template>
  <section class="min-h-[80vh] py-10 lg:py-16 px-gutter-mobile lg:px-margin bg-surface">
    <div class="max-w-6xl mx-auto space-y-6">
      <!-- Top Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/25 pb-5">
        <div>
          <span class="font-mono text-[11px] uppercase text-primary font-bold">MQTify CMS</span>
          <h1 class="font-headline-md text-2xl text-on-surface font-bold">Manage Solutions</h1>
          <p class="font-mono text-[11px] text-on-surface-variant mt-0.5">{{ user?.email }}</p>
        </div>

        <div class="flex items-center gap-2.5">
          <RouterLink
            to="/admin/solutions/new"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95"
          >
            <span class="material-symbols-outlined text-[18px]">add</span>
            <span>New Solution</span>
          </RouterLink>
          <button
            type="button"
            @click="handleLogout"
            class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-md text-xs font-semibold hover:bg-surface-container-high"
          >
            <span class="material-symbols-outlined text-[18px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <p v-if="errorMsg" class="text-xs text-error bg-error-container/30 p-3 rounded-xl">{{ errorMsg }}</p>

      <!-- Table -->
      <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 overflow-x-auto shadow-sm">
        <div v-if="loading" class="p-8 text-center text-sm text-on-surface-variant">Loading solutions...</div>
        <div v-else-if="!items.length" class="p-10 text-center space-y-3">
          <p class="text-sm text-on-surface-variant">No solutions created yet.</p>
          <RouterLink
            to="/admin/solutions/new"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-semibold"
          >
            Create your first solution
          </RouterLink>
        </div>

        <table v-else class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-outline-variant/25 bg-surface-container-low/60 font-mono text-[11px] uppercase text-on-surface-variant">
              <th class="py-3 px-4">Title / Slug</th>
              <th class="py-3 px-4">Category</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4">Order</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-outline-variant/20">
            <tr v-for="item in items" :key="item.id" class="hover:bg-surface-container/30 transition-colors">
              <td class="py-3.5 px-4">
                <p class="font-semibold text-on-surface">{{ item.title_en || item.title_id }}</p>
                <p class="font-mono text-[11px] text-on-surface-variant">/solutions/{{ item.slug }}</p>
              </td>
              <td class="py-3.5 px-4">
                <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                  {{ item.category }}
                </span>
              </td>
              <td class="py-3.5 px-4">
                <button
                  type="button"
                  @click="toggleStatus(item)"
                  :class="[
                    'px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase transition-colors',
                    item.status === 'published'
                      ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                      : 'bg-surface-container text-on-surface-variant border border-outline-variant/30'
                  ]"
                >
                  {{ item.status }}
                </button>
              </td>
              <td class="py-3.5 px-4 font-mono text-xs text-on-surface-variant">{{ item.sort_order }}</td>
              <td class="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                <RouterLink
                  :to="`/admin/solutions/${item.id}/edit`"
                  class="inline-flex items-center px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high"
                >
                  Edit
                </RouterLink>
                <button
                  type="button"
                  @click="deleteItem(item)"
                  class="inline-flex items-center px-3 py-1.5 rounded-lg bg-error/10 text-error text-xs font-semibold hover:bg-error/20"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>