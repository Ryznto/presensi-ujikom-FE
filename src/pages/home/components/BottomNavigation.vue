<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'

const activeTab = ref('home')

const navItems = [
  {
    id: 'home',
    label: 'Home',
    icon: 'mdi:home'
  },
  {
    id: 'history',
    label: 'History',
    icon: 'mdi:history'
  },
  {
    id: 'leave',
    label: 'Leave',
    icon: 'mdi:calendar-today'
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'mdi:account'
  }
]

const handleTabClick = (tabId) => {
  activeTab.value = tabId
  // Emit or navigate based on tabId
  console.log('Navigating to:', tabId)
}
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-8 flex justify-between items-center z-50">
    <button
      v-for="item in navItems"
      :key="item.id"
      @click="handleTabClick(item.id)"
      :class="{
        'text-blue-600': activeTab === item.id,
        'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300': activeTab !== item.id
      }"
      class="flex flex-col items-center gap-1 transition-colors"
    >
      <Icon :icon="item.icon" class="text-2xl" />
      <span class="text-[10px] font-medium">{{ item.label }}</span>
    </button>
  </nav>
</template>
