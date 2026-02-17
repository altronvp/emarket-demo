<script setup lang="ts">
import { MAIN_MENU_ITEMS } from '@base/constants'
import TheHeaderMenu from '@base/components/header/TheHeaderMenu.vue'
</script>

<template>
  <div class="header">
    <NuxtLink class="header__logo" href="/" />
    <nav class="header__nav">
      <div class="header__menu">
        <TheHeaderMenu :items="MAIN_MENU_ITEMS" />
      </div>

      <button class="header__burger">
        <SvgoMenu />
      </button>
    </nav>
  </div>
</template>

<style scoped>
@import '@base/assets/styles/layout/header.scss';
</style>
