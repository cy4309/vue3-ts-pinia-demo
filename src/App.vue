<script setup lang="ts">
import AppHeader from "@/components/AppHeader.vue";
import { useTheme } from "@/composables/useTheme";

const { isDark, toggleTheme } = useTheme();
</script>

<template>
  <div class="mx-auto flex min-h-screen w-full max-w-3xl flex-col p-6 md:p-10">
    <AppHeader :is-dark="isDark" @toggle="toggleTheme" />

    <main class="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p class="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Production-ready starter</p>
      <h2 class="mt-2 text-2xl font-bold tracking-tight">Vue 3 + TypeScript + Pinia + Tailwind CSS</h2>
      <p class="mt-4 text-slate-600 dark:text-slate-300">This template uses Composition API, script setup, class-based dark mode, and a persistent Pinia store synced to localStorage.</p>
    </main>
  </div>
</template>
