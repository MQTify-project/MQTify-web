import { ref, computed } from 'vue';
import id from '../locales/id';
import en from '../locales/en';

const STORAGE_KEY = 'mqtify-locale';
const locale = ref(localStorage.getItem(STORAGE_KEY) || 'id');

const dictionaries = { id, en };

export function useLocale() {
  const t = computed(() => dictionaries[locale.value]);

  const setLocale = (lang) => {
    if (!dictionaries[lang]) return;
    locale.value = lang;
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
  };

  return { locale, t, setLocale };
}