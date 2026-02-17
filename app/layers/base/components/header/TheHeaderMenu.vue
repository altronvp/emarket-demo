<script setup lang="ts">
import { type MenuItem } from '@base/types'

defineProps<{
  items: MenuItem[]
}>()
</script>

<template>
  <ul class="nav">
    <li v-for="item in items" :key="item.id" class="nav__item">
      <NuxtLink :href="item.href" class="nav__link">{{ item.label }}</NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
@import '@base/assets/styles/layout/header-menu.scss';
</style>
