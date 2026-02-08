<template>
  <div class="mt-4 space-y-3">
    <HistoryItem v-for="(it, i) in items" :key="i" :item="it" />
  </div>
</template>

<script setup>
import HistoryItem from './HistoryItem.vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
</style>
