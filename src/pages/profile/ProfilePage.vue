<script setup>
import { Icon } from "@iconify/vue";
import ProfileInfo from "./ProfileInfo.vue";

const user = {
  name: "Aditya Pratama",
  role: "UI/UX Designer",
  verified: true,
};
</script>

<template>
  <div
    class="bg-slate-900 text-white min-h-[100dvh] px-4"
    style="padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 6rem)"
  >
    <!-- HEADER -->
    <header class="relative pt-6 pb-3">
      <!-- Back Button -->
      <router-link to="home">
        <button
          aria-label="Back"
          class="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800/60 hover:bg-slate-700/60 active:scale-95 transition"
        >
          <Icon icon="mdi:arrow-left" class="text-xl text-slate-200" />
        </button>
      </router-link>

      <!-- Title centered -->
      <h1 class="mx-auto text-center font-semibold text-base">Profil Saya</h1>

      <!-- More Button -->
      <button
        class="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800/60 hover:bg-slate-700/60 transition"
      >
        <Icon icon="mdi:dots-vertical" class="text-xl text-slate-200" />
      </button>
    </header>

    <!-- CONTENT -->
    <main class="mt-4 max-w-[425px] mx-auto">
      <div class="flex flex-col items-center gap-3">
        <!-- Avatar -->
        <div class="relative">
          <div
            class="rounded-full w-32 h-32 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-1"
          >
            <div
              class="w-full h-full rounded-full bg-slate-800 flex items-center justify-center ring-4 ring-slate-900"
            >
              <Icon icon="mdi:account" class="text-5xl text-slate-300" />
            </div>
          </div>

          <!-- Verified Badge -->
          <div v-if="user.verified" class="absolute -bottom-1 -right-2">
            <div
              class="bg-blue-500 border-2 border-slate-900 w-8 h-8 rounded-full flex items-center justify-center"
            >
              <Icon icon="mdi:check" class="text-white text-sm" />
            </div>
          </div>
        </div>

        <!-- Name & Role -->
        <div class="text-center">
          <div class="font-bold text-2xl">{{ user.name }}</div>
          <div class="text-sm text-sky-400 tracking-wide mt-1 uppercase">
            {{ user.role }}
          </div>
        </div>

        <!-- Info Card -->
        <ProfileInfo />

        <!-- Account Settings -->
        <div class="w-full mt-4">
          <div class="text-slate-400 mb-2 font-semibold text-sm uppercase">
            Pengaturan Akun
          </div>

          <button
            class="w-full flex items-center justify-between bg-slate-800/40 hover:bg-slate-800/60 p-4 rounded-xl transition"
          >
            <div class="flex items-center gap-3">
              <Icon icon="mdi:lock-outline" class="text-slate-300 text-lg" />
              <div class="text-sm font-medium">Ubah Kata Sandi</div>
            </div>
            <Icon icon="mdi:chevron-right" class="text-slate-400 text-xl" />
          </button>
        </div>

        <!-- Actions -->
        <div class="w-full mt-6 space-y-3">
          <button class="w-full bg-blue-600 py-4 rounded-full font-bold">
            Edit Profil
          </button>

          <button
            class="w-full border border-rose-500/60 text-rose-400 py-4 rounded-full"
          >
            Keluar Sesi
          </button>
        </div>
      </div>
    </main>
  </div>
</template>
