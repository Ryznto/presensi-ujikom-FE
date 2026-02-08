<template>
  <div
    v-if="show"
    class="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center"
  >
    <div
      class="
        bg-slate-900
        rounded-2xl
        px-10 py-8
        flex flex-col items-center
        shadow-2xl
        animate-slide-up
      "
    >
      <!-- Spinner -->
      <div
        class="w-12 h-12 border-[4px] border-white/20 border-t-sky-400 rounded-full animate-spin"
      ></div>

      <p class="mt-4 text-sm text-gray-300 tracking-wide">
        Processing...
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
@keyframes slideUpCenter {
  from {
    transform: translateY(60px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slideUpCenter 0.3s ease-out;
}
</style>
