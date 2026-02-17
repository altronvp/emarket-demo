// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'
import { fileURLToPath } from 'url'

export default defineNuxtConfig({
  alias: {
    '@catalog': fileURLToPath(new URL('./', import.meta.url)),
  },
})
