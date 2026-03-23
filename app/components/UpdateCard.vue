<script setup lang="ts">
defineProps<{
  category: string
  title: string
  excerpt: string
  date: string
  href: string
}>()
</script>

<template>
  <div class="group">
    <span class="text-xs font-bold text-brand-pacific uppercase tracking-widest">{{ category }}</span>
    <h3 class="text-xl font-semibold mt-2 group-hover:text-brand-pacific transition-colors">
      <a :href="href">{{ title }}</a>
    </h3>
    <p class="text-brand-alabaster/70 text-sm mt-3 line-clamp-2">{{ excerpt }}</p>
    <time class="block mt-4 text-xs text-brand-alabaster/40 italic">{{ date }}</time>
  </div>
</template>
