// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'
import { fileURLToPath } from 'url'

export default defineNuxtConfig({
  css: [fileURLToPath(new URL('./assets/styles/globals/index.scss', import.meta.url))],
  alias: {
    '@base': fileURLToPath(new URL('./', import.meta.url)),
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@base/assets/styles/globals/common.scss" as *;',
        },
      },
    },
  },
})
