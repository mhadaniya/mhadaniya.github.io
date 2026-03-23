<script setup lang="ts">
import { profile } from '~/data/profile'

const colorMode = useColorMode()

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Research', to: '/research' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
]

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <div class="antialiased text-brand-carbon bg-[#f8fafc] dark:text-brand-alabaster dark:bg-brand-carbon">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-alabaster dark:bg-brand-carbon/80 dark:border-brand-charcoal">
      <nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="text-xl font-bold tracking-tight">
          <NuxtLink to="/" class="text-brand-carbon dark:text-brand-alabaster">PORTFOLIO</NuxtLink>
        </div>

        <div class="flex items-center gap-4">
          <UNavigationMenu :items="navItems" />

          <button
            type="button"
            class="p-2 rounded-theme hover:text-brand-pacific transition-colors"
            aria-label="Toggle dark mode"
            @click="toggleColorMode"
          >
            <UIcon v-if="colorMode.value === 'dark'" name="i-lucide-sun" class="size-5" />
            <UIcon v-else name="i-lucide-moon" class="size-5" />
          </button>
        </div>
      </nav>
    </header>

    <!-- Page Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-brand-alabaster dark:bg-brand-carbon dark:border-brand-charcoal py-12">
      <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <p class="text-sm text-gray-500 dark:text-brand-alabaster/50 order-2 md:order-1">
          © {{ new Date().getFullYear() }} {{ profile.name }}. Built with academic focus and minimalist design.
        </p>

        <div class="flex items-center gap-6 order-1 md:order-2">
          <a
            v-for="link in profile.socialLinks"
            :key="link.name"
            :href="link.url"
            :title="link.name"
            class="text-brand-carbon hover:text-brand-pacific dark:text-brand-alabaster/80 transition-colors"
          >
            <UIcon :name="link.icon" class="size-5" />
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
