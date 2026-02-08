<script setup>
import { Icon } from "@iconify/vue";
import LeaveForm from "./LeaveForm.vue";
import BottomNav from "./BottomNav.vue";
</script>

<template>
  <div
    class="bg-slate-900 text-white min-h-[100dvh]"
    style="padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 6rem)"
  >
    <!-- HEADER -->
    <header class="px-4 py-4 flex items-center gap-3 border-b border-slate-800">
      <router-link to="home">
        <button aria-label="back" class="text-slate-300">
          <Icon icon="mdi:arrow-left" class="text-2xl" />
        </button>
      </router-link>

      <h1 class="text-lg font-bold">Submit Leave Request</h1>
    </header>

    <!-- CONTENT -->
    <main class="px-4 py-4">
      <div class="max-w-[425px] mx-auto">
        <LeaveForm />
      </div>
    </main>

    <!-- BOTTOM NAVIGATION -->
    <BottomNav />
  </div>
</template>
