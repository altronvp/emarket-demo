<script setup lang="ts">
import { UiButton } from '@base'
</script>

<template>
  <div class="page">
    <h1 class="page__title">Тестовое задание</h1>
    <NuxtLink href="/catalog">
      <UiButton>В каталог</UiButton>
    </NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.page {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 40px;
}

.page__title {
  font-size: 26px;
  font-weight: 500;
  line-height: 1.1;
  text-transform: uppercase;
  margin: 0;

  @media (min-width: 1024px) {
    font-size: 44px;
  }
  @media (min-width: 1440px) {
    font-size: 64px;
  }
}
</style>
