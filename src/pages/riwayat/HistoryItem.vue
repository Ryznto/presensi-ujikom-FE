<template>
  <div class="p-4 rounded-xl bg-surface-dark border border-slate-800">
    <div class="flex items-center justify-between mb-3">
      <span class="text-sm font-semibold text-slate-400 uppercase tracking-wide">{{ item.date }}</span>
      <span :class="badgeClass">
        {{ item.statusLabel }}
      </span>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div class="space-y-1">
        <p class="text-[11px] font-medium text-slate-500 uppercase tracking-tighter">Jam Masuk</p>
        <p class="text-base font-bold text-white">{{ item.in }}</p>
      </div>
      <div class="space-y-1 text-right">
        <p class="text-[11px] font-medium text-slate-500 uppercase tracking-tighter">Jam Pulang</p>
        <p class="text-base font-bold text-white">{{ item.out }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const badgeClass = computed(() => {
  const base = 'px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider'
  const statusClass = props.item?.status === 'late'
    ? 'bg-red-500/10 text-red-500 border border-red-500/20'
    : 'bg-green-500/10 text-green-500 border border-green-500/20'
  return `${base} ${statusClass}`
})
</script>

<style scoped>
</style>
