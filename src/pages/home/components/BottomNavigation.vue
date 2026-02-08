<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'

const router = useRouter()
const route = useRoute()
const activeTab = ref(route.name || 'home')

const navItems = [
  { id: 'home', label: 'Home', icon: 'mdi:home' },
  { id: 'history', label: 'Riwayat', icon: 'mdi:history' },
  { id: 'leave', label: 'Leave', icon: 'mdi:calendar-today' },
  { id: 'profile', label: 'Profile', icon: 'mdi:account' }
]

const handleTabClick = (tabId) => {
  activeTab.value = tabId
  // Map tabs to routes
  if (tabId === 'leave') return router.push({ name: 'leave' }).catch(() => {})
  if (tabId === 'home') return router.push({ name: 'home' }).catch(() => {})
  if (tabId === 'profile') return router.push({ name: 'profile' }).catch(() => {})
  if (tabId === 'history') return router.push({ path: '/history' }).catch(() => {})
}

onMounted(() => {
  // keep activeTab in sync when route changes (user navigates via router)
  activeTab.value = route.name || 'home'
})

watch(
  () => route.name,
  (name) => {
    activeTab.value = name || 'home'
  }
)
</script>

<template>
  <teleport to="body">
    <nav
      class="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[425px] bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-8 flex justify-between items-center z-50"
      style="bottom: env(safe-area-inset-bottom, 0px);"
      aria-hidden="false"
    >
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
  </teleport>
</template>
