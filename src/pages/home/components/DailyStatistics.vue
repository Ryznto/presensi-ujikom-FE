<script setup>
import { Icon } from '@iconify/vue'

const stats = [
  {
    id: 'arrival',
    label: 'Arrival',
    value: '--:--',
    detail: 'Scheduled: 08:30',
    icon: 'mdi:alarm',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    id: 'overtime',
    label: 'Overtime',
    value: '0h 0m',
    detail: "Today's total",
    icon: 'mdi:hourglass-top',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400'
  },
  {
    id: 'leave',
    label: 'Leave',
    value: '12 Days',
    detail: 'Remaining balance',
    icon: 'mdi:calendar-check',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400'
  },
  {
    id: 'rating',
    label: 'Rating',
    value: '4.8/5.0',
    detail: 'Monthly average',
    icon: 'mdi:trending-up',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-600 dark:text-orange-400'
  }
]
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-bold text-lg text-slate-900 dark:text-white">Daily Statistics</h3>
      <button class="text-blue-600 text-sm font-semibold hover:underline">View Detail</button>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.id"
        class="bg-white dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
      >
        <div :class="`size-10 rounded-full ${stat.bgColor} ${stat.iconColor} flex items-center justify-center mb-3`">
          <Icon :icon="stat.icon" class="text-xl" />
        </div>
        <p class="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{{ stat.label }}</p>
        <p class="text-lg font-bold text-slate-900 dark:text-white">{{ stat.value }}</p>
        <p class="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{{ stat.detail }}</p>
      </div>
    </div>
  </div>
</template>
