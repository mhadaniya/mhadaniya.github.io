<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <!-- About Me Section -->
  <section id="about" class="py-20 max-w-6xl mx-auto px-6">
    <div class="flex flex-col md:flex-row items-start gap-12">
      <ProfileCard :profile="profile" />

      <!-- Biography Content -->
      <article class="w-full md:w-2/3">
        <h2 class="text-2xl font-bold mb-6 border-b-2 border-brand-pacific inline-block pb-1 dark:text-brand-alabaster">
          About Me
        </h2>

        <div class="prose prose-slate dark:prose-invert max-w-none text-gray-700 dark:text-brand-alabaster/80 leading-relaxed">
          <p v-for="(paragraph, i) in profile.bio" :key="i" class="mb-4 last:mb-0">
            {{ paragraph }}
          </p>
        </div>

        <!-- Highlight Cards -->
        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <HighlightCard
            v-for="item in profile.highlights"
            :key="item.title"
            :title="item.title"
            :description="item.description"
          />
        </div>
      </article>
    </div>
  </section>

  <!-- Latest Updates Section -->
  <section id="updates" class="bg-brand-carbon dark:bg-brand-charcoal text-white dark:text-brand-alabaster py-20">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex justify-between items-end mb-10">
        <div>
          <h2 class="text-3xl font-bold">Latest Updates</h2>
          <p class="text-brand-alabaster/60 mt-2">What I've been working on recently.</p>
        </div>
        <a href="#" class="text-brand-pacific font-medium hover:underline">View Archive →</a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <UpdateCard
          v-for="update in profile.latestUpdates"
          :key="update.title"
          :category="update.category"
          :title="update.title"
          :excerpt="update.excerpt"
          :date="update.date"
          :href="update.href"
        />
      </div>
    </div>
  </section>
</template>
