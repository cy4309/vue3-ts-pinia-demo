import { defineStore } from 'pinia'

const THEME_STORAGE_KEY = 'theme'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: false,
  }),
  actions: {
    toggleTheme() {
      this.isDark = !this.isDark
    },
    initTheme() {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
      this.isDark = storedTheme === 'dark'
    },
  },
})

export { THEME_STORAGE_KEY }
