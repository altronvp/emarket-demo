<script setup lang="ts">
interface Props {
  variant?: 'default' | 'info'
}

const { variant = 'default' } = defineProps<Props>()
</script>

<template>
  <button :class="`btn btn--${variant}`">
    <slot />
  </button>
</template>

<style scoped>
@import '@base/assets/styles/components/ui-button.scss';
</style>
