import { storeToRefs } from "pinia";
import { onMounted, watchEffect } from "vue";
import { THEME_STORAGE_KEY, useThemeStore } from "@/stores/theme";

export function useTheme() {
  const themeStore = useThemeStore();
  const { isDark } = storeToRefs(themeStore);

  onMounted(() => {
    themeStore.initTheme();
  });

  watchEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark.value);
    localStorage.setItem(THEME_STORAGE_KEY, isDark.value ? "dark" : "light");
  });

  return {
    isDark,
    toggleTheme: themeStore.toggleTheme,
  };
}
