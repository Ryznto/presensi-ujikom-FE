<script setup>
import { defineProps } from 'vue'
const props = defineProps({ show: { type: Boolean, default: false } })
</script>

<template>
  <div v-if="props.show" class="absolute inset-0 z-50 flex items-end justify-center pointer-events-auto">
    <div class="w-full max-w-md mx-auto mb-16 bg-white/6 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 border border-white/10">
      <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
        <div class="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
      <div class="flex-1 text-left text-white">
        <div class="font-semibold">Mengirim foto...</div>
        <div class="text-xs text-white/70">Tunggu sebentar — proses verifikasi</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* nothing extra */
</style>
