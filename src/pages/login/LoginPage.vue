<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'

const nipEmail = ref('')
const password = ref('')
const showPassword = ref(false)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const handleLogin = () => {
  // Handle login logic
  console.log('Login attempt:', { nipEmail: nipEmail.value, password: password.value })
}
</script>

<template>
  <div class="relative flex h-screen w-full flex-col overflow-y-auto overflow-x-hidden bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 @container">
    <!-- Top App Bar / Status Area -->
    <div class="flex items-center p-6 pb-2 justify-between">
      <div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
        <Icon icon="mdi:fingerprint" class="text-blue-600 text-2xl" />
      </div>
      <div class="text-xs font-medium text-slate-500 dark:text-slate-400">v1.0.42</div>
    </div>

    <!-- Header Section -->
    <div class="flex flex-col px-6 pt-10 pb-8 items-center text-center">
      <!-- App Branding / Logo -->
      <div class="mb-6 flex flex-col items-center">
        <div class="w-20 h-20 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 mb-4 overflow-hidden">
          <Icon icon="mdi:calendar-check" class="text-white text-5xl" />
        </div>
        <!-- <h1 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">PRESENSI</h1> -->
        <p class="text-blue-600 font-semibold tracking-widest text-sm uppercase mt-1">Attendance System</p>
      </div>

      <!-- Welcome Message -->
      <div class="mt-4">
        <h2 class="text-xl font-semibold text-slate-800 dark:text-slate-200">Selamat Datang</h2>
        <p class="text-slate-500 dark:text-slate-400 mt-2">Silakan masuk menggunakan akun karyawan Anda</p>
      </div>
    </div>

    <!-- Form Section -->
    <main class="flex-1 px-6 space-y-6 max-w-md mx-auto w-full">
      <!-- Input NIP/Email -->
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700 dark:text-slate-300 ml-2">NIP atau Email</label>
        <div class="relative group">
          <Icon icon="mdi:account" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors text-xl" />
          <input
            v-model="nipEmail"
            type="text"
            placeholder="Masukkan NIP atau Email"
            class="form-input flex w-full rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 pl-12 pr-4 h-14 text-base focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
          />
        </div>
      </div>

      <!-- Input Password -->
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center ml-2">
          <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
        </div>
        <div class="relative group">
          <Icon icon="mdi:lock" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors text-xl" />
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••"
            class="form-input flex w-full rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 pl-12 pr-12 h-14 text-base focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
          />
          <button
            type="button"
            @click="togglePasswordVisibility"
            class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
          >
            <Icon :icon="showPassword ? 'mdi:eye-off' : 'mdi:eye'" class="text-xl" />
          </button>
        </div>

        <!-- Forgot Password Link -->
        <div class="flex justify-end mt-1">
          <a href="#" class="text-sm font-medium text-blue-600 hover:underline">Lupa Password?</a>
        </div>
      </div>

      <!-- Action Button -->
      <div class="pt-4">
        <button
          @click="handleLogin"
          class="w-full h-14 bg-blue-600 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-600/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Masuk</span>
          <Icon icon="mdi:login" class="text-xl" />
        </button>
      </div>
    </main>

    <!-- Footer -->
    <footer class="p-8 text-center">
      <p class="text-xs text-slate-400 dark:text-slate-600">
        © 2024 UJIKOM Attendance Project<br />
        Secure Authentication Node
      </p>
    </footer>

    <!-- Decorative Background Elements -->
    <div class="absolute -z-10 top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
    <div class="absolute -z-10 bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none"></div>
  </div>
</template>
