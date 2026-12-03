import { ref, computed } from 'vue';
import id from '../locales/id';
import en from '../locales/en';

const STORAGE_KEY = 'mqtify-locale';
const dictionaries = { id, en };

const getInitialLocale = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && dictionaries[saved]) return saved;
  } catch (err) {
    console.warn('Unable to read saved locale preference:', err);
  }
  return 'id';
};

const locale = ref(getInitialLocale());

if (typeof document !== 'undefined') {
  document.documentElement.lang = locale.value;
}

export function useLocale() {
  const t = computed(() => dictionaries[locale.value] || dictionaries.id);

  const setLocale = (lang) => {
    if (!dictionaries[lang]) return;
    locale.value = lang;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      console.warn('Unable to persist locale preference:', err);
    }
  };

  return { locale, t, setLocale };
}