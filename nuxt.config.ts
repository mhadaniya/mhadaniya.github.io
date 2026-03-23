// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],

  app: {
    head: {
      title: 'Portfolio | Academic & Researcher',
      meta: [
        { name: 'description', content: 'Academic portfolio and personal blog' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  icon: {
    collections: ['simple-icons'],
  },
})
