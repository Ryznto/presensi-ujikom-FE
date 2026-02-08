<template>
  <div class="relative flex min-h-[100dvh] w-full flex-col overflow-hidden max-w-md mx-auto bg-background-dark text-slate-100">
    <header class="sticky top-0 z-30 bg-background-dark/80 ios-blur px-6 pt-14 pb-4">
      <div class="flex items-center justify-between mb-6">
        <button @click="goBack" class="flex size-10 items-center justify-start text-slate-400 hover:text-white transition-colors">
          <Icon icon="mdi:chevron-left" class="text-3xl" />
        </button>
        <h1 class="text-lg font-bold tracking-tight">Riwayat Absensi</h1>
        <div class="size-10"></div>
      </div>
      <div class="flex items-center justify-between bg-surface-dark px-4 py-3 rounded-xl border border-slate-800">
        <div class="flex items-center gap-3">
          <Icon icon="mdi:calendar-month" class="text-primary" />
          <span class="text-sm font-medium">Oktober 2023</span>
        </div>
        <Icon icon="mdi:chevron-down" class="text-slate-500" />
      </div>
    </header>

    <main class="flex-1 overflow-y-auto px-6 hide-scrollbar" :style="mainPadding">
      <HistoryList :items="historyItems" />
    </main>

  </div>
  <BottomNav />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import HistoryList from './HistoryList.vue'
import BottomNav from '../leave/BottomNav.vue'

const router = useRouter()

const goBack = () => router.back()

const historyItems = ref([
  { date: '24 Okt 2023', status: 'late', statusLabel: 'Terlambat', in: '08:45', out: '17:30' },
  { date: '23 Okt 2023', status: 'ontime', statusLabel: 'Tepat Waktu', in: '08:00', out: '17:05' },
  { date: '20 Okt 2023', status: 'ontime', statusLabel: 'Tepat Waktu', in: '07:55', out: '17:00' },
  { date: '19 Okt 2023', status: 'ontime', statusLabel: 'Tepat Waktu', in: '07:50', out: '17:00' },
  { date: '18 Okt 2023', status: 'late', statusLabel: 'Terlambat', in: '08:15', out: '17:00' },
])

const mainPadding = `padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 5.25rem);`

// Replace sample data with API call when available
</script>

<style scoped>
</style>
