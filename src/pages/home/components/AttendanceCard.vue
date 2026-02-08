<script setup>
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const router = useRouter()

const isCheckedIn = ref(false)
const loading = ref(false)

// Disabled network calls: use local dummy data for UI rendering
const fetchAttendanceStatus = () => {
  // Dummy: set unchecked state for static UI
  isCheckedIn.value = false
}

const handleAction = async () => {
  if (loading.value) return

  if (!isCheckedIn.value) {
      // For check-in we navigate to selfie for verification (UI only)
      router.push({ name: 'selfie' })
      return
  }

  // If already checked in, perform check-out
  loading.value = true
    // Simulate checkout success for UI
    setTimeout(() => {
      isCheckedIn.value = false
      loading.value = false
    }, 800)
}

onMounted(() => {
  // Initialize with local dummy data only
  fetchAttendanceStatus()
})

onBeforeUnmount(() => {
  // no-op: no listeners attached when using static UI
})
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-slate-800 text-white p-6 shadow-xl dark:bg-slate-800">
    <!-- Background Decoration -->
    <div class="absolute -right-10 -top-10 size-40 bg-blue-600/20 rounded-full blur-3xl"></div>
    
    <div class="relative z-10 flex flex-col gap-6">
      <!-- Status and Work Hours -->
      <div class="flex justify-between items-start">
        <div>
          <p class="text-slate-400 text-sm font-medium">Current Status</p>
          <div class="flex items-center gap-2 mt-1">
            <span class="size-2.5 rounded-full bg-amber-500 animate-pulse"></span>
            <span class="text-xl font-bold italic">Not Checked In</span>
          </div>
        </div>
        <div class="text-right">
          <p class="text-slate-400 text-sm font-medium">Work Hours</p>
          <p class="text-xl font-bold">00:00:00</p>
        </div>
      </div>

      <!-- Shift Info and Check In Button -->
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-2 text-slate-300">
          <Icon icon="mdi:clock-outline" class="text-sm" />
          <span class="text-sm">Shift starts at 08:30 AM</span>
        </div>
        <button
          @click="handleAction"
          :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-[0.98] disabled:opacity-60"
        >
          <Icon icon="mdi:login" />
          <span v-if="!isCheckedIn">Check In</span>
          <span v-else>Check Out</span>
        </button>
      </div>
    </div>
  </div>
</template>
