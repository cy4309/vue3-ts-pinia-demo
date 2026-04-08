<script setup lang="ts">
defineProps<{
  isDark: boolean
}>()

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <header
    class="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
  >
    <h1 class="text-lg font-semibold tracking-tight">Vue 3 + Pinia + Tailwind</h1>
    <button
      type="button"
      class="rounded-md border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-medium transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
      @click="$emit('toggle')"
    >
      {{ isDark ? '☀️ Light' : '🌙 Dark' }}
    </button>
  </header>
</template>
