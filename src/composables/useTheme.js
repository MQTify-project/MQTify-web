import { ref } from 'vue';

const STORAGE_KEY = 'mqtify-theme';
const isDark = ref(false);

export function useTheme() {
  const apply = (dark) => {
    isDark.value = dark;
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  };

  const initTheme = () => {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    apply(saved ? saved === 'dark' : prefersDark);
  };

  const toggleTheme = () => {
    const next = !isDark.value;
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {}
  };

  return { isDark, initTheme, toggleTheme };
}