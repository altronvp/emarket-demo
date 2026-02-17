<script setup lang="ts">
import TheHeader from '@base/components/header/TheHeader.vue'
import TheFooter from '@base/components/footer/TheFooter.vue'
</script>

<template>
  <div class="app">
    <div class="app__fullscreen">
      <header class="app__header app__container">
        <TheHeader />
      </header>
      <main class="app__main app__container">
        <NuxtPage />
      </main>
    </div>
    <footer class="app__footer">
      <div class="app__container">
        <TheFooter />
      </div>
    </footer>
  </div>
</template>

<style scoped>
@import '@base/assets/styles/layout/default.scss';
</style>
