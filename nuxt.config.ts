// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      title: 'Nuxt Dojo | FakeStore',
      meta: [
        { name: 'description', content: 'TP-1 Nuxt 3 FakeStore Application' }
      ]
    }
  }
})
