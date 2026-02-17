<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCatalogCard from './ProductCatalogCard.vue'
import { UiButton } from '@base'
import type { ProductResponse, Product } from '@catalog/types'

const config = useRuntimeConfig().public
const page = ref(1)
const limit = ref(6)
const items = ref<Product[]>([])

const {
  data: productResponse,
  pending,
  error,
  refresh,
} = await useFetch<ProductResponse>(
  () => `${config.apiBase}/products?page=${page.value}&limit=${limit.value}`,
  {
    watch: [page, limit],
  },
)

const hasMore = computed(() => {
  if (!productResponse.value) return true
  return productResponse.value.currentPage < productResponse.value.totalPages
})

const isShowStatusBar = computed(() => hasMore.value || error.value)

watch(
  productResponse,
  newVal => {
    if (!newVal) return

    const newProducts = newVal.products ?? []
    items.value.push(...newProducts)
  },
  { immediate: true },
)

const handleNextPage = () => {
  if (!hasMore.value) return
  page.value++
}

const handleRetry = () => {
  refresh()
}
</script>

<template>
  <section class="catalog">
    <h1 class="catalog__title">Каталог</h1>

    <div v-if="items.length" class="catalog__grid">
      <ProductCatalogCard v-for="product in items" :key="product.id" :product="product" />
    </div>

    <footer v-if="isShowStatusBar" class="catalog__footer">
      <span v-if="pending" class="catalog__spinner">Загрузка...</span>

      <div v-else-if="error" class="catalog__error" role="status" aria-live="polite">
        <p class="catalog__error-message">Произошла ошибка, попробуйте позже</p>
        <UiButton @click="handleRetry">Повторить</UiButton>
      </div>

      <UiButton v-else-if="hasMore" variant="info" @click="handleNextPage">Показать еще</UiButton>
    </footer>
  </section>
</template>

<style scoped>
@import '../assets/styles/catalog.scss';
</style>
