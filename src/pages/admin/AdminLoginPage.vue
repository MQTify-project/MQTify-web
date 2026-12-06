<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../../composables/useAuth";

const router = useRouter();
const { signIn } = useAuth();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMsg = ref("");

const handleLogin = async () => {
  errorMsg.value = "";
  loading.value = true;
  try {
    await signIn(email.value.trim(), password.value);
    router.push("/admin/solutions");
  } catch (err) {
    errorMsg.value = err.message || "Invalid email or password.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <section class="min-h-[80vh] py-16 px-gutter-mobile flex items-center justify-center bg-surface">
    <div class="w-full max-w-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-8 shadow-lg space-y-6">
      <div class="space-y-1 text-center">
        <span class="font-mono text-[11px] uppercase tracking-wider text-primary font-bold">MQTify CMS</span>
        <h1 class="font-headline-md text-2xl text-on-surface font-bold">Admin Sign In</h1>
        <p class="font-body-sm text-xs text-on-surface-variant">Manage Solutions & Field Case Studies</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Email</label>
          <input
            v-model="email"
            type="email"
            required
            autocomplete="email"
            placeholder="admin@mqtify.io"
            class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Password</label>
          <input
            v-model="password"
            type="password"
            required
            autocomplete="current-password"
            placeholder="••••••••"
            class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <p v-if="errorMsg" class="text-xs text-error bg-error-container/30 border border-error/30 rounded-lg p-2.5">
          {{ errorMsg }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 transition-all disabled:opacity-50"
        >
          {{ loading ? "Signing in..." : "Sign In" }}
        </button>
      </form>
    </div>
  </section>
</template>