// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxtjs/google-fonts', 'nuxt-svgo'],
  extends: ['app/layers/base', 'app/layers/catalog'],
  googleFonts: {
    families: {
      'Golos Text': [400, 500, 600, 700],
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
    preload: true,
    download: true,
  },
  svgo: {
    defaultImport: 'component',
  },
  runtimeConfig: {
    public: {
      apiBase: 'https://test-task-api.tapir.ws',
    },
  },
})
