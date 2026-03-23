<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="p-4 bg-brand-alabaster/30 border border-brand-alabaster dark:bg-brand-charcoal dark:border-brand-charcoal rounded-theme">
    <h3 class="font-bold text-brand-carbon dark:text-brand-alabaster mb-1">{{ title }}</h3>
    <p class="text-sm text-gray-600 dark:text-brand-alabaster/70 whitespace-pre-line">{{ description }}</p>
  </div>
</template>
