<script setup>
import { Icon } from '@iconify/vue'

const activities = [
  {
    id: 1,
    type: 'checkout',
    title: 'Check Out',
    date: 'Friday, 21 May 2024',
    time: '17:05',
    status: 'On Time',
    statusColor: 'text-emerald-500',
    icon: 'mdi:logout'
  },
  {
    id: 2,
    type: 'checkin',
    title: 'Check In',
    date: 'Friday, 21 May 2024',
    time: '08:22',
    status: 'On Time',
    statusColor: 'text-emerald-500',
    icon: 'mdi:login'
  }
]
</script>

<template>
  <div class="pb-8">
    <h3 class="font-bold text-lg text-slate-900 dark:text-white mb-4">Recent Activity</h3>
    <div class="space-y-3">
      <div
        v-for="activity in activities"
        :key="activity.id"
        class="flex items-center gap-4 bg-white dark:bg-slate-800/30 p-3 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:shadow-md transition-shadow"
      >
        <div class="size-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
          <Icon :icon="activity.icon" class="text-slate-600 dark:text-slate-400 text-lg" />
        </div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-slate-900 dark:text-white">{{ activity.title }}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400">{{ activity.date }}</p>
        </div>
        <div class="text-right">
          <p class="text-sm font-bold text-slate-900 dark:text-white">{{ activity.time }}</p>
          <p :class="`text-[10px] ${activity.statusColor} font-medium`">{{ activity.status }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
