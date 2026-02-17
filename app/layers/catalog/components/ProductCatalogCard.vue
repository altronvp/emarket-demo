<script setup lang="ts">
import { type Product } from '@catalog/types'
import { formatCurrency } from '@catalog/lib'
import { computed } from 'vue'

interface Props {
  product: Product
}
const { product } = defineProps<Props>()

const splitPrice = computed(() => Math.ceil(product.price / 2))
</script>

<template>
  <NuxtLink class="card" href="#">
    <div class="card__image-wrapper">
      <img :src="product.image" :alt="product.name" class="card__image" />
      <button class="card__favorite-btn" type="button" aria-label="Добавить в избранное">
        <SvgoFavorite class="card__favorite-icon" />
      </button>
    </div>
    <div class="card__info">
      <div class="card__pricing">
        <p class="card__price">{{ formatCurrency(product.price) }}</p>
        <p class="card__price-split">{{ formatCurrency(splitPrice) }} × 2</p>
      </div>
      <h3 :title="product.name" class="card__title">{{ product.name }}</h3>
    </div>
  </NuxtLink>
</template>

<style scoped>
@import '../assets/styles/card.scss';
</style>
