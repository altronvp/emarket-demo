<script setup lang="ts">
import { COMPANY_MENU_ITEMS, INFO_MENU_ITEMS, CATALOG_MENU_ITEMS, HELP_MENU_ITEMS } from '@base/constants'
import TheFooterMenu from '@base/components/footer/TheFooterMenu.vue'
</script>

<template>
  <div class="footer">
    <div class="footer__group">
      <TheFooterMenu :items="CATALOG_MENU_ITEMS">Каталог</TheFooterMenu>
      <TheFooterMenu :items="HELP_MENU_ITEMS">Помощь</TheFooterMenu>
    </div>
    <div class="footer__group">
      <TheFooterMenu :items="INFO_MENU_ITEMS">Информация</TheFooterMenu>
      <TheFooterMenu :items="COMPANY_MENU_ITEMS">Компания</TheFooterMenu>
    </div>
  </div>
</template>

<style scoped>
@import '@base/assets/styles/layout/footer.scss';
</style>
