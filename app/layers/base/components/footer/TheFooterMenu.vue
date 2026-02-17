<script setup lang="ts">
import { type MenuItem } from '@base/types'

defineProps<{
  items: MenuItem[]
}>()
</script>

<template>
  <nav class="nav">
    <h3 class="nav__title"><slot /></h3>

    <ul class="nav__list">
      <li v-for="item in items" :key="item.id" class="nav__item">
        <NuxtLink :href="item.href" class="nav__link">{{ item.label }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
@import '@base/assets/styles/layout/footer-menu.scss';
</style>
