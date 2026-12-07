<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../../composables/useAuth";

const router = useRouter();
const { signIn } = useAuth();

const STORAGE_KEY = "mqtify_admin_login_guard";
const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 10 * 60 * 1000; // 10 minutes

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMsg = ref("");

const attempts = ref(0);
const lockUntil = ref(0);
const now = ref(Date.now());
let timer = null;

const remainingMs = computed(() => Math.max(0, lockUntil.value - now.value));
const isLocked = computed(() => remainingMs.value > 0);

const formattedCountdown = computed(() => {
  const totalSec = Math.ceil(remainingMs.value / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
});

const loadGuardState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    attempts.value = parsed.attempts || 0;
    lockUntil.value = parsed.lockUntil || 0;

    if (lockUntil.value && Date.now() >= lockUntil.value) {
      resetGuardState();
    }
  } catch {
    resetGuardState();
  }
};

const saveGuardState = () => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ attempts: attempts.value, lockUntil: lockUntil.value })
    );
  } catch {}
};

const resetGuardState = () => {
  attempts.value = 0;
  lockUntil.value = 0;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
};

const handleLogin = async () => {
  now.value = Date.now();
  if (isLocked.value) return;

  errorMsg.value = "";
  loading.value = true;
  try {
    await signIn(email.value.trim(), password.value);
    resetGuardState();
    router.push("/admin/solutions");
  } catch (err) {
    attempts.value += 1;
    if (attempts.value >= MAX_ATTEMPTS) {
      lockUntil.value = Date.now() + LOCK_DURATION_MS;
      errorMsg.value = "Too many failed attempts. Login is locked for 10 minutes.";
    } else {
      const left = MAX_ATTEMPTS - attempts.value;
      errorMsg.value = `${err.message || "Invalid email or password."} (${left} attempt${left === 1 ? "" : "s"} remaining)`;
    }
    saveGuardState();
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadGuardState();
  timer = setInterval(() => {
    now.value = Date.now();
    if (lockUntil.value && now.value >= lockUntil.value) {
      resetGuardState();
      errorMsg.value = "";
    }
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section class="min-h-[80vh] py-16 px-gutter-mobile flex items-center justify-center bg-surface">
    <div class="w-full max-w-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-8 shadow-lg space-y-6">
      <div class="space-y-1 text-center">
        <span class="font-mono text-[11px] uppercase tracking-wider text-primary font-bold">MQTify CMS</span>
        <h1 class="font-headline-md text-2xl text-on-surface font-bold">Admin Sign In</h1>
        <p class="font-body-sm text-xs text-on-surface-variant">Manage Solutions & Field Case Studies</p>
      </div>

      <!-- Lockout Banner -->
      <div
        v-if="isLocked"
        class="rounded-xl bg-error-container/30 border border-error/40 p-4 text-center space-y-1.5"
      >
        <span class="material-symbols-outlined text-error text-[26px]">lock_clock</span>
        <p class="text-xs font-bold text-error">Login Temporarily Locked</p>
        <p class="text-xs text-on-surface-variant">
          Too many failed attempts. Try again in
          <span class="font-mono font-bold text-error">{{ formattedCountdown }}</span>
        </p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Email</label>
          <input
            v-model="email"
            type="email"
            required
            :disabled="isLocked || loading"
            autocomplete="email"
            placeholder="admin@mqtify.io"
            class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary disabled:opacity-50"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block font-label-sm text-xs font-semibold text-on-surface">Password</label>
          <input
            v-model="password"
            type="password"
            required
            :disabled="isLocked || loading"
            autocomplete="current-password"
            placeholder="••••••••"
            class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary disabled:opacity-50"
          />
        </div>

        <p v-if="errorMsg && !isLocked" class="text-xs text-error bg-error-container/30 border border-error/30 rounded-lg p-2.5">
          {{ errorMsg }}
        </p>

        <button
          type="submit"
          :disabled="loading || isLocked"
          class="w-full py-3 rounded-xl bg-primary-container text-on-primary font-label-md text-xs font-semibold shadow-sm hover:opacity-95 transition-all disabled:opacity-50"
        >
          {{ isLocked ? `Locked (${formattedCountdown})` : loading ? "Signing in..." : "Sign In" }}
        </button>
      </form>
    </div>
  </section>
</template>