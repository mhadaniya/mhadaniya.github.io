<script setup lang="ts">
import type { Profile } from '~/data/profile'

defineProps<{
  profile: Profile
}>()
</script>

<template>
  <aside class="w-full md:w-1/3 flex flex-col items-center md:items-start">
    <div class="w-64 h-64 bg-brand-alabaster dark:bg-brand-charcoal rounded-theme overflow-hidden mb-6 shadow-sm dark:border dark:border-brand-charcoal">
      <img
        :src="profile.headshot"
        :alt="`${profile.name} headshot`"
        class="w-full h-full object-cover dark:opacity-90"
      />
    </div>

    <div class="text-center md:text-left">
      <h1 class="text-3xl font-bold mb-2">{{ profile.name }}</h1>
      <p class="text-brand-pacific font-semibold mb-4">{{ profile.title }}</p>
      <p class="text-sm text-gray-600 dark:text-brand-alabaster/70 leading-relaxed mb-6">{{ profile.tagline }}</p>

      <div class="flex flex-col gap-2 text-sm">
        <a
          :href="`mailto:${profile.email}`"
          class="flex items-center gap-2 hover:text-brand-pacific transition-colors"
        >
          <span class="w-4 h-4 bg-brand-alabaster dark:bg-brand-charcoal rounded-full flex items-center justify-center text-[10px]">✉</span>
          {{ profile.email }}
        </a>
        <p class="flex items-center gap-2">
          <span class="w-4 h-4 bg-brand-alabaster dark:bg-brand-charcoal rounded-full flex items-center justify-center text-[10px]">📍</span>
          {{ profile.location }}
        </p>
      </div>
    </div>
  </aside>
</template>
