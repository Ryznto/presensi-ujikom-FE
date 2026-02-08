<script setup>
import { Icon } from '@iconify/vue'

defineProps({
  nip: {
    type: String,
    default: '192010456'
  },
  job: {
    type: String,
    default: 'Senior Designer'
  }
})
</script>

<template>
  <div class="mt-6 w-full px-1">
    <div
      class="bg-gradient-to-br from-slate-800/70 to-slate-900/70
             backdrop-blur-xl rounded-2xl p-5
             border border-white/5"
    >
      <!-- NIP -->
      <div class="flex items-center gap-4 py-3">
        <div
          class="w-12 h-12 rounded-full bg-sky-500/15
                 flex items-center justify-center flex-shrink-0"
        >
          <Icon icon="mdi:badge-account" class="text-sky-400 text-2xl" />
        </div>

        <div>
          <p class="text-xs text-slate-400">NIP</p>
          <p class="text-sm font-semibold text-white">{{ nip }}</p>
        </div>
      </div>

      <!-- Divider -->
      <div class="h-px bg-white/10 my-3"></div>

      <!-- Jabatan -->
      <div class="flex items-center gap-4 py-3">
        <div
          class="w-12 h-12 rounded-full bg-sky-500/15
                 flex items-center justify-center flex-shrink-0"
        >
          <Icon icon="mdi:briefcase-outline" class="text-sky-400 text-2xl" />
        </div>

        <div>
          <p class="text-xs text-slate-400">Jabatan</p>
          <p class="text-sm font-semibold text-white">{{ job }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
